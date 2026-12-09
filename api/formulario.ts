/* ============================================================================
   RECEPCIÓN DE FORMULARIOS — función de Vercel

   Existe por dos razones que no se pueden resolver en el navegador: la
   validación del servidor (la del cliente es comodidad, no control) y el
   acceso a credenciales que no pueden viajar al cliente.

   **Airtable es el registro de verdad.** El lead se guarda en LEADS WEB y
   eso es lo que decide si la petición salió bien: si Airtable falla, el
   visitante se entera y conserva lo escrito.

   **El correo es opcional y no bloquea.** Hoy Resend está sin configurar a
   propósito. Mientras lo esté, el formulario funciona igual: guarda en
   Airtable, responde 200 y deja constancia de que el aviso no salió. Cuando
   se configure, empieza a enviar sin tocar una línea.

   El orden importa y es deliberado: primero el registro, después el aviso.
   Al revés, un Airtable caído haría perder la fila de un lead que ya recibió
   su acuse.
   ========================================================================== */

/* Los imports de este archivo y los de `src/lib/airtable.ts` llevan `.js` y
   no `.ts` a propósito. El empaquetador de funciones de Vercel transpila los
   `.ts` a `.js` pero **no reescribe los especificadores**: con `.ts`, el
   paquete queda con `formularios.js` en disco y un `import … from
   './formularios.ts'` que Node no encuentra, y la función revienta entera al
   cargar. Era un defecto anterior a Airtable: este endpoint nunca llegó a
   responder en producción. */
import {
  formularioDe, OCULTOS_LEAD, validar, hayErrores,
  CAMPO_TRAMPA, MINIMO_SEGUNDOS, VERSION_AUTORIZACION, TEXTO_AUTORIZACION,
} from '../src/lib/formularios.js';
import { buscarCliente, guardarLead, configurado } from '../src/lib/airtable.js';

type Peticion = { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> };
type Respuesta = {
  status: (n: number) => Respuesta;
  json: (b: unknown) => void;
  setHeader: (k: string, v: string) => void;
};

const REMITENTE = process.env.CORREO_REMITENTE ?? 'sitio@servimedicalgroup.com';
const INTERNO = process.env.CORREO_INTERNO ?? 'comercial@servimedicalgroup.com';
/* {{ POR CONFIRMAR: dirección o direcciones que reciben cada formulario, y si
   repuestos y servicio técnico van a un destinatario distinto de comercial }}
   Mientras tanto, todo llega a comercial y se puede desviar por variable de
   entorno sin tocar el código: CORREO_REPUESTOS y CORREO_SERVICIO. */
/* El tipo de solicitud decide el destinatario sin cambiar el formulario. */
const destinoDe = (tipo: string) =>
  /repuesto/i.test(tipo) ? process.env.CORREO_REPUESTOS ?? INTERNO
  : /servicio|detenido/i.test(tipo) ? process.env.CORREO_SERVICIO ?? INTERNO
  : INTERNO;

const enBogota = (d: Date) =>
  new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota', dateStyle: 'full', timeStyle: 'long',
  }).format(d);

const escapar = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function enviar(a: string, asunto: string, texto: string) {
  const clave = process.env.RESEND_API_KEY;
  if (!clave) throw Object.assign(new Error('correo sin configurar'), { codigo: 'sin-configurar' });

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: `Servimedical Group <${REMITENTE}>`,
      to: [a],
      subject: asunto,
      text: texto,
      html: `<pre style="font:14px/1.6 ui-monospace,monospace;white-space:pre-wrap">${escapar(texto)}</pre>`,
    }),
  });
  if (!r.ok) throw Object.assign(new Error(await r.text()), { codigo: 'envio-fallido' });
}

