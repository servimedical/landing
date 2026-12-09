import { marcas } from './marcas.ts';
import { lineas } from './lineas.ts';
import type { Producto } from './tipos.ts';

/* ============================================================================
   LOS PRODUCTOS

   El equipo concreto, con sus cifras. Lo que es cierto del método vive en la
   línea y no se repite aquí.

   `instalacion` sólo admite cifras. Donde el fabricante no publica el dato, la
   fila no existe: una fila que dijera «según la placa del modelo» ocupa el
   lugar de la que sí informaría.
   ========================================================================== */

/* Medidas del papel y del Tyvek. Vacías hasta tener el catálogo propio con
   referencias y unidades por caja. */
// TODO · anchos de rollo papel-película
// TODO · medidas de bolsa papel-película
// TODO · anchos o medidas de Tyvek
const PAPEL = {
  anchosRollo: '',
  medidasBolsa: '',
  medidasTyvek: '',
};

const ORDEN_MARCA = [...marcas].sort((a, b) => a.orden - b.orden).map((m) => m.slug);

export const productos: Producto[] = [
  /* ═══════════════════════════════════════════════════════ TUTTNAUER ════ */
  {
    marca: 'tuttnauer',
    slug: 'autoclaves',
    linea: 'autoclaves',
    nombre: 'Autoclaves',
    tipo: 'equipo',
    orden: 1,
    lead: 'Autoclaves de vapor de 21 a 1.010 L: de mesa Clase B para clínica y quirófano, medianos móviles, y de central bajo EN 285, de una o dos puertas.',
    franja: [
      { label: 'Cámara', valor: '21 – 1.010 L' },
      { label: 'Temperatura', valor: '121 y 134 °C' },
      { label: 'Normas', valor: 'EN 13060 · EN 285' },
      { label: 'Puertas', valor: 'Simple o doble, en central' },
    ],
    descripcion: [
      'Autoclaves de vapor de 21 a 1.010 L, de mesa hasta doble puerta para central. Cámara en 316L, generador integrado y vacío fraccionado; las series grandes se configuran con una o dos puertas según el flujo de la central.',
    ],
    modelos: [
      {
        familia: 'Mesa, Clase B · EN 13060',
        encabezados: ['Modelo', 'Cámara', 'Medidas de cámara', 'Medidas externas', 'Peso', 'Notas'],
        filas: [
          ['T-Top 10', '21 L', 'Ø249 × 450 mm', '585 × 462 × 460 mm', '45 kg', '4 bandejas · llenado manual'],
          ['T-Top 11', '27 L', 'Ø280 × 452 mm', '594 × 495 × 457 mm', '52 kg', 'Llenado manual o automático'],
          ['T-Edge 10', '23 L', 'Ø250 × 460 mm', '480 × 500 × 580 mm', '53 kg', '5 bandejas · monofásico'],
          ['T-Edge 11', '27 L', 'Ø280 × 460 mm', '500 × 500 × 580 mm', '56 kg', 'monofásico'],
        ],
      },
      {
        familia: 'Mesa, Clase S · EN 13060',
        encabezados: ['Modelo', 'Cámara', 'Medidas externas', 'Potencia'],
        filas: [
          ['2540EKA', '23 L', '508 × 362 × 550 mm', '2.200 W'],
          ['D-Line 2840EKA', '28,5 L', '—', '2.200 W'],
          ['3850EA', '65 L', '660 × 525 × 695 mm', '2.400 W'],
          ['D-Line 3850EA', '65 L', '720 × 540 × 765 mm', '2.400 W'],
          ['D-Line 3870EA', '85 L', '720 × 540 × 940 mm', '3.000 W'],
        ],
      },
      {
        familia: 'Medianos móviles · HSG D-Line',
        nota: 'Funcionan sin acometidas del edificio.',
        encabezados: ['Modelo', 'Cámara', 'Medidas de cámara', 'Medidas externas', 'Peso', 'Potencia'],
        filas: [
          ['3870HSG D-Line', '85 L', 'Ø384 × 758 mm', '720 × 1365 × 1180 mm', '180 kg', '9 kW trifásico'],
          ['5075HSG-D', '160 L', '—', '857 × 1660 × 1286 mm', '366 kg', '18 kW'],
        ],
      },
      {
        familia: 'Central · EN 285',
        encabezados: ['Modelo', 'Cámara', 'Medidas de cámara', 'Generador', 'Puertas'],
        filas: [
          ['5075GS', '160 L', 'Ø500 × 810 mm', '18 kW', '1 o 2'],
          ['50125GS', '250 L', 'Ø500 × 1250 mm', '18 kW', '1 o 2'],
          ['4472', '120 L', '408 × 408 × 730 mm', '18 kW', '1 o 2'],
          ['4496', '160 L', '408 × 408 × 970 mm', '18 kW', '1 o 2'],
          ['5596', '250 L', '508 × 508 × 970 mm', '27 kW', '1 o 2'],
          ['55120', '310 L', '508 × 508 × 1210 mm', '27 kW', '1 o 2'],
          ['T-Max 6', '430 L · 6 StU', '660 × 660 × 990 mm', '36 kW', '1 o 2'],
          ['T-Max 8', '565 L · 8 StU', '660 × 660 × 1295 mm', '36 kW', '1 o 2'],
          ['6671130', '610 L', '660 × 710 × 1295 mm', '36 kW', '1 o 2'],
          ['69180', '1.010 L', '610 × 910 × 1815 mm', '—', '1 o 2'],
        ],
      },
    ],
    // TODO · volumen real del 5075HSG: con Ø500 × 750 la cámara da 147 L, no 160,
    //   y su página declara EN 285 y EN 13060 a la vez. Confirmar con fábrica.
    // TODO · potencia del generador del 69180, no publicada.
    ciclos: [
      {
        familia: 'Mesa · T-Top 10, tiempo total',
        items: [
          '134 °C sin envolver · 24 min',
          '134 °C envuelto · 52 min',
          '121 °C sin envolver · 34 min',
          '121 °C envuelto · 72 min',
          'Priones · 70 min',
          'Bowie-Dick y prueba de vacío',
        ],
      },
      {
        familia: 'Central · 44/55 Compact, tiempo de exposición',
        items: [
          'Sin envolver · 134 °C / 3 min',
          'Envuelto · 134 °C / 4 min',
          'Doble envuelto · 134 °C / 7 min',
          'Material poroso · 121 °C / 15 min',
          'Priones · 134 °C / 18 min',
          'Bowie-Dick · 134 °C / 3,5 min',
          'Prueba de vacío',
        ],
      },
    ],
    instalacionFamilia: 'Central · 44/55 Compact',
    instalacion: [
      { label: 'Eléctrico', valor: 'Trifásico 208–415 V · 18 kW (27 kW en el 55120)' },
      { label: 'Agua del generador', valor: 'Dureza < 0,1 mmol/L y conductividad < 50 µS/cm · 25–37 L/h' },
      { label: 'Agua de enfriamiento', valor: '2–5 bar · alrededor de 17 L/min' },
      { label: 'Drenaje', valor: 'Mínimo 2", resistente a 80 °C' },
      { label: 'Aire comprimido', valor: '6–8 bar' },
      { label: 'Vapor de planta', valor: 'Opcional · 97–100 % seco, máximo 2,8 bar' },
      { label: 'Mesa', valor: 'Toma monofásica y agua desmineralizada para el depósito' },
    ],
    normasDeclaradas: [
      { familia: 'Mesa', normas: ['EN 13060', 'IEC 61010-1 y -2-040', 'PED 2014/68/UE', 'ISO 13485:2016', 'CE bajo MDR'] },
      { familia: 'Central', normas: ['EN 285', 'ANSI/AAMI ST8', 'ISO 13485:2016', 'PED 2014/68/UE', 'ASME'] },
    ],
    diferenciales: ['21 – 1.010 L, de mesa a central', 'EN 285 y AAMI ST8', 'Ciclo envuelto de 4 min a 134 °C'],
    preguntasCotizacion: [
      'Cirugías por día y por especialidad',
      'Cargas por turno y turnos que opera la central',
      'Si procesa bandejas o carros completos',
      'Espacio disponible y necesidad de doble puerta con barrera sanitaria',
      'Acometidas de vapor, agua, desagüe y eléctrica disponibles',
    ],
    relacionadas: [
      { producto: 'svm/papel-para-esterilizacion', porque: 'El vapor solo esteriliza lo que atraviesa. El empaque sostiene la barrera hasta sala.' },
      { producto: '2i/indicadores-biologicos', porque: 'La única evidencia de letalidad del ciclo. Sin ella no hay liberación que sostenga una auditoría.' },
      { producto: 'svm/repuestos', porque: 'Empaquetadura y válvulas son partes de desgaste. En inventario, una parada de días es de horas.' },
    ],
    servicio: [
      'Calificación de instalación y de operación, con prueba de vacío y Bowie-Dick de aceptación',
      'Mantenimiento preventivo con rutina definida por equipo',
      'Repuesto original con existencias en Bogotá',
    ],
    fuenteBrochure: 'https://tuttnauer.com/medical-autoclaves/hospital-cssd/large-autoclaves/44-and-55-compact-series/technical-chart',
    // Foto: Serie 69 de central, horizontal de puerta abatible. Fuente: https://tuttnauer.com/medical-autoclaves/hospital-cssd/large-autoclaves
    media: { foto: '/productos/tuttnauer-autoclaves/foto.webp' },
    seo: {
      titulo: 'Autoclaves Tuttnauer en Colombia | Servimedical',
      descripcion: 'Autoclaves de vapor Tuttnauer de 21 a 1.010 L: mesa Clase B bajo EN 13060 y central bajo EN 285. Instalación, calificación y repuesto original desde Bogotá.',
    },
  },

  {
    marca: 'tuttnauer',
    slug: 'baja-temperatura',
    linea: 'baja-temperatura',
    nombre: 'PlazMax',
    tipo: 'equipo',
    orden: 2,
    lead: 'Esterilización a baja temperatura con peróxido de hidrógeno vaporizado, por debajo de 55 °C y en ciclos de 32 a 48 minutos. Sin consumo de agua.',
    franja: [
      { label: 'Cámara', valor: '47 · 109 · 162 L' },
      { label: 'Ciclo', valor: '32 – 48 min' },
      { label: 'Temperatura', valor: '50 – 55 °C' },
      { label: 'Norma del equipo', valor: 'ISO 14937' },
    ],
    descripcion: [
      'PlazMax: plasma de peróxido de hidrógeno en cámaras de 47, 109 y 162 L, con ciclos de 32 a 48 minutos. Para óptica, electrónica y lúmenes que el vapor destruye; la carga sale lista, sin aireación.',
    ],
    modelos: [
      {
        encabezados: ['Modelo', 'Cámara', 'Estándar', 'Avanzado', 'Endoscopio', 'Medidas externas', 'Potencia'],
        filas: [
          ['P50', '47 L', '35 min', '40 min', '32 min', '702 × 1528 × 729 mm', '3.100 W'],
          ['P110', '109 L', '39 min', '44 min', '37 min', '702 × 1768 × 729 mm', '4.300 W'],
          ['P160', '162 L', '43 min', '48 min', '41 min', '702 × 1768 × 1029 mm', '4.300 W'],
        ],
      },
    ],
    ciclos: [{ items: ['Prueba de penetración', 'Prueba de fuga'] }],
    instalacion: [
      { label: 'Eléctrico', valor: 'Monofásico, configurado para la red de la institución (60 Hz) · 13,5 y 18,7 A según modelo' },
      { label: 'Agua', valor: 'No requiere' },
      { label: 'Fondo con dos puertas', valor: '736 mm · 1.036 mm en el P160' },
    ],
    // El sitio dice trifásico, pero los folletos 2020 en español, francés y alemán
    // dicen monofásico, y 13,5 A sólo es posible en monofásico. Se publica
    // monofásico. TODO · confirmación escrita de fábrica.
    // No declara ISO 22441: no va en la franja ni en las normas.
    normasDeclaradas: [
      { normas: ['ISO 14937', 'ISO 13485', 'EN 61010-2-040', 'EN 60601-1', 'CE 0344'] },
    ],
    diferenciales: ['47 – 162 L', 'Desde 32 min', 'Sin consumo de agua'],
    preguntasCotizacion: [
      'Volumen de material termosensible por turno',
      'Tipo de lúmenes y longitudes que hay que procesar',
      'Urgencia de rotación entre cirugías',
      'Disponibilidad de empaque en Tyvek o SMS',
    ],
    relacionadas: [
      { producto: 'svm/papel-para-esterilizacion', porque: 'La celulosa aborta el ciclo. Esta línea necesita barrera en Tyvek.' },
      { producto: '2i/indicadores-quimicos', porque: 'Los indicadores de vapor no viran con peróxido. No sirven como control aquí.' },
      { producto: 'svm/repuestos', porque: 'Electrónica sensible: el canal de fábrica evita paradas largas por una parte menor.' },
    ],
    servicio: [
      'Calificación de instalación y de operación del ciclo de baja temperatura',
      'Mantenimiento preventivo con rutina propia del equipo de plasma',
      'Entrenamiento en carga, empaque compatible y control del proceso',
    ],
    fuenteBrochure: 'https://tuttnauer.com/sites/default/files/brochures/plazmax-low-temperature-plasma-sterilizer--tuttnauer--es--29-11-2020.pdf',
    // Foto: PlazMax, tomada del brochure oficial en español. Fuente: https://tuttnauer.com/sites/default/files/brochures/plazmax-low-temperature-plasma-sterilizer--tuttnauer--es--29-11-2020.pdf
    media: { foto: '/productos/tuttnauer-baja-temperatura/foto.webp' },
    seo: {
      titulo: 'PlazMax Tuttnauer en Colombia | Servimedical',
      descripcion: 'PlazMax de Tuttnauer: plasma de peróxido de hidrógeno de 47 a 162 L, ciclos de 32 a 48 minutos por debajo de 55 °C y sin consumo de agua.',
    },
  },

  {
    marca: 'tuttnauer',
    slug: 'termodesinfectoras',
    linea: 'termodesinfectoras',
    nombre: 'TIVA',
    tipo: 'equipo',
    orden: 3,
    lead: 'Termodesinfectoras de 65 a 430 L, de 8 a 18 cestas DIN, con secado por aire filtrado HEPA H14 y cuarenta programas.',
    franja: [
      { label: 'Capacidad', valor: 'Hasta 18 cestas DIN' },
      { label: 'Cámara', valor: '65 – 430 L' },
      { label: 'Desinfección', valor: 'Más de 90 °C' },
      { label: 'Secado', valor: 'Aire filtrado HEPA H14' },
    ],
    descripcion: [
      'TIVA: termodesinfectoras de cámara única y doble puerta para instrumental quirúrgico, con lavado, desinfección térmica y secado por aire filtrado en un solo ciclo. Capacidad en cestas DIN según modelo.',
    ],
    modelos: [
      {
        encabezados: ['Modelo', 'Cámara', 'Cestas DIN', 'Puerta', 'Medidas externas'],
        filas: [
          ['Tiva 2', '65 L', '—', 'Vidrio, manual', '595 × 520 × 600 mm'],
          ['Tiva 8', '165 L', '8, en 4 niveles', 'Vidrio, manual batiente', '600 o 900 × 650 × 860 mm'],
          ['Tiva 10-M', '265 L', '12, en 6 niveles', 'Vidrio, manual batiente · 1 o 2 puertas', '650 × 700 × 1850 mm'],
          ['Tiva 10-V', '265 L', '12, en 6 niveles', 'Vidrio, automática corrediza · 1 o 2 puertas', '680 × 700 × 1950 mm'],
          ['Tiva 15-V', '430 L', '18, en 6 niveles', 'Automática corrediza · 1 o 2 puertas', '1000 × 900 × 1900 mm'],
        ],
      },
    ],
    // TODO · el Tiva 8 figura con 165 L en la web y 175 L en los folletos.
    // TODO · ISO 15883 sólo aparece en el folleto del Tiva 2. Las páginas actuales
    //   no declaran la norma ni el valor A0: pedir la declaración de conformidad
    //   antes de publicarlas.
    instalacion: [
      { label: 'Agua', valor: 'Fría ablandada y desmineralizada · caliente opcional' },
      { label: 'Drenaje', valor: 'DN40' },
      { label: 'Eléctrico', valor: 'Tiva 8: 6,3 a 8,8 kW · monofásico o trifásico, configurado para la red de la institución (60 Hz)' },
      { label: 'Calentamiento', valor: 'Eléctrico, por vapor o híbrido' },
    ],
    diferenciales: ['Hasta 18 cestas DIN', '40 programas', 'Secado HEPA H14'],
    preguntasCotizacion: [
      'Número de procedimientos por día y tipo de instrumental',
      'Cantidad de carros que hay que procesar por turno',
      'Calidad del agua de alimentación disponible',
      'Espacio en el área de lavado y paso hacia la zona limpia',
    ],
    relacionadas: [
      { producto: 'svm/mobiliario-acero-inoxidable', porque: 'Sin puesto de prelavado y escurrido, el material entra con residuo y el ciclo no lo corrige.' },
      { producto: 'svm/papel-para-esterilizacion', porque: 'Lo que sale limpio se empaca de inmediato, o espera descubierto.' },
      { producto: 'svm/repuestos', porque: 'Bombas, válvulas y sensores se desgastan en un equipo que trabaja con agua todo el día.' },
    ],
    servicio: [
      'Calificación de instalación y de operación del proceso de lavado',
      'Mantenimiento preventivo con protocolo definido por equipo',
      'Entrenamiento al personal de la zona de lavado',
    ],
    fuenteBrochure: 'https://www.tuttnauer.com/sites/default/files/2023-11/TIVA-disinfector-washers--Tuttnauer-EN-2022.pdf',
    // Foto: Tiva 8 con carga. Fuente: https://tuttnauer.com/dental-autoclaves/washer-disinfectors/tiva-8-washer
    media: { foto: '/productos/tuttnauer-termodesinfectoras/foto.webp' },
    seo: {
      titulo: 'Termodesinfectoras TIVA de Tuttnauer | Servimedical',
      descripcion: 'TIVA de Tuttnauer: termodesinfectoras de 65 a 430 L, hasta 18 cestas DIN, con secado por aire filtrado HEPA H14 y cuarenta programas.',
    },
  },

  /* ════════════════════════════════════════════════════════ SANQIANG ════ */
  {
    marca: 'sanqiang',
    slug: 'termodesinfectoras',
    linea: 'termodesinfectoras',
    nombre: 'SQ-X y SQ-KX',
    tipo: 'equipo',
    orden: 3,
    lead: 'Termodesinfectoras de 350 a 560 L, de 8 a 12 cestas DIN, que lavan, desinfectan térmicamente y secan en un solo ciclo.',
    franja: [
      { label: 'Capacidad', valor: '8 a 12 cestas DIN' },
      { label: 'Cámara', valor: '350 – 560 L' },
      { label: 'Desinfección', valor: 'Más de 90 °C · 93–97 °C en la serie KX' },
      { label: 'Alimentación', valor: 'Trifásico, configurado para la red de la institución (60 Hz) · 30 a 40 kVA según modelo' },
    ],
    descripcion: [
      'SQ-X y SQ-KX: termodesinfectoras de 350 a 536 L para hasta doce cestas DIN en cuatro niveles, con desinfección térmica de 93 a 97 °C en la serie KX y secado por aire caliente.',
    ],
    modelos: [
      {
        encabezados: ['Modelo', 'Cámara', 'Cestas DIN', 'Medidas de cámara', 'Medidas externas', 'Potencia'],
        filas: [
          ['SQ-X360', '350 L', '8, en 4 niveles', '627 × 595 × 980 mm', '950 × 825 × 2060 mm', '31 kVA'],
          ['SQ-KX-490', '470 L', '12, en 4 niveles', '693 × 728 × 935 mm', '1190 × 900 × 2020 mm', '30 kVA'],
          ['SQ-KX-530', '536 L', '12, en 4 niveles', '693 × 828 × 935 mm', '1270 × 1000 × 2020 mm', '40 kVA'],
          ['SQ-X560', '560 L', '—', '750 × 740 × 940 mm', '1350 × 1050 × 2100 mm', '31 kW'],
        ],
      },
    ],
    // TODO · cestas de la SQ-X560: las fuentes dan 8 y 12.
    // TODO · número de programas de la KX: la ficha dice «6 + 11» en un sitio y
    //   «6 + DIY» en otro. Mientras tanto no se publica una cifra.
    // TODO · no declara ISO 15883 ni el valor A0.
    instalacion: [
      { label: 'Eléctrico', valor: 'Trifásico, configurado para la red de la institución (60 Hz)' },
      { label: 'Agua', valor: '0,2 – 0,5 MPa' },
      { label: 'Ruido', valor: '≤ 75 dB' },
    ],
    normasDeclaradas: [{ normas: ['CE', 'ISO 13485'] }],
    diferenciales: ['Hasta 12 cestas DIN', '93 – 97 °C en la serie KX', 'Hasta 40 kVA trifásico'],
    preguntasCotizacion: [
      'Número de procedimientos por día y tipo de instrumental',
      'Cantidad de carros que hay que procesar por turno',
      'Calidad del agua de alimentación disponible',
      'Espacio en el área de lavado y paso hacia la zona limpia',
    ],
    relacionadas: [
      { producto: 'svm/mobiliario-acero-inoxidable', porque: 'Sin puesto de prelavado y escurrido, el material entra con residuo y el ciclo no lo corrige.' },
      { producto: 'svm/papel-para-esterilizacion', porque: 'Lo que sale limpio se empaca de inmediato, o espera descubierto.' },
      { producto: 'svm/repuestos', porque: 'Bombas, válvulas y sensores se desgastan en un equipo que trabaja con agua todo el día.' },
    ],
    servicio: [
      'Instalación con conexión hidráulica y de desagüe, y puesta en marcha',
      'Mantenimiento preventivo con protocolo definido por equipo',
      'Entrenamiento al personal de la zona de lavado',
    ],
    // Foto: SQ-X360 con las cestas fuera. Fuente: https://www.sanqiangmedical.com/Automatic-cleaning-and-disinfection-device.html
    media: { foto: '/productos/sanqiang-termodesinfectoras/foto.webp' },
    seo: {
      titulo: 'Termodesinfectoras Sanqiang en Colombia | Servimedical',
      descripcion: 'SQ-X y SQ-KX de Sanqiang: termodesinfectoras de 350 a 560 L, de 8 a 12 cestas DIN, con desinfección a 93–97 °C y secado por aire caliente.',
    },
  },

  {
    marca: 'sanqiang',
    slug: 'autoclaves',
    linea: 'autoclaves',
    nombre: 'Autoclaves',
    tipo: 'equipo',
    orden: 1,
    lead: 'Autoclaves de vapor de 100 a 1.500 L: horizontales compactos y de vacío pulsante para centrales de alto volumen.',
    franja: [
      { label: 'Cámara', valor: '100 – 1.500 L' },
      { label: 'Temperatura', valor: '121 y 134 °C' },
      { label: 'Uniformidad', valor: '± 0,5 °C, en central' },
      { label: 'Vacío final', valor: '−96 kPa, en central' },
    ],
    descripcion: [
      'Autoclaves de vapor de 100 a 1.500 L: horizontales compactos para servicios pequeños y equipos de central con una o dos puertas. Misma ingeniería de cámara y control de presión en toda la familia. Los de mesa y los verticales de laboratorio tienen ficha propia.',
    ],
    modelos: [
      {
        familia: 'Horizontales compactos · EN 13060',
        encabezados: ['Modelo', 'Cámara', 'Medidas de cámara', 'Medidas externas', 'Peso', 'Potencia'],
        filas: [
          ['SQ-M100', '100 L', 'Ø420 × 700 mm', '1150 × 770 × 1520 mm', '310 kg', '15 kVA'],
          ['SQ-M200', '200 L', 'Ø500 × 1000 mm', '1360 × 810 × 1580 mm', '360 kg', '18 kVA'],
        ],
      },
      {
        familia: 'Central · vacío pulsante',
        nota: 'De las tallas de 255, 360 y 450 L el fabricante sólo publica el volumen.',
        encabezados: ['Modelo', 'Cámara', 'Medidas de cámara', 'Medidas externas', 'Peso'],
        filas: [
          ['MD.JD-250', '255 L', '—', '—', '—'],
          ['MD.JD-360', '360 L', '—', '—', '—'],
          ['MD.JD-450', '450 L', '—', '—', '—'],
          ['PVS·JD-600', '638 L', '610 × 910 × 1150 mm', '1440 × 1950 × 1620 mm', '1.250 kg'],
          ['PVS·JD-800', '832 L', '610 × 910 × 1500 mm', '1440 × 1950 × 2050 mm', '1.400 kg'],
          ['PVS·JD-1000', '1.001 L', '610 × 910 × 1820 mm', '1440 × 1950 × 2100 mm', '1.550 kg'],
          ['PVS·JD-1200', '1.203 L', '680 × 1180 × 1500 mm', '1480 × 1980 × 2100 mm', '1.950 kg'],
          ['PVS·JD-1500', '1.500 L', '680 × 1180 × 1900 mm', '1616 × 2150 × 2315 mm', '2.390 kg'],
        ],
      },
    ],
    // TODO · qué significan los sufijos S y D. Por convención del sector serían
    //   una y dos puertas, pero el fabricante no lo define: no se publica.
    // TODO · tiempos de ciclo de los equipos de central, no publicados.
    // TODO · una ficha del SQ-M100 dice 220 V y otra 380 V. Da igual para
    //   publicar —la tensión no se publica, ver docs/red-electrica-colombia.md—
    //   pero hay que resolverlo antes de cotizar una acometida.
    instalacionFamilia: 'Central',
    instalacion: [
      { label: 'Presión de trabajo', valor: 'Máximo 0,28 MPa' },
      { label: 'Temperatura máxima', valor: '139 °C' },
      { label: 'Fuga de vacío', valor: '≤ 0,13 kPa/min' },
      { label: 'Eléctrico', valor: 'Trifásico, configurado para la red de la institución (60 Hz) · 48–54 kVA' },
    ],
    // No declara EN 285. No publicar «EN 285» ni «Clase B» para la central.
    normasDeclaradas: [
      { familia: 'Compactos', normas: ['EN 13060'] },
      { familia: 'Central', normas: ['CE', 'ISO 13485', 'ASME'] },
    ],
    diferenciales: ['100 – 1.500 L, compactos y central', 'Uniformidad ± 0,5 °C', '1 a 99 pulsos de vacío'],
    preguntasCotizacion: [
      'Cargas por turno y turnos que opera la central',
      'Si procesa bandejas o carros completos',
      'Material que procesa y tamaño promedio del set',
      'Acometidas de vapor, agua, desagüe y eléctrica disponibles',
    ],
    relacionadas: [
      { producto: 'svm/papel-para-esterilizacion', porque: 'El vapor solo esteriliza lo que atraviesa. El empaque sostiene la barrera hasta sala.' },
      { producto: '2i/indicadores-biologicos', porque: 'La evidencia de letalidad del ciclo, sin la cual no hay liberación.' },
      { producto: 'svm/repuestos', porque: 'Empaquetadura y válvulas definen el tiempo de parada cuando fallan.' },
    ],
    servicio: [
      'Instalación y puesta en marcha con técnicos propios',
      'Mantenimiento preventivo y correctivo',
      'Repuesto original por importación directa',
    ],
    // Foto: Serie MD.JD de vacío pulsante. Fuente: https://www.sanqiangmedical.com/Large-autoclave-sterilizer.html
    media: { foto: '/productos/sanqiang-autoclaves/foto.webp' },
    seo: {
      titulo: 'Autoclaves Sanqiang en Colombia | Servimedical',
      descripcion: 'Autoclaves Sanqiang de 100 a 1.500 L: horizontales compactos EN 13060 y vacío pulsante de central con uniformidad de ±0,5 °C.',
    },
  },

  {
    marca: 'sanqiang',
    slug: 'autoclaves-de-mesa',
    linea: 'autoclaves',
    nombre: 'Autoclaves de mesa',
    tipo: 'equipo',
    orden: 5,
    lead: 'Autoclaves de mesa Clase B de 23 y 45 L, con triple vacío, secado al vacío e impresora integrada para el registro de cada ciclo.',
    franja: [
      { label: 'Cámara', valor: '23 y 45 L' },
      { label: 'Temperatura', valor: '121 y 134 °C' },
      { label: 'Vacío', valor: 'Pre y post vacío, 3 pulsos' },
      { label: 'Registro', valor: 'Impresora térmica y USB' },
    ],
    descripcion: [
      'Generador de vapor integrado y cámara en acero inoxidable 304, con canasta de tres bandejas; cada ciclo gasta unos 500 ml de agua. Doble bloqueo de puerta, autodiagnóstico con alarma y protección contra sobrecalentamiento, y cada ciclo sale impreso y se descarga por USB.',
    ],
    modelos: [
      {
        familia: 'Mesa · Clase B',
        encabezados: ['Modelo', 'Cámara', 'Temperaturas', 'Vacío', 'Secado'],
        filas: [
          ['SQ-Z23', '23 L', '121 y 134 °C', '3 pulsos', 'Al vacío'],
          ['SQ-Y45', '45 L', '121 y 134 °C', '3 pulsos', 'Al vacío'],
        ],
      },
    ],
    // TODO · medidas de cámara y externas, peso y potencia: el fabricante no
    //   las publica en la ficha del SQ-Z23 / SQ-Y45 (consultada el 22/11/2026).
    //   Las del SQ-Z18 y SQ-Z45 que tenía el sitio ya no aparecen en sanqiangmedical.com.
    ciclos: [
      {
        familia: 'SQ-Z23 y SQ-Y45, tiempo total',
        items: [
          'Sólidos 134 °C · 18–30 min',
          'Envuelto 134 °C · 30–40 min',
          'Textil · 45–65 min',
          'Priones · 45–70 min',
          'Plásticos 105 °C · 50–65 min',
          'Bowie-Dick · 22–35 min',
          'Prueba de vacío · 4–10 min',
        ],
      },
    ],
    instalacion: [
      { label: 'Agua', valor: 'Tanque de 2 L limpia y 8 L residual · 500 ml por ciclo' },
    ],
    normasDeclaradas: [{ normas: ['Clase B (norma europea)'] }],
    diferenciales: ['Clase B con triple vacío', 'Impresora térmica y USB', '500 ml de agua por ciclo'],
    preguntasCotizacion: [
      'Ciclos por día y tipo de instrumental',
      'Si procesa material envuelto, textil o plásticos',
      'Si necesita el registro impreso o en USB para la trazabilidad',
      'Espacio disponible en el mesón y toma eléctrica',
    ],
    relacionadas: [
      { producto: 'svm/papel-para-esterilizacion', porque: 'El vapor solo esteriliza lo que atraviesa. El empaque sostiene la barrera hasta sala.' },
      { producto: '2i/indicadores-biologicos', porque: 'La evidencia de letalidad del ciclo, sin la cual no hay liberación.' },
      { producto: 'svm/repuestos', porque: 'Empaquetadura y válvulas definen el tiempo de parada cuando fallan.' },
    ],
    servicio: [
      'Instalación y puesta en marcha con técnicos propios',
      'Mantenimiento preventivo y correctivo',
      'Repuesto original por importación directa',
    ],
    // Fuente: https://www.sanqiangmedical.com/Tabletop-autoclave.html (22/11/2026).
    // Foto: la entregó Servimedical (23L Pulsating, SQ-Z23).
    media: { foto: '/productos/sanqiang-autoclaves-de-mesa/foto.webp' },
    seo: {
      titulo: 'Autoclaves de mesa Sanqiang en Colombia | Servimedical',
      descripcion: 'Autoclaves de mesa Sanqiang Clase B de 23 y 45 L: triple vacío, secado al vacío, 121 y 134 °C, impresora térmica y USB para la trazabilidad.',
    },
  },

  {
    marca: 'sanqiang',
    slug: 'autoclaves-verticales',
    linea: 'autoclaves',
    nombre: 'Autoclaves verticales',
    tipo: 'equipo',
    orden: 6,
    lead: 'Autoclaves verticales de laboratorio de 50, 80 y 100 L, con cámara cilíndrica de carga superior y presión de trabajo de 0,2 MPa.',
    franja: [
      { label: 'Cámara', valor: '50 – 100 L' },
      { label: 'Presión de trabajo', valor: '0,2 MPa' },
      { label: 'Canastas', valor: '1 o 2' },
      { label: 'Potencia', valor: '3,6 – 6,1 kVA' },
    ],
    descripcion: [
      'Esterilizadores de vapor a presión para laboratorio, con cámara cilíndrica de Ø365 mm y canastas de Ø362 mm. El más grande ocupa 610 × 546 mm de piso: cabe junto al mesón sin obra.',
    ],
    modelos: [
      {
        familia: 'Vertical · laboratorio',
        encabezados: ['Modelo', 'Cámara', 'Medidas de cámara', 'Medidas externas', 'Canastas', 'Peso', 'Potencia'],
        filas: [
          ['SQ-ZL50', '50 L', 'Ø365 × 667 mm', '570 × 546 × 990 mm', '1', '70 kg', '3,6 kVA'],
          ['SQ-ZL80', '80 L', 'Ø365 × 695 mm', '610 × 546 × 1030 mm', '2', '90 kg', '5,1 kVA'],
          ['SQ-ZL100', '100 L', 'Ø365 × 860 mm', '610 × 546 × 1200 mm', '2', '95 kg', '6,1 kVA'],
        ],
      },
    ],
    // TODO · temperatura en °C, programas, tiempos de ciclo, secado y normas:
    //   no publicados. La ficha dice «Working Temperature 0.2MPa» (un valor de
    //   presión bajo el rótulo de temperatura): se publica como presión.
    diferenciales: ['50 a 100 L de carga superior', 'Huella de 610 × 546 mm', 'Para laboratorio'],
    preguntasCotizacion: [
      'Qué procesa el laboratorio: medios de cultivo, material o residuos',
      'Volumen por ciclo y ciclos por día',
      'Si el material va en canasta abierta o en recipientes',
      'Espacio y acometida eléctrica disponibles',
    ],
    relacionadas: [
      { producto: '2i/indicadores-biologicos', porque: 'La evidencia de letalidad del ciclo, sin la cual no hay liberación.' },
      { producto: 'svm/papel-para-esterilizacion', porque: 'El vapor solo esteriliza lo que atraviesa. El empaque sostiene la barrera.' },
      { producto: 'svm/repuestos', porque: 'Empaquetadura y válvulas definen el tiempo de parada cuando fallan.' },
    ],
    servicio: [
      'Instalación y puesta en marcha con técnicos propios',
      'Mantenimiento preventivo y correctivo',
      'Repuesto original por importación directa',
    ],
    // Fuente: https://www.sanqiangmedical.com/Laboratory-autoclave-sterilizer.html (22/11/2026).
    // Foto: la entregó Servimedical (Vertical Steam Sterilizer).
    media: { foto: '/productos/sanqiang-autoclaves-verticales/foto.webp' },
    seo: {
      titulo: 'Autoclaves verticales Sanqiang en Colombia | Servimedical',
      descripcion: 'Autoclaves verticales Sanqiang de laboratorio de 50, 80 y 100 L: carga superior, 0,2 MPa de presión de trabajo y huella de 610 × 546 mm.',
    },
  },

  {
    marca: 'sanqiang',
    slug: 'baja-temperatura',
    linea: 'baja-temperatura',
    nombre: 'SQ-WD',
    tipo: 'equipo',
    orden: 2,
    lead: 'Plasma de peróxido de hidrógeno de 100 a 190 L, con ciclo corto de 30 minutos y agente en cápsula.',
    franja: [
      { label: 'Cámara', valor: '100 · 135 · 190 L' },
      { label: 'Ciclo', valor: '30 / 50 / 60 min' },
      { label: 'Temperatura', valor: '45 – 55 °C' },
      { label: 'Norma del equipo', valor: 'EN ISO 14937' },
    ],
    descripcion: [
      'SQ-WD: plasma de peróxido de 100 a 190 L con ciclo corto de 30 minutos. El agente viene en cápsula, así que el operario no lo manipula, y la alimentación es monofásica: no exige acometida trifásica nueva.',
    ],
    modelos: [
      {
        encabezados: ['Modelo', 'Cámara', 'Medidas de cámara', 'Medidas externas', 'Peso', 'Potencia'],
        filas: [
          ['SQ-WD-100', '100 L', '700 × 430 × 360 mm', '1067 × 790 × 1782 mm', '301 kg', '3,4 kVA'],
          ['SQ-WD-135', '135 L', '750 × 450 × 400 mm', '1067 × 790 × 1782 mm', '308 kg', '3,5 kVA'],
          ['SQ-WD-190', '190 L', '820 × 510 × 460 mm', '1067 × 790 × 1782 mm', '341 kg', '4,3 kVA'],
        ],
      },
    ],
    // TODO · límite de lúmenes de la serie SQ-WD. El dato de 1 mm × 1 m rígido y
    //   3 m flexible es de las series SQ-D y SQ-DZ, no de esta.
    // TODO · registro INVIMA del SQ-WD-135.
    instalacion: [
      { label: 'Eléctrico', valor: 'monofásico · 3,4 a 4,3 kVA según modelo' },
      { label: 'Agua', valor: 'No requiere' },
    ],
    normasDeclaradas: [
      { normas: ['EN ISO 14937', 'EN ISO 13485:2016', 'EN 61010-2-040', 'GB 27955-2020'] },
    ],
    diferenciales: ['Hasta 190 L', 'Ciclo corto de 30 min', 'Agente en cápsula · monofásico'],
    preguntasCotizacion: [
      'Volumen de material termosensible por turno',
      'Tipo de lúmenes y longitudes que hay que procesar',
      'Urgencia de rotación entre cirugías',
      'Disponibilidad de empaque en Tyvek o SMS',
    ],
    relacionadas: [
      { producto: 'svm/papel-para-esterilizacion', porque: 'La celulosa aborta el ciclo. Esta línea necesita barrera en Tyvek.' },
      { producto: '2i/indicadores-quimicos', porque: 'Los indicadores de vapor no viran con peróxido. No sirven como control aquí.' },
      { producto: 'svm/repuestos', porque: 'Electrónica sensible: el canal de fábrica evita paradas largas por una parte menor.' },
    ],
    servicio: [
      'Instalación y puesta en marcha con técnicos propios',
      'Mantenimiento preventivo con rutina propia del equipo de plasma',
      'Entrenamiento en carga y empaque compatible',
    ],
    // Foto: SQ-WD. Fuente: https://www.sanqiangmedical.com/Plasma-Sterilizer.html
    media: { foto: '/productos/sanqiang-baja-temperatura/foto.webp' },
    seo: {
      titulo: 'Plasma SQ-WD de Sanqiang en Colombia | Servimedical',
      descripcion: 'SQ-WD de Sanqiang: plasma de peróxido de 100 a 190 L, ciclo corto de 30 minutos, agente en cápsula y alimentación monofásica.',
    },
  },

  {
    marca: 'sanqiang',
    slug: 'residuos-hospitalarios',
    linea: 'residuos-hospitalarios',
    /* Oculto. Sanqiang no muestra ningún equipo de residuos en su sitio, en su
       tienda oficial ni en búsquedas abiertas: la existencia la confirmó Felipe,
       no el fabricante. No se afirma en el sitio un equipo que no se puede
       documentar. Se publica cuando llegue la ficha del proveedor con modelo,
       capacidad, proceso, reducción log validada, acometidas y certificaciones. */
    publicado: false,
    nombre: 'Tratamiento de residuos',
    tipo: 'equipo',
    orden: 9,
    lead: 'Tratamiento de residuo biosanitario por vapor dentro de la institución, antes de que el material salga por la puerta.',
    franja: [
      { label: 'Método', valor: 'Vapor con trituración' },
      { label: 'Tratamiento', valor: 'En sitio, dentro de la institución' },
      { label: 'Origen', valor: 'Henan, China' },
    ],
    descripcion: [
      'Tratamiento de residuo biosanitario por vapor y trituración en el mismo sitio donde se genera, con la misma ingeniería de cámara y control de presión de los autoclaves de la marca.',
    ],
    diferenciales: ['Tratamiento en sitio', 'Mismo fabricante que la central', 'Importación directa'],
    preguntasCotizacion: [
      'Kilos de residuo biosanitario por día y por turno',
      'Si el tratamiento se hace en la central o en un recinto aparte',
      'Costo actual de la gestión externa, para comparar',
      'Acometidas disponibles en el recinto de residuos',
    ],
    relacionadas: [
      { producto: 'svm/mobiliario-acero-inoxidable', porque: 'El residuo se mueve en carro cerrado y diferenciado, nunca en el mismo que el material estéril.' },
      { producto: '2i/indicadores-biologicos', porque: 'La inactivación se verifica con control biológico, igual que una carga de esterilización.' },
      { producto: 'svm/repuestos', porque: 'El sistema de trituración es la parte de mayor desgaste del equipo.' },
    ],
    servicio: [
      'Instalación y puesta en marcha con técnicos propios',
      'Mantenimiento del sistema de trituración y del circuito de vapor',
      'Entrenamiento al personal que opera el recinto de residuos',
    ],
    seo: {
      titulo: 'Tratamiento de residuos Sanqiang | Servimedical',
      descripcion: 'Tratamiento de residuo biosanitario por vapor dentro de la institución, de Sanqiang. Representado en Colombia por Servimedical.',
    },
  },

  /* ═════════════════════════════════════════════════════════ AKARMAK ════ */
  {
    marca: 'akarmak',
    slug: 'residuos-hospitalarios',
    linea: 'residuos-hospitalarios',
    nombre: 'AKR',
    tipo: 'equipo',
    orden: 1,
    lead: 'Sistemas de esterilización de residuos biosanitarios con vapor a 135–140 °C y trituradora propia, desde 20 kg por ciclo en un hospital hasta 1.800 kg por hora en planta centralizada.',
    franja: [
      { label: 'Por lote · serie L', valor: '20 – 300 kg/ciclo' },
      { label: 'Planta · serie A', valor: '500 – 1.800 kg/ciclo' },
      { label: 'Inactivación', valor: 'Hasta 8 log₁₀' },
      { label: 'Temperatura', valor: '135 – 155 °C' },
    ],
    descripcion: [
      'AKR: tratamiento de residuo biosanitario por trituración y vapor, de 20 a 300 kg por ciclo en la serie de lotes y de 500 a 1.800 en planta. Inactivación de hasta 8 log₁₀ entre 135 y 155 °C.',
    ],
    modelos: [
      {
        encabezados: ['Modelo', 'Tipo', 'Capacidad', 'Ciclo', 'Proceso', 'Inactivación'],
        filas: [
          ['AKR250L', 'Trituración previa · hospital', '20 – 30 kg/ciclo', '30 – 35 min', '135–140 °C · 3–4 bar', '8 log₁₀'],
          ['AKR500L', 'Trituración previa · hospital', '50 – 70 kg/ciclo', '30 – 35 min', '135–140 °C · 3–4 bar', '8 log₁₀'],
          ['AKR1000L', 'Trituración previa · hospital', '100 – 130 kg/ciclo', '40 – 45 min', '135–140 °C · 3–4 bar', '8 log₁₀'],
          ['AKR2500L', 'Trituración previa · planta', '250 – 300 kg/ciclo', '50 – 60 min', '135–140 °C · 3–4 bar', '8 log₁₀'],
          ['AKR500A', 'Trituración posterior · planta', '500 – 700 kg/ciclo', '35 – 40 min', '140–155 °C · 4–5 bar', '6 log₁₀'],
          ['AKR1000A', 'Trituración posterior · planta', '1.000 – 1.250 kg/ciclo', '45 – 50 min', '140–155 °C · 4–5 bar', '6 log₁₀'],
          ['AKR1500A', 'Trituración posterior · planta', '1.500 – 1.800 kg/ciclo', '50 – 55 min', '140–155 °C · 4–5 bar', '6 log₁₀'],
        ],
      },
    ],
    instalacion: [
      { label: 'Alcance', valor: 'Llave en mano: generador de vapor, presurización y cargue automático' },
      { label: 'Control', valor: 'Pantalla táctil Siemens' },
    ],
    // La validación del Instituto Robert Koch es una declaración del fabricante
    // sin informe público. Se publica como declaración, no como hecho.
    // TODO · pedir el informe de validación y el STAATT IV.
    // TODO · no se publican el volumen de cámara de la serie A (tres versiones
    //   distintas entre documentos) ni las potencias (los dos PDF no coinciden).
    normasDeclaradas: [
      { normas: ['PED 2014/68/UE', 'ASME VIII', 'AD 2000', 'ISO 9001:2015', 'Validación declarada por el fabricante: Instituto Robert Koch · STAATT IV'] },
    ],
    diferenciales: ['De hospital a planta centralizada', 'Hasta 8 log₁₀', 'Trituradora de fabricación propia'],
    preguntasCotizacion: [
      'Kilos de residuo biosanitario por día y por turno',
      'Si es tratamiento para una sola institución o para varias',
      'Espacio y acometidas disponibles en el recinto de tratamiento',
      'Autorización ambiental vigente',
    ],
    relacionadas: [
      { producto: 'svm/mobiliario-acero-inoxidable', porque: 'El residuo se mueve en carro cerrado y diferenciado hasta el recinto de tratamiento.' },
      { producto: '2i/indicadores-biologicos', porque: 'La inactivación se verifica con control biológico, igual que una carga de esterilización.' },
      { producto: 'svm/repuestos', porque: 'La trituradora es la parte de mayor desgaste de todo el sistema.' },
    ],
    servicio: [
      'Instalación llave en mano con técnicos propios',
      'Mantenimiento del sistema de trituración y del circuito de vapor',
      'Entrenamiento al personal del recinto de tratamiento',
    ],
    // El brochure 2025 no tiene capa de texto: se publica como PDF descargable tal cual.
    fuenteBrochure: 'https://www.akarmak.com/uploads/urunler_kategori/1687132054.pdf',
    // Foto: AKR con trituración previa (AKR250L a AKR2500L). Fuente: https://www.akarmak.com/en/products/medical-waste-sterilization/pre-autoclave-shredding
    media: { foto: '/productos/akarmak-residuos-hospitalarios/foto.webp' },
    seo: {
      titulo: 'Sistemas AKR de Akarmak en Colombia | Servimedical',
      descripcion: 'AKR de Akarmak: esterilización de residuo biosanitario con vapor y trituradora propia, de 20 kg por ciclo a 1.800 kg por hora, con 8 log₁₀ validados.',
    },
  },

  /* ══════════════════════════════════════════════════════════════ 2i ════ */
  {
    marca: '2i',
    slug: 'indicadores-quimicos',
    linea: 'indicadores',
    nombre: 'Indicadores químicos',
    tipo: 'consumible',
    captacion: true,
    // TODO · número de registro INVIMA. No se inventa: vacío hasta tenerlo.
    invima: '',
    orden: 1,
    lead: 'Indicadores de las clases 4, 5 y 6 de la ISO 11140-1, prueba de Bowie-Dick y paquetes de prueba, para vapor, peróxido de hidrógeno, óxido de etileno y formaldehído.',
    franja: [
      { label: 'Clases', valor: '2 · 4 · 5 · 6' },
      { label: 'Métodos', valor: 'Vapor · peróxido · óxido de etileno · formaldehído' },
      { label: 'Lectura', valor: 'Inmediata, por viraje' },
    ],
    descripcion: [
      'Indicadores de las clases 2, 4, 5 y 6 de la ISO 11140-1, prueba de Bowie-Dick y paquetes de prueba, para vapor, peróxido, óxido de etileno y formaldehído. El integrador Tipo 5 sigue el comportamiento de un indicador biológico.',
    ],
    modelos: [
      {
        encabezados: ['Tipo', 'Producto', 'Método', 'Presentación'],
        filas: [
          ['2', 'Bowie-Dick', 'Vapor', '—'],
          ['—', 'Paquete de prueba (PCD)', 'Vapor', '—'],
          ['4', 'Multivariable', 'Vapor', '—'],
          ['4', 'Multivariable', 'Peróxido de hidrógeno vaporizado', '—'],
          ['4', 'Multivariable', 'Formaldehído', '—'],
          ['5', 'Integrador', 'Vapor', '25 · 100 · 250'],
          ['5', 'Integrador', 'Óxido de etileno', '—'],
          ['6', 'Emulador', 'Vapor', '—'],
        ],
        cotizarCon: [1, 2],
      },
    ],
    // TODO · presentaciones y unidades por caja, que están en las fichas del
    //   portal de clientes de 2i.
    // El Tipo 2 del Bowie-Dick lo asigna el distribuidor; 2i no le asigna tipo.
    // 2i no tiene etiqueta de proceso Tipo 1 en su catálogo.
    normasDeclaradas: [{ normas: ['ISO 11140-1'] }],
    diferenciales: ['4 métodos cubiertos', 'Integrador Tipo 5', 'Bowie-Dick y paquete de prueba'],
    preguntasCotizacion: [
      'Cargas por día y por equipo',
      'Protocolo interno de monitoreo de la institución',
      'Método de esterilización de cada equipo',
      'Nivel de evidencia que exige el comité de infecciones',
    ],
    relacionadas: [
      { producto: '2i/indicadores-biologicos', porque: 'El químico es lectura inmediata, pero indicio. El biológico es la prueba.' },
      { producto: 'svm/papel-para-esterilizacion', porque: 'Uno va dentro del paquete y otro sobre la barrera. El consumo se mueve al mismo ritmo.' },
    ],
    servicio: [
      'Definición del esquema de monitoreo junto con la central',
      'Abastecimiento programado por carga y por equipo',
      'Entrenamiento en lectura e interpretación de viraje',
    ],
    // Foto: Bowie & Dick Test, línea hospitalaria. Fuente: https://www.2i.ind.br/cópia-linha-odontológica
    media: { foto: '/productos/2i-indicadores-quimicos/foto.webp' },
    seo: {
      titulo: 'Indicadores químicos 2i en Colombia | Servimedical',
      descripcion: 'Indicadores químicos 2i de las clases 4, 5 y 6 de ISO 11140-1, prueba de Bowie-Dick y paquetes de prueba para vapor, peróxido, óxido de etileno y formaldehído.',
    },
  },

  {
    marca: '2i',
    slug: 'indicadores-biologicos',
    linea: 'indicadores',
    nombre: 'Indicadores biológicos',
    tipo: 'consumible',
    captacion: true,
    // TODO · número de registro INVIMA. No se inventa: vacío hasta tenerlo.
    invima: '',
    orden: 2,
    lead: 'Indicadores biológicos autocontenidos con lectura desde 19 minutos en vapor, y lectoras e incubadora propias.',
    franja: [
      { label: 'Lectura en vapor', valor: '19 min a 24 h' },
      { label: 'Métodos', valor: 'Vapor · peróxido · formaldehído · óxido de etileno' },
      { label: 'Equipos', valor: 'Lectoras de 4 y 12 pozos' },
    ],
    descripcion: [
      'Esporas de alta resistencia para verificar la letalidad del ciclo, con lectura desde 19 minutos en vapor y versiones para peróxido, formaldehído y óxido de etileno. Es la única evidencia directa; todo lo demás es indicio.',
    ],
    modelos: [
      {
        encabezados: ['Producto', 'Método', 'Lectura', 'Caja'],
        filas: [
          ['Vapor 19 min', 'Vapor', '19 min', '50'],
          ['Vapor 1 h', 'Vapor', '1 h', '50'],
          ['Vapor 3 h', 'Vapor', '3 h', '50'],
          ['Vapor 8 h', 'Vapor', '8 h', '50'],
          ['Vapor 24 h', 'Vapor', '24 h', '10'],
          ['VH₂O₂', 'Peróxido de hidrógeno', '24 min / 8 h', '50'],
          ['FORM', 'Formaldehído', '2 h / 8 h', '50'],
          ['EO', 'Óxido de etileno', '4 h / 12 h', '50'],
        ],
        cotizarCon: [0, 1],
      },
    ],
    // TODO · para peróxido, formaldehído y óxido de etileno no se publican ni
    //   organismo ni población: no están en la ficha.
    // TODO · el sitio de 2i llama al EO de 12 h «indicador pH». Confirmar.
    normasDeclaradas: [{ familia: 'Vapor', normas: ['ANSI/AAMI/ISO 11138-1:2017'] }],
    diferenciales: ['Lectura desde 19 min', '4 métodos cubiertos', 'Lectoras e incubadora propias'],
    preguntasCotizacion: [
      'Frecuencia de control biológico que define el protocolo de la institución',
      'Número de equipos y de cargas que hay que cubrir',
      'Si la central tiene incubadora propia o depende de un laboratorio externo',
      'Tiempo de lectura que tolera la operación sin frenar el giro quirúrgico',
    ],
    relacionadas: [
      { producto: '2i/indicadores-quimicos', porque: 'El biológico se lee en horas; el químico, en el momento. La carga se libera con los dos.' },
      { producto: 'svm/papel-para-esterilizacion', porque: 'El biológico prueba que el ciclo fue letal. La barrera mantiene estéril la carga hasta abrirla.' },
    ],
    servicio: [
      'Definición de la frecuencia de control junto con la central',
      'Abastecimiento programado, con reserva para cargas con implantes',
      'Entrenamiento en incubación, lectura y conducta ante resultado no conforme',
    ],
    // Foto: Biological Test Steam 1h, línea hospitalaria. Fuente: https://www.2i.ind.br/cópia-linha-odontológica
    media: { foto: '/productos/2i-indicadores-biologicos/foto.webp' },
    seo: {
      titulo: 'Indicadores biológicos 2i en Colombia | Servimedical',
      descripcion: 'Indicadores biológicos 2i autocontenidos con lectura desde 19 minutos en vapor, bajo ISO 11138-1, y lectoras e incubadora propias.',
    },
  },

  /* ════════════════════════════════════════════════════ SERVIMEDICAL ════ */
  {
    marca: 'svm',
    /* La línea abarca dos etapas; esta mitad es la barrera, no la evidencia. */
    etapa: 'empaque',
    slug: 'papel-para-esterilizacion',
    linea: 'indicadores',
    nombre: 'Papel para esterilización y Tyvek',
    tipo: 'consumible',
    captacion: true,
    // TODO · número de registro INVIMA. No se inventa: vacío hasta tenerlo.
    invima: '',
    orden: 1,
    lead: 'Empaque de barrera estéril para cada método: papel para esterilización y rollos papel-película para vapor, y Tyvek para plasma y óxido de etileno.',
    franja: [
      { label: 'Norma', valor: 'ISO 11607-1 · EN 868' },
      { label: 'Sello', valor: 'Ancho mínimo de 6 mm' },
      { label: 'Indicador', valor: 'De proceso, impreso' },
      { label: 'Abastecimiento', valor: 'Programado contra el consumo real' },
    ],
    descripcion: [
      'Rollos y sobres papel-película para vapor, papel crepado y envoltorio SMS para doblado de sets, y Tyvek para baja temperatura. El material lo decide el método: la celulosa aborta un ciclo de peróxido.',
    ],
    /* Presentaciones. Las medidas van vacías hasta tener el catálogo propio:
       la celda vacía se pinta «—», nunca una cifra supuesta. */
    modelos: [
      {
        encabezados: ['Presentación', 'Método', 'Anchos o medidas'],
        filas: [
          ['Rollo papel-película', 'Vapor', PAPEL.anchosRollo || '—'],
          ['Bolsa papel-película', 'Vapor', PAPEL.medidasBolsa || '—'],
          ['Tyvek', 'Peróxido de hidrógeno · óxido de etileno', PAPEL.medidasTyvek || '—'],
        ],
        cotizarCon: [0],
      },
    ],
    normasDeclaradas: [{ normas: ['ISO 11607-1 y -2', 'EN 868-2, -3 y -5', 'ISO 11140-1'] }],
    diferenciales: ['Papel-película y Tyvek', 'ISO 11607 y EN 868', 'Abastecimiento programado'],
    preguntasCotizacion: [
      'Paquetes por turno y tamaño promedio del set',
      'Método de esterilización de cada línea de material',
      'Si el empaque es de sellado térmico o de doblado',
      'Consumo mensual actual, para programar el abastecimiento',
    ],
    relacionadas: [
      { producto: '2i/indicadores-quimicos', porque: 'Uno va sobre la barrera y otro dentro del paquete. El consumo se mueve al mismo ritmo.' },
      { producto: '2i/indicadores-biologicos', porque: 'La barrera mantiene estéril la carga. El biológico prueba que el ciclo fue letal.' },
    ],
    servicio: [
      'Abastecimiento programado contra el consumo real de la central',
      'Acompañamiento en la elección de barrera por método de esterilización',
      'Entrenamiento en conformación y sellado de paquete',
    ],
    // Foto de banco: bolsas papel-película (Pexels, cottonbro studio, licencia
    //   Pexels, uso comercial sin atribución obligatoria).
    //   https://www.pexels.com/photo/office-technology-professional-clinic-6502292/
    // TODO · reemplazar por foto del producto SVM, idealmente con Tyvek.
    media: { foto: '/productos/svm-papel-para-esterilizacion/foto.webp' },
    seo: {
      titulo: 'Papel para esterilización y Tyvek | Servimedical',
      descripcion: 'Rollos papel-película para vapor y Tyvek para plasma, bajo ISO 11607 y EN 868, con sello de 6 mm y abastecimiento programado desde Bogotá.',
    },
  },

  {
    marca: 'svm',
    slug: 'mobiliario-acero-inoxidable',
    linea: 'mobiliario',
    nombre: 'Mobiliario en acero inoxidable',
    tipo: 'mobiliario',
    orden: 2,
    lead: 'Mesas, mesones con poceta, carros de transporte y estanterías en acero inoxidable, fabricados a la medida del plano y del flujo de sucio a limpio a estéril.',
    franja: [
      { label: 'Material', valor: 'AISI 304 · AISI 316 en zona húmeda' },
      { label: 'Fabricación', valor: 'A la medida, contra el plano' },
      { label: 'Acabado', valor: 'Superficie continua, soldadura pulida' },
      { label: 'Referencia', valor: 'Resolución 3100 de 2019' },
    ],
    descripcion: [
      'Mesas de recepción y empaque, carros de transporte y estantería de almacenamiento estéril en acero AISI 304 y 316, fabricados a la medida del plano. Superficie continua y soldadura pulida, sin juntas que retengan residuo.',
    ],
    modelos: [
      {
        encabezados: ['Pieza', 'Zona'],
        filas: [
          ['Mesón de lavado con poceta y escurridero', 'Sucia'],
          ['Mesa de inspección y empaque', 'Limpia'],
          ['Carro de transporte abierto y cerrado, diferenciado por flujo', 'Sucia y estéril'],
          ['Carro de carga y descarga de autoclave', 'Limpia y estéril'],
          ['Estantería abierta y armario cerrado', 'Estéril'],
        ],
      },
    ],
    // TODO · calibre, acabado, plazos de fabricación y fotos de proyectos entregados.
    diferenciales: ['AISI 304 y 316', 'A la medida del plano', 'Soldadura pulida sin uniones'],
    preguntasCotizacion: [
      'Plano del área y zonificación de sucio, limpio y estéril',
      'Número de puestos de empaque simultáneos y altura de trabajo del personal',
      'Paquetes en circulación y tiempo de permanencia en estéril',
      'Distancia entre la central y las salas, y dimensiones de puertas y ascensores',
    ],
    relacionadas: [
      { producto: 'svm/papel-para-esterilizacion', porque: 'El paquete se conforma en la mesa y se guarda en la estantería. Se dimensionan juntas.' },
      { producto: 'akarmak/residuos-hospitalarios', porque: 'El residuo sale de la central en carro cerrado y diferenciado, hasta el recinto de tratamiento.' },
      { producto: 'tuttnauer/termodesinfectoras', porque: 'Cuando el volumen de lúmenes crece, el lavado manual deja de sostener el proceso.' },
    ],
    servicio: [
      'Levantamiento en sitio de las zonas de lavado, empaque y almacenamiento',
      'Propuesta de distribución y de altura de trabajo según el flujo',
      'Fabricación e instalación, con conexión a las acometidas existentes',
    ],
    seo: {
      titulo: 'Mobiliario en acero inoxidable | Servimedical',
      descripcion: 'Mesones con poceta, mesas de empaque, carros diferenciados por flujo y estantería estéril en AISI 304 y 316, fabricados contra el plano de la central.',
    },
  },

  {
    marca: 'svm',
    slug: 'repuestos',
    linea: 'repuestos',
    nombre: 'Repuestos originales',
    tipo: 'consumible',
    orden: 3,
    lead: 'Repuesto para mantenimiento preventivo, correctivo y revalidación de autoclaves, plasma y termodesinfectoras, con existencias en Bogotá.',
    franja: [
      { label: 'Origen', valor: 'Original de fábrica' },
      { label: 'Inventario', valor: 'En Bogotá, las partes de mayor rotación' },
      { label: 'Cobertura', valor: 'Equipos dentro y fuera de garantía' },
      { label: 'Garantía', valor: 'Equipos dentro y fuera de ella' },
    ],
    /* ⚠ No se publica ninguna cifra atribuida a la Resolución 2183 de 2004
       hasta leer su texto vigente: en la investigación del 8 de octubre no se
       consiguió. La norma se nombra —existe y es la de buenas prácticas de
       esterilización—, pero sin números.
       TODO · conseguir el texto vigente y reponer las cifras verificadas.
       Ver docs/investigacion/servicios.md. */
    descripcion: [
      'Empaquetaduras y fuelles de puerta, filtros de cámara, válvulas, sensores, bombas de vacío y resistencias, con existencias en Bogotá de las partes de mayor rotación. Equipos dentro y fuera de garantía.',
    ],
    modelos: [
      {
        encabezados: ['Categoría', 'Aplica a'],
        filas: [
          ['Empaques y fuelles de puerta', 'Autoclaves de vapor'],
          ['Filtros de cámara y bacteriológicos de línea', 'Vapor y plasma'],
          ['Válvulas, trampas de vapor y purgadores', 'Autoclaves de vapor'],
          ['Sensores y transductores de temperatura y presión', 'Todas las líneas'],
          ['Bombas de vacío y resistencias de generador', 'Vapor y termodesinfectoras'],
          ['Impresoras de ciclo y papel térmico', 'Todas las líneas'],
        ],
      },
    ],
    // TODO confirmar con Felipe · qué categorías hay en existencia real y para qué marcas.
    diferenciales: ['Original de fábrica', 'Inventario en Bogotá', 'Dentro y fuera de garantía'],
    preguntasCotizacion: [
      'Marca, modelo y número de serie del equipo',
      'Qué hace el equipo y en qué momento se detiene',
      'Si el equipo está parado o la falla es intermitente',
      'Si busca una reposición puntual o un plan programado',
    ],
    relacionadas: [
      { producto: 'tuttnauer/autoclaves', porque: 'La empaquetadura de puerta es la falla más frecuente y la más fácil de prevenir.' },
      { producto: 'sanqiang/termodesinfectoras', porque: 'Bombas y sensores se desgastan en un equipo que trabaja con agua todo el día.' },
      { producto: 'tuttnauer/baja-temperatura', porque: 'La electrónica del ciclo de baja temperatura no admite partes equivalentes.' },
    ],
    servicio: [
      'Identificación de la parte a partir de la placa del equipo',
      'Reposición programada contra la rutina de mantenimiento',
      'Canal directo de fábrica para lo que no está en inventario',
    ],
    seo: {
      titulo: 'Repuestos originales | Servimedical',
      descripcion: 'Empaques de puerta, filtros, válvulas, sensores y bombas para autoclaves, plasma y termodesinfectoras, con existencias en Bogotá.',
    },
  },
  {
    marca: 'easyseal',
    slug: 'selladoras',
    linea: 'otros-equipos',
    nombre: 'Selladoras automáticas',
    tipo: 'equipo',
    orden: 1,
    lead: 'Selladoras automáticas de corte, sellado e impresión para rollo papel-película, con control de temperatura al 1 % y registro de los parámetros de cada sello.',
    franja: [
      { label: 'Velocidad', valor: '10 ± 0,5 m/min' },
      { label: 'Ancho de sello', valor: '12 mm' },
      { label: 'Temperatura', valor: '60 – 220 °C · precisión ≤ 1 %' },
    ],
    descripcion: [
      'Seis modelos automáticos que cortan, sellan e imprimen los parámetros en la propia bolsa, a 10 m/min con sello de 12 mm. El control mantiene la temperatura dentro del 1 % y detiene la máquina si se sale ±4 °C del valor fijado.',
    ],
    modelos: [
      {
        nota: 'Datos publicados por el fabricante. Los modelos manuales y rotativos del catálogo no traen ficha técnica publicada y por eso no están aquí.',
        encabezados: ['Modelo', 'Control', 'Corte', 'Impresión', 'Alimentación'],
        filas: [
          ['EF122-A', 'Pantalla capacitiva 7"', '≥ 100 mm de largo', 'De agujas, 2 líneas', '110 / 220 V · 50/60 Hz'],
          ['EF058', 'Pantalla 5"', '≥ 50 mm de largo', 'No declarada', '110 / 220 V · 50/60 Hz'],
          ['EF121-A (B)', 'Pantalla capacitiva 7"', '≥ 50 mm de largo', 'De agujas', '110 / 220 V'],
          ['EF121-B', 'Pantalla capacitiva 7"', '≤ 500 mm de ancho, varios rollos', 'De agujas', '110 / 220 V · 650 W'],
          ['EF122-AB', 'Pantalla capacitiva 7"', '≤ 500 mm de ancho', 'De agujas, fuente grande', '110 / 220 V'],
          ['EF120-A (B)', 'Pantalla 7"', '≥ 80 mm de largo', 'No declarada', '110 / 220 V'],
        ],
      },
    ],
    // Las seis comparten velocidad, ancho de sello, rango de temperatura y
    // precisión: por eso están en la franja y no repetidos en cada fila.
    // TODO · confirmar con fábrica la versión 60 Hz de EF121-B, EF122-AB y
    //   EF120-A/B. Las fichas de esos tres solo declaran 50 Hz, mientras que
    //   dos de la misma familia declaran 50/60. Ver docs/red-electrica-colombia.md.
    // TODO · ficha técnica de las selladoras manuales y rotativas.
    //   Ver docs/investigacion/easyseal.md.
    instalacion: [
      { label: 'Eléctrico', valor: 'Monofásico 110 / 220 V ±10 % · 650 W en el EF121-B' },
      { label: 'Temperatura ambiente', valor: '10 – 40 °C' },
      { label: 'Espacio', valor: '1.130 × 290 × 200 mm el EF121-B; mesa de trabajo con acceso frontal' },
    ],
    // El fabricante declara «función OQ» y la norma china WS 310.2-2016. No
    // declara ISO 11607-2 para las máquinas: esa referencia es de su tarjeta
    // de prueba de sellado, que es un consumible. No se mezclan.
    normasDeclaradas: [{ normas: ['WS 310.2-2016', 'Función de calificación operacional (OQ)'] }],
    diferenciales: ['Precisión de temperatura ≤ 1 %', 'Parada automática a ±4 °C', 'Impresión de parámetros en la bolsa'],
    preguntasCotizacion: [
      'Metros de rollo que sella la central por turno',
      'Anchos de rollo que maneja y si necesita cortar varios a la vez',
      'Si la institución exige trazabilidad impresa en el paquete',
      'Quién valida el proceso de sellado y con qué protocolo',
    ],
    relacionadas: [
      { producto: 'svm/papel-para-esterilizacion', porque: 'La selladora sella lo que la central compra: el ancho de rollo y el material definen la máquina.' },
      { producto: '2i/indicadores-quimicos', porque: 'El indicador va dentro del paquete que esta máquina cierra. El consumo se mueve al mismo ritmo.' },
    ],
    servicio: [
      'Instalación y verificación del sello contra tarjeta de prueba',
      'Acompañamiento en la calificación operacional del proceso de sellado',
      'Mantenimiento preventivo de resistencia, rodillos y control de temperatura',
    ],
    // Foto: la entregó Servimedical (selladora rotativa con mesa de rodillos).
    media: { foto: '/productos/easyseal-selladoras/foto.webp' },
    seo: {
      titulo: 'Selladoras automáticas EasySeal en Colombia | Servimedical',
      descripcion: 'Selladoras automáticas de corte, sellado e impresión para empaque médico: 10 m/min, sello de 12 mm y control de temperatura al 1 %, con registro de parámetros.',
    },
  },

  {
    marca: '2i',
    slug: 'incubadoras',
    linea: 'otros-equipos',
    nombre: 'Incubadoras de indicadores biológicos',
    tipo: 'equipo',
    orden: 2,
    lead: 'Mini incubadora de seis cavidades para indicadores biológicos, con alimentación bivolt automática y lista para usar en quince minutos.',
    franja: [
      { label: 'Cavidades', valor: '6' },
      { label: 'Temperatura', valor: '55 – 60 °C' },
      { label: 'Alimentación', valor: '127 / 220 V bivolt automático' },
    ],
    descripcion: [
      'Mini incubadora de seis cavidades para indicadores biológicos, de 55 a 60 °C y lista en quince minutos. Alimentación bivolt automática de 127/220 V, sin selector ni transformador.',
    ],
    instalacion: [
      { label: 'Eléctrico', valor: 'Bivolt automático 127 / 220 V, sin selector' },
      { label: 'Puesta a punto', valor: '15 minutos de calentamiento antes del primer uso' },
      { label: 'Construcción', valor: 'Cámara en aluminio, carcasa en ABS' },
      { label: 'Almacenamiento', valor: '15 – 30 °C, en seco y al abrigo de la luz' },
    ],
    // TODO · confirmar con 2i la operación a 60 Hz. El manual declara 50–58 Hz
    //   y Colombia es 60. En la práctica un calentador resistivo funciona
    //   igual, pero no se publica una frecuencia que el fabricante no declara.
    //   Ver docs/investigacion/2i-incubadoras.md.
    // TODO · fichas de las lectoras de 4 y de 12 pozos. No se encontró ninguna,
    //   ni en 2i ni en su distribuidor oficial. Sin ficha no hay tabla.
    diferenciales: ['Seis indicadores a la vez', 'Bivolt sin selector', 'Lista en 15 minutos'],
    preguntasCotizacion: [
      'Cuántos indicadores biológicos incuba la central por día',
      'Qué referencia de indicador usa y qué tiempo de lectura exige',
      'Si necesita incubar en más de un punto de la institución',
      'Si el protocolo exige incubar también el control positivo de cada lote',
    ],
    relacionadas: [
      { producto: '2i/indicadores-biologicos', porque: 'El equipo no se escoge solo: se escoge contra la referencia de indicador que usa la central y su tiempo de lectura.' },
    ],
    servicio: [
      'Verificación de temperatura contra patrón trazable',
      'Entrenamiento en lectura e interpretación del resultado',
    ],
    // Foto: Mini Incubadora. Fuente: https://www.2i.ind.br/produtos
    media: { foto: '/productos/2i-incubadoras/foto.webp' },
    seo: {
      titulo: 'Incubadora de indicadores biológicos 2i | Servimedical',
      descripcion: 'Mini incubadora 2i de seis cavidades para indicadores biológicos, de 55 a 60 °C y con alimentación bivolt automática de 127 / 220 V.',
    },
  },
  {
    marca: 'sanqiang',
    slug: 'reprocesadoras-endoscopios',
    linea: 'reprocesadoras-endoscopios',
    nombre: 'Reprocesadoras de endoscopios',
    tipo: 'equipo',
    orden: 4,
    lead: 'Lavadoras-desinfectadoras automáticas para endoscopios flexibles, dentro del portafolio de control de infecciones de Sanqiang.',
    franja: [
      { label: 'Proceso', valor: 'Lavado y desinfección de alto nivel' },
      { label: 'Norma del método', valor: 'ISO 15883-4' },
      { label: 'Química', valor: 'Desinfectante de alto nivel por inmersión' },
    ],
    descripcion: [
      'Lavadoras-desinfectadoras automáticas para endoscopios flexibles, dentro del mismo portafolio con el que Sanqiang cubre lavado, vapor y baja temperatura: un solo canal de repuesto y un solo interlocutor técnico.',
    ],
    // ⚠ El fabricante no publica ficha técnica de esta familia: la página de
    //   categoría trae el nombre y una línea de descripción, nada más. Por eso
    //   aquí no hay tabla de modelos, ni requisitos de instalación, ni normas
    //   declaradas: lo que no está sostenido no se pinta.
    // TODO · ficha técnica en PDF de la lavadora-desinfectadora de endoscopios.
    //   Pedir por separado la de la serie SQ-CH de ácido peracético, que es
    //   OTRA categoría —esterilizador, no lavadora— y no se puede presentar
    //   como lo mismo. Ver docs/investigacion/sanqiang-endoscopios.md.
    // TODO · endoscopios por ciclo, tiempo de ciclo y desinfectante declarado.
    // TODO · declaración de conformidad con ISO 15883-1 y -4.
    // TODO · alimentación eléctrica y versión 60 Hz.
    // TODO · calidad de agua exigida para el enjuague final.
    // TODO · registro sanitario INVIMA.
    diferenciales: ['Mismo canal que el resto de la central', 'Servicio técnico propio', 'Para lo que no resiste el autoclave'],
    preguntasCotizacion: [
      'Procedimientos endoscópicos por día y por sala',
      'Cuántos endoscopios tiene la institución y de qué tipo',
      'Desinfectante que ya usa el servicio y protocolo vigente',
      'Si hay agua tratada disponible para el enjuague final',
      'Espacio y ventilación del recinto de reprocesamiento',
    ],
    relacionadas: [
      { producto: 'sanqiang/termodesinfectoras', porque: 'El instrumental rígido va a termodesinfección; el flexible, aquí. La central necesita las dos rutas.' },
      { producto: '2i/indicadores-biologicos', porque: 'El reprocesamiento también se verifica, y el control del proceso se documenta igual que una carga.' },
    ],
    servicio: [
      'Instalación y verificación de la conexión de canales',
      'Entrenamiento al personal de endoscopia en la rutina y en la prueba de fugas',
      'Mantenimiento preventivo de bombas, válvulas y sistema de dosificación',
    ],
    // Foto: Endoscope Washer-Disinfector. Fuente: https://www.sanqiangmedical.com/Endoscope-Reprocessor.html
    media: { foto: '/productos/sanqiang-reprocesadoras-endoscopios/foto.webp' },
    seo: {
      titulo: 'Reprocesadoras de endoscopios Sanqiang en Colombia | Servimedical',
      descripcion: 'Lavadoras-desinfectadoras automáticas de endoscopios flexibles Sanqiang, con servicio técnico propio y repuesto en el mismo canal de la central.',
    },
  },
];

