/**
 * Contenido único para /fletes-vitacura
 * SEO + secciones alineadas al landing; la calculadora es PortesCalculator (no el form HTML).
 */
export default {
  meta: {
    title: 'Fletes Vitacura · Precio al instante en 2 min | FletesPro',
    description:
      'Calcula el precio de flete en Vitacura al instante: elige ruta, carga y ayudantes, con carga y descarga incluidas. Reserva por WhatsApp. Sin sorpresas.'
  },
  hero: {
    title: 'Fletes en Vitacura',
    intro:
      'Precios transparentes para tu traslado en la comuna. Indica la ruta, la carga y los ayudantes, y mira el valor al instante. Retiro, transporte y entrega con carga y descarga incluidas.',
    ticks: [
      'Cotiza en 2 minutos por calculadora o por WhatsApp. El presupuesto es gratis.',
      'Desde un solo bulto hasta cargas grandes en camión 3/4.',
      'También vamos a Las Condes, Providencia, Lo Barnechea y toda la RM.'
    ],
    proof: 'Más de 10 años moviendo muebles y cargas en Santiago. Más de 4.000 mudanzas completadas.',
    waHref:
      'https://wa.me/56983420052?text=Hola%2C%20quiero%20cotizar%20un%20flete%20en%20Vitacura.'
  },
  precios: {
    h2: 'Precio de flete en Vitacura: de qué depende y cómo se calcula',
    intro:
      'El precio de flete en Vitacura cambia con cada ruta. Depende de la distancia, el volumen de tu carga, los ayudantes, el acceso al edificio y el día que eliges. Por eso la calculadora suma esos datos y te muestra el valor al instante.',
    p1: 'Una carga chica en una ruta corta cuesta menos que una carga grande con escaleras y ayudantes. Escribe tu origen y tu destino y mira el valor del flete en Vitacura para tu caso.',
    formula: 'Precio del flete = precio base + (kilómetros × tarifa por km) + (ayudantes × tarifa por ayudante)',
    formulaNote: 'Cotizas un precio fijo para tu ruta y tu carga, sin cobro por hora. Ves el valor final antes de reservar.',
    factores: [
      { dato: 'Distancia', como: 'Cada kilómetro de la ruta suma al valor del flete. La calculadora mide los km por ti.' },
      { dato: 'Volumen', como: 'Mide tu carga en m³. Una carga grande pide un camión 3/4.' },
      { dato: 'Ayudantes', como: 'Suma uno o más para muebles pesados, escaleras o desarme y armado.' },
      { dato: 'Acceso', como: 'Escaleras, ascensor, condominio o portería cambian el tiempo del servicio.' },
      { dato: 'Fecha y hora', como: 'Elige Inmediato o Programado. La disponibilidad del día afecta el valor.' }
    ],
    h3Baratos: 'Fletes baratos y fletes económicos Vitacura: cómo bajar el costo',
    pBaratos:
      'Reduce el valor de tu flete con tres decisiones: agrupa todo en un solo viaje, elige un vehículo chico si tu carga es poca y carga tú mismo lo liviano para usar menos ayudantes.',
    h3Valores: 'Tarifa base y ayudantes',
    p2: 'El precio base parte desde $28.000 para trayectos de menos de 1 km con hasta 2 m³. Cada ayudante suma $15.000. Para cargas grandes cotizamos un camión 3/4 por WhatsApp.'
  },
  pasos: {
    h2: 'Cotiza y reserva tu flete en 3 pasos',
    lead: 'Escribe tu dirección y recibe el precio sin llamar a nadie.',
    items: [
      { h3: 'Indica tu ruta', text: 'Escribe el origen y el destino. Calculamos la distancia y los kilómetros de tu flete.' },
      { h3: 'Elige carga y ayudantes', text: 'Marca los m³ y los ayudantes que necesitas. El precio se actualiza al instante.' },
      { h3: 'Reserva por WhatsApp', text: 'Envía tu cotización y coordina con nosotros el día, la hora y el acceso.' }
    ]
  },
  queMovemos: {
    h2: 'Qué transportamos en Vitacura',
    intro:
      'Hacemos traslado de muebles, acarreo de electrodomésticos y despacho de compras, de puerta a puerta. Retiramos tu carga en la dirección que indiques y la entregamos en el destino.',
    p2: 'Atendemos a particulares y empresas: desde un sofá que compraste en Marketplace hasta el transporte de cajas y muebles de oficina.',
    tags: [
      'Refrigerador',
      'Lavadora',
      'Sofá',
      'Cama',
      'Escritorio',
      'Electrodomésticos',
      'Cajas',
      'Muebles',
      'Muebles de oficina',
      'Compras de Marketplace',
      'Compras de Mercado Libre',
      'Compras de Sodimac y Easy',
      'Escombros'
    ],
    nota: '¿No ves tu carga en la lista? Escríbenos por WhatsApp con una foto y te respondemos con el precio.'
  },
  vehiculos: {
    h2: 'Elige el vehículo adecuado para tu carga',
    lead: 'Elige camioneta o camión según tu carga. Mide tu carga en metros cúbicos y escoge el vehículo que la lleva completa en un solo viaje.',
    camioneta: {
      h3: 'Flete en camioneta',
      p: 'Usa una camioneta chica cuando muevas de 1 a 3 objetos. Es ideal para fletes económicos cuando la carga es poca.',
      bullets: [
        'Entra en calles angostas y accesos de condominios',
        'Responde con servicio ágil en la zona oriente',
        'Sirve para compras, electrodomésticos y cajas'
      ]
    },
    camion: {
      h3: 'Flete en camión 3/4',
      p: 'Contrata un camión 3/4 cuando tu carga supere el espacio de una camioneta. Trabajamos con camionetas y camiones 3/4 propios, con equipo de carga y descarga.',
      bullets: [
        'Lleva muebles grandes y varias habitaciones en un viaje',
        'Se cotiza por volumen y distancia, en la calculadora o por WhatsApp',
        'Suma ayudantes para cargar y descargar más rápido'
      ]
    },
    nota: '¿Buscas un furgón? Dinos tu volumen y te asignamos el vehículo que lo transporte.'
  },
  fleteOMudanza: {
    h2: 'Diferencia entre un flete y una mudanza',
    intro: 'Elige bien el servicio y ahorras dinero. Un flete mueve pocas cosas. Una mudanza mueve todo tu hogar.',
    items: [
      {
        dt: 'Flete',
        dd: 'Traslada pocos objetos de un punto a otro: un sofá, un refrigerador, unas cajas. Pagas el transporte y, si quieres, un ayudante.'
      },
      {
        dt: 'Mini mudanza o mudanza pequeña',
        dd: 'Traslada un estudio o un departamento de un ambiente. Combina el vehículo con uno o dos ayudantes.'
      },
      {
        dt: 'Mudanza completa',
        dd: 'Traslada tu casa o departamento entero, con embalaje, protección de muebles y desarme y armado.'
      }
    ]
  },
  condominios: {
    h2: 'Fletes en condominios y edificios de Vitacura',
    intro:
      'Vitacura tiene condominios con portería, edificios con ascensor y casas con escaleras. Preparamos tu flete para cada caso.',
    p1: 'Pide a la administración del edificio el horario de acceso y la reserva del ascensor, y envíanos los datos al cotizar. Nosotros coordinamos la llegada con la portería.',
    p2: 'Protegemos tus muebles durante el traslado y cuidamos pasillos, ascensores y escaleras.',
    items: [
      { dt: 'Departamento sin ascensor', dd: 'Suma uno o dos ayudantes para subir muebles por las escaleras.' },
      { dt: 'Desarme y armado de muebles', dd: 'Avísanos al cotizar si tus camas o escritorios necesitan desarme y armado.' },
      { dt: 'Carga de alto valor', dd: 'Consulta por seguro de carga antes de confirmar, si trasladas objetos frágiles o de gran valor.' },
      { dt: 'Embalaje y cajas', dd: 'Pide el embalaje junto con el flete y recibe tus pertenencias listas para mover.' },
      { dt: 'Boleta o factura', dd: 'Solicita boleta o factura cuando coordines el servicio.' }
    ]
  },
  sectores: {
    h2: 'Sectores de Vitacura donde hacemos fletes',
    lead: 'Hacemos retiro y entrega en la comuna, desde Av. Vitacura hasta las laderas de Lo Curro.',
    chips: [
      'Av. Vitacura',
      'Av. Kennedy',
      'Nueva Costanera',
      'Alonso de Córdova',
      'Lo Curro',
      'Santa María de Manquehue',
      'Jardín del Este',
      'Parque Bicentenario',
      'Clínica Alemana',
      'Zona oriente de Santiago'
    ],
    p: 'Indica la calle y el número en la calculadora. Calculamos la distancia exacta de tu flete.'
  },
  urgente: {
    h2: '¿Necesitas un flete hoy? Reserva ahora',
    items: [
      {
        h3: 'Flete hoy y flete urgente',
        text: 'Elige «Inmediato» en la calculadora y confirma la disponibilidad por WhatsApp. Si lo necesitas el mismo día, escríbelo en tu mensaje.'
      },
      {
        h3: 'Fletes 24 horas para cotizar',
        text: 'Cotiza las 24 horas del día en esta página. Nuestro equipo responde en su horario de atención y coordina contigo la hora de retiro.'
      },
      {
        h3: 'Domingo y fin de semana',
        text: 'Pregunta por la disponibilidad del domingo y del fin de semana. Reserva con anticipación en «Programado».'
      }
    ],
    h3Cerca: 'Fletes cerca de mí',
    pCerca:
      'Si buscas «fletes cerca de mi ubicación», escribe tu dirección de retiro en la calculadora. Calculamos la distancia hasta tu destino y te mostramos el precio de inmediato.'
  },
  rutas: {
    h2: 'Vamos a otras comunas, no solo a Vitacura',
    intro: 'Conectamos Vitacura con toda la Región Metropolitana (RM). Retiramos en tu dirección y entregamos en la comuna que elijas.',
    items: [
      {
        label: 'Fletes Vitacura Las Condes',
        text: 'Fletes desde Vitacura a Las Condes por Av. Kennedy y Américo Vespucio.',
        to: '/fletes-las-condes'
      },
      {
        label: 'Fletes Vitacura Providencia',
        text: 'Rutas entre Vitacura y Providencia, con retiro y entrega en edificios y oficinas.',
        to: '/fletes-providencia'
      },
      {
        label: 'Fletes Vitacura Lo Barnechea',
        text: 'Rutas hacia Lo Barnechea y La Dehesa, para casas y condominios.',
        to: '/fletes-lo-barnechea'
      },
      {
        label: 'Fletes La Reina',
        text: 'Cubrimos la zona oriente completa con fletes La Reina.',
        to: '/fletes-en-la-reina'
      },
      {
        label: 'Fletes Ñuñoa',
        text: 'Conectamos Vitacura con Ñuñoa y barrios aledaños.',
        to: '/fletes-en-nunoa'
      },
      {
        label: 'Fletes Huechuraba',
        text: 'Hacia el norte de Santiago: Huechuraba y alrededores.',
        to: '/fletes-huechuraba'
      },
      {
        label: 'Fletes Chicureo',
        text: 'Rutas Vitacura–Chicureo para casas y condominios.',
        to: '/fletes-en-chicureo'
      },
      {
        label: 'Fletes Santiago',
        text: 'Cruzamos al centro y a los barrios de la capital.',
        to: '/fletes-santiago'
      },
      {
        label: 'Fletes Paine',
        text: 'También llegamos hasta Paine y el sur de la RM.',
        to: '/fletes-paine'
      },
      {
        label: 'Fletes a regiones',
        text: 'Rutas desde Santiago a Viña del Mar, Rancagua, Curicó y Talca.',
        to: '/fletes-a-regiones'
      }
    ],
    pExtra: 'También vamos a Colina, Lampa, Padre Hurtado y Talagante.'
  },
  ventajas: [
    'Cubrimos Vitacura y toda la RM.',
    'Cotizamos al instante, por calculadora o por WhatsApp.',
    'Enviamos el vehículo adecuado para tu carga.',
    'Retiramos y entregamos en la comuna con equipo de carga y descarga.',
    'Te damos presupuesto gratis y sin sorpresas.'
  ],
  h2Ventajas: '¿Por qué elegir FletesPro para tus fletes en Vitacura?',
  cierre: 'Llevamos más de 10 años moviendo muebles y cargas en Santiago. Completamos más de 4.000 mudanzas. Contáctanos para fletes en Vitacura: presupuesto gratis por WhatsApp +56 9 8342 0052.',
  ctaFinal: {
    h2: 'Cotiza tu flete en Vitacura ahora',
    p: 'Recibe tu presupuesto gratis en 2 minutos y reserva el día que prefieras.'
  },
  faqs: [
    {
      question: '¿Cuánto cuesta un flete en Vitacura?',
      answer:
        'Depende de la distancia, el volumen de tu carga, los ayudantes y el acceso al edificio. Usa la calculadora de esta página y mira el precio de tu flete antes de reservar. El servicio incluye la carga y descarga.'
    },
    {
      question: '¿Cómo se calcula el valor del flete y cuánto cuesta un kilómetro?',
      answer:
        'La calculadora aplica esta fórmula: precio base + kilómetros de la ruta + ayudantes. El precio base parte desde $28.000 para trayectos de menos de 1 km con hasta 2 m³. Cada ayudante suma $15.000. Los kilómetros se suman según tu ruta, así que tú solo indicas el origen y el destino. Para cargas grandes cotizamos un camión 3/4 por WhatsApp.'
    },
    {
      question: '¿Trabajan en condominios y edificios de Vitacura?',
      answer:
        'Sí. Retiramos y entregamos en condominios, edificios con ascensor y casas con escaleras. Pide a la administración del edificio el horario de acceso y la reserva del ascensor, y envíanos esos datos al cotizar. Nosotros coordinamos la llegada con la portería.'
    },
    {
      question: '¿Puedo pedir un flete hoy o un flete urgente?',
      answer:
        'Sí. Elige «Inmediato» en la calculadora y escríbenos por WhatsApp para confirmar la disponibilidad de hoy. Si necesitas el servicio el mismo día, indícalo en el mensaje y te respondemos con la hora de llegada.'
    },
    {
      question: '¿Cuál es la diferencia entre un flete y una mudanza?',
      answer:
        'El flete traslada pocos objetos de un punto a otro, como un sofá, un refrigerador o unas cajas. La mudanza traslada tu hogar completo, con embalaje, protección de muebles y desarme y armado. Si tu carga queda en el medio, contrata una mini mudanza.'
    },
    {
      question: '¿Cuántos ayudantes necesito?',
      answer:
        'Con 1 a 3 objetos, el chofer alcanza para la carga y descarga. Suma un ayudante cuando muevas muebles pesados, subas escaleras o trabajes sin ascensor. Cada ayudante se suma al total y lo ves en la calculadora.'
    },
    {
      question: '¿Qué incluye el precio del flete?',
      answer:
        'Incluye el vehículo, el chofer y la carga y descarga. Los kilómetros de la ruta y los ayudantes se suman al total. Ves el valor completo en la calculadora antes de reservar.'
    },
    {
      question: '¿Emiten boleta o factura?',
      answer:
        'Sí. Pide boleta o factura cuando coordines tu flete por WhatsApp e indícanos los datos de tu empresa si necesitas factura.'
    },
    {
      question: '¿Qué puedo transportar en un flete?',
      answer:
        'Transportamos muebles, electrodomésticos, cajas, compras de Marketplace y tiendas, y cargas de oficina. Para escombros y materiales de obra, consulta por nuestro servicio de fletes de construcción.'
    },
    {
      question: '¿Atienden domingo y fin de semana?',
      answer:
        'Atendemos según disponibilidad. Elige la fecha en «Programado» o escríbenos por WhatsApp para reservar tu domingo o tu fin de semana con anticipación.'
    },
    {
      question: '¿Hacen fletes desde Vitacura a otras comunas y a regiones?',
      answer:
        'Sí. Vamos a Las Condes, Providencia, Lo Barnechea y a toda la Región Metropolitana. También cubrimos rutas desde Santiago a Viña del Mar, Rancagua, Curicó y Talca. Cotiza tu ruta en la calculadora o por WhatsApp.'
    },
    {
      question: '¿Puedo guardar mis muebles en una bodega?',
      answer:
        'Sí. Retiramos tus muebles en Vitacura y los guardamos en una bodega segura mientras te instalas. Mira el servicio de bodegaje en Vitacura y cotiza el retiro junto con el almacenamiento.'
    }
  ]
}