export default async function handler(req: Peticion, res: Respuesta) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, motivo: 'metodo' });

  const cuerpo = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as Record<string, unknown>;
  /* Dos definiciones, un solo destino: la general y la corta de las fichas
     de captación. El cuerpo dice cuál; cualquier otro valor cae en la
     general, que es la más exigente. */
  const form = formularioDe(cuerpo.formulario);
  const esLead = form.id === 'lead';

  /* Antispam. Se responde 200 a propósito: al robot no se le informa. */
  const trampa = String(cuerpo[CAMPO_TRAMPA] ?? '').trim();
  const abierto = Number(cuerpo.abierto ?? 0);
  const segundos = abierto ? (Date.now() - abierto) / 1000 : 0;
  if (trampa || segundos < MINIMO_SEGUNDOS) return res.status(200).json({ ok: true, descartado: true });

  const datos: Record<string, string> = {};
  for (const c of form.campos) datos[c.nombre] = String(cuerpo[c.nombre] ?? '');

  /* Lo que el lead trae oculto: producto y atribución de campaña. No se
     valida contra nada; sólo se acota. */
  const ocultos: Record<string, string> = {};
  if (esLead) {
    for (const n of OCULTOS_LEAD) {
      const v = String(cuerpo[n] ?? '').trim().slice(0, 200);
      if (v) ocultos[n] = v;
    }
    datos.tipo = 'Cotización';
  }
  const producto = ocultos.producto_nombre || ocultos.producto || '';

  const autorizacion = cuerpo.autorizacion === true || cuerpo.autorizacion === 'true';
  const errores = validar(form, datos, { autorizacion });
  if (hayErrores(errores)) return res.status(422).json({ ok: false, motivo: 'validacion', errores });

  const ahora = new Date();
  const origen = String(cuerpo.origen ?? '').slice(0, 300);

  /* Registro del consentimiento: fecha, hora y versión del texto aceptado.
     Es la prueba que se pide si el tratamiento se cuestiona. Va en el correo
     interno, que es el archivo del que dispone la empresa hoy. */
  const consentimiento =
    `AUTORIZACIÓN DE TRATAMIENTO DE DATOS\n` +
    `Aceptada: sí\n` +
    `Fecha y hora: ${enBogota(ahora)}\n` +
    `Marca ISO: ${ahora.toISOString()}\n` +
    `Versión del texto: ${VERSION_AUTORIZACION}\n` +
    `Texto aceptado: ${TEXTO_AUTORIZACION}\n` +
    `Finalidad informada: ${form.finalidad}`;

  const detalle = form.campos
    .filter((c) => datos[c.nombre]?.trim())
    .map((c) => `${c.rotulo}: ${datos[c.nombre]!.trim()}`)
    .join('\n');

  /* Producto y campaña del lead, para el correo interno y para Airtable. */
  const atribucion = Object.entries(ocultos)
    .filter(([n]) => n !== 'producto_nombre')
    .map(([n, v]) => `${n}: ${v}`)
    .join('\n');

  const interno =
    `${esLead ? `Lead web · ${producto}` : form.titulo}\n\n${detalle}\n\n` +
    (esLead && atribucion ? `— — —\n${atribucion}\n\n` : '') +
    `— — —\nPágina de origen: ${origen || 'no informada'}\n` +
    `Recibido: ${enBogota(ahora)}\n\n${consentimiento}\n`;

  const acuse =
    `${form.acuse}\n\n` +
    `Esto fue lo que recibimos:\n\n${detalle}\n\n` +
    `— — —\nServimedical Group SAS · Trsv. 27 N. 53C-47 Bogotá D.C.- Colombia\n` +
    `Fijo +57 (601) 211 4014 · WhatsApp +57 319 206 0943\n\n` +
    `Usted autorizó el tratamiento de sus datos el ${enBogota(ahora)} ` +
    `(versión ${VERSION_AUTORIZACION}). Puede conocerlos, actualizarlos, ` +
    `rectificarlos, suprimirlos o revocar esta autorización escribiendo a ` +
    `${INTERNO}. Política de tratamiento: ` +
    `https://www.servimedicalgroup.com/politica-de-tratamiento-de-datos\n`;

  /* 1 · El registro. Es lo que no se puede perder. */
  if (!configurado()) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ ok: false, motivo: 'sin-configurar' });
  }

  try {
    /* El lead corto no tiene cargo ni institución por nombre: el tipo de
       institución ocupa su lugar, y producto, presentación, consumo y campaña
       van en la descripción, que es donde los lee quien atiende. Así no hace
       falta crear columnas en LEADS WEB. */
    const lead = esLead ? {
      tipo: 'Cotización',
      nombre: datos.nombre ?? '',
      cargo: '',
      institucion: datos.institucion_tipo ?? '',
      ciudad: datos.ciudad,
      correo: datos.correo ?? '',
      telefono: datos.whatsapp,
      descripcion: [
        `Lead web · ${producto}`,
        `Presentación: ${datos.presentacion}`,
        datos.consumo ? `Consumo al mes: ${datos.consumo}` : '',
        datos.comentario ? `Comentario: ${datos.comentario}` : '',
        atribucion,
      ].filter(Boolean).join('\n'),
      origen,
      autorizacion,
      recibido: ahora,
    } : {
      tipo: datos.tipo ?? '',
      nombre: datos.nombre ?? '',
      cargo: datos.cargo ?? '',
      institucion: datos.institucion ?? '',
      ciudad: datos.ciudad,
      correo: datos.correo ?? '',
      telefono: datos.telefono,
      descripcion: datos.descripcion ?? '',
      origen,
      autorizacion,
      recibido: ahora,
    };
    /* La nota de «ya es cliente» nunca hace fallar el guardado: si la
       consulta se cae, el lead entra igual y sin nota. En el lead corto sólo
       se busca por correo: «Clínica o IPS» no es un nombre que comparar. */
    const coincidencia = await buscarCliente(esLead ? { ...lead, institucion: '' } : lead);
    await guardarLead(lead, coincidencia);
  } catch (err) {
    const codigo = (err as { codigo?: string }).codigo ?? 'airtable';
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ ok: false, motivo: codigo });
  }

  /* 2 · El aviso. Si no sale, el lead ya está guardado: no se le dice al
     visitante que algo falló, porque para él no falló nada. */
  let aviso: 'enviado' | 'sin-configurar' | 'fallido' = 'enviado';
  try {
    await enviar(
      destinoDe(datos.tipo ?? ''),
      esLead
        ? `[Lead web] ${producto} · ${datos.presentacion} — ${datos.ciudad}`
        : `[${datos.tipo || 'solicitud'}] ${datos.institucion ?? ''} — servimedicalgroup.com`,
      interno
    );
    if (datos.correo) {
      const asuntoAcuse = esLead
        ? `Recibimos su solicitud de cotización de ${producto} — Servimedical Group`
        : `Recibimos su ${form.titulo.toLowerCase()} — Servimedical Group`;
      await enviar(datos.correo, asuntoAcuse, acuse);
    }
  } catch (err) {
    aviso = (err as { codigo?: string }).codigo === 'sin-configurar' ? 'sin-configurar' : 'fallido';
    console.warn(`[formulario] lead guardado, aviso por correo ${aviso}`);
  }

  return res.status(200).json({ ok: true, aviso });
}