/* ------------------------------------------------------------- consultas */

/* Un producto sin publicar no existe para el sitio: ni ruta, ni menú, ni
   tarjeta en la línea, ni destino de venta cruzada. Sigue en los datos, con
   su copy listo, para que publicarlo sea cambiar una línea. */
export const publicados = productos.filter((p) => p.publicado !== false);

export const idProducto = (p: { marca: string; slug: string }) => `${p.marca}/${p.slug}`;
export const urlProducto = (p: { marca: string; slug: string }) => `/marcas/${p.marca}/${p.slug}`;

export const productoPorId = (id: string) => publicados.find((p) => idProducto(p) === id);

/** Los productos de una marca, en su orden. */
export const productosDeMarca = (slugMarca: string) =>
  publicados.filter((p) => p.marca === slugMarca).sort((a, b) => a.orden - b.orden);

/** Los productos de una línea, en el orden de las marcas del portafolio. */
export const productosDeLinea = (slugLinea: string) =>
  publicados
    .filter((p) => p.linea === slugLinea)
    .sort((a, b) => ORDEN_MARCA.indexOf(a.marca) - ORDEN_MARCA.indexOf(b.marca));

/** Las líneas que una marca cubre, en el orden del ciclo. */
export const lineasDeMarca = (slugMarca: string) =>
  lineas
    .filter((l) => publicados.some((p) => p.marca === slugMarca && p.linea === l.slug))
    .sort((a, b) => a.orden - b.orden);

/** Una línea con un solo producto no merece página propia: redirige a él. */
export const lineaTienePagina = (slugLinea: string) => productosDeLinea(slugLinea).length > 1;
