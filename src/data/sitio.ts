/** Datos del sitio en un solo lugar. Lo que cambia (número, redes, textos de contacto) se cambia acá. */
export const sitio = {
  nombre: "Alldz Systems",
  url: "https://alldz-systems.site",
  descripcion: "Software a medida para negocios en Paraguay: sistemas de gestión, cobros, facturación electrónica SIFEN, webs y automatizaciones. Hecho desde cero, por partes y viendo cada parte funcionar.",
  whatsapp: { numero: "595995616312", visible: "+595 995 616 312" },
  instagram: { usuario: "alldzsystems", url: "https://www.instagram.com/alldzsystems/" },
  ubicacion: "Hernandarias, Alto Paraná · Paraguay",
  fundador: "Allam Díaz",
};

export function enlaceWhatsApp(texto = "Hola, quiero contarte qué necesita mi negocio."): string {
  return `https://wa.me/${sitio.whatsapp.numero}?text=${encodeURIComponent(texto)}`;
}

export const navegacion = [
  { href: "/servicios", texto: "Servicios" },
  { href: "/como-trabajamos", texto: "Cómo trabajamos" },
  { href: "/clientes", texto: "Clientes" },
  { href: "/productos", texto: "Productos" },
  { href: "/contacto", texto: "Contacto" },
];

/**
 * Clientes que ya pasaron por Alldz, con permiso del fundador para usar el logo (2026-12-10).
 * Se cuenta qué se hizo con cada uno. Sin testimonios ni grabaciones: no existen y no se inventan.
 */
export const clientes = [
  { id: "topanga", nombre: "Topanga Bistró", rubro: "Gastronomía", tipo: "Sistema de gestión", logo: "/clientes/topanga.webp", texto: "Abrieron con un sistema propio desde el primer día: punto de venta, stock, clientes y reportes, sin depender de planillas para vender y controlar.", modulos: ["Ventas", "Stock", "Clientes", "Reportes"] },
  { id: "esplendido", nombre: "Espléndido", rubro: "Camas y muebles de dormitorio", tipo: "Sistema de gestión", logo: "/clientes/esplendido.webp", texto: "Ventas, inventario y clientes en un solo lugar, adaptado a cómo opera la tienda, con la información ordenada para decidir.", modulos: ["Ventas", "Stock", "Clientes"] },
  { id: "sastreria-medina", nombre: "Sastrería Medina", rubro: "Alquiler de ropa formal", tipo: "Sistema a medida", logo: "/clientes/sastreria-medina.webp", texto: "Un rubro muy específico: alquiler y reserva de indumentaria. El sistema maneja reservas, disponibilidad, devoluciones y el estado de cada prenda.", modulos: ["Stock", "Reservas", "Alquileres", "Devoluciones"] },
  { id: "halu", nombre: "Halu", rubro: "Perfumería artesanal", tipo: "Web con catálogo", logo: "/clientes/halu.webp", texto: "Catálogo visual con fichas de producto y cierre de la venta por WhatsApp, con una identidad a la altura de una marca artesanal.", modulos: ["Web", "Catálogo", "WhatsApp"] },
  { id: "estilo-tech", nombre: "Estilo Tech", rubro: "Tecnología y electrónica", tipo: "Web con catálogo", logo: "/clientes/estilo-tech.webp", texto: "Catálogo de electrónicos ordenado por categorías, con fichas de producto y contacto directo por WhatsApp para consultas y ventas.", modulos: ["Web", "Catálogo", "WhatsApp"] },
  { id: "the-english-house", nombre: "The English House", rubro: "Educación", tipo: "Sistema para instituto", logo: "/clientes/the-english-house.webp", texto: "Alumnos por período, cursos, períodos académicos y seguimiento de cuotas, todo en un solo sistema para el instituto.", modulos: ["Alumnos", "Cursos", "Períodos", "Cuotas"] },
  { id: "english-now", nombre: "English Now", rubro: "Educación", tipo: "Sistema para instituto", logo: "/clientes/english-now.webp", texto: "Alumnos, períodos y cuotas en una sola grilla; caja con IVA y cierres de mes; certificados y boletines en PDF; reportes para exportar y permisos por rol.", modulos: ["Alumnos", "Cuotas", "Caja", "Certificados", "Reportes"] },
];

export const servicios = [
  {
    id: "sistemas",
    nombre: "Sistemas de gestión a medida",
    corta: "Ventas, stock, caja, clientes y reportes, armados para cómo trabaja tu negocio y no al revés.",
    larga: "Un sistema propio para la operación de tu negocio: punto de venta, control de stock en cada movimiento, caja, clientes con historial y reportes para decidir con datos. Se construye por partes, empezando por lo que más te duele.",
    incluye: ["Punto de venta y caja", "Stock con alertas de reposición", "Clientes e historial de compras", "Reportes de ventas, gastos y márgenes", "Usuarios, roles y auditoría"],
  },
  {
    id: "cobros",
    nombre: "Cobros y cuotas",
    corta: "Quién debe, cuánto y desde cuándo, con los vencimientos a la vista y el estado de cuenta listo para mandar por WhatsApp.",
    larga: "Para negocios que cobran todos los meses: mensualidades, planes, alquileres, cuotas. El sistema lleva la cuenta, marca los vencimientos y deja el estado de cuenta a un mensaje de distancia. Es lo que hace Kuota, nuestro producto propio, y se adapta a tu caso.",
    incluye: ["Mensualidades y planes", "Vencimientos y atrasos a la vista", "Estado de cuenta para mandar por WhatsApp", "Pagos parciales y varios meses", "Archivo para el contador"],
  },
  {
    id: "sifen",
    nombre: "Facturación electrónica SIFEN",
    corta: "Factura, nota de crédito y KuDE desde tu propio sistema, con nuestro motor SIFEN que ya emite en producción.",
    larga: "Emisión de documentos electrónicos directamente desde el sistema con el que ya trabajás, sin cargar dos veces. Factura, nota de crédito, nota de débito y remisión, con el KuDE listo para enviar. Usamos el motor SIFEN de Kuota, que emite documentos reales en producción desde 2026.",
    incluye: ["Integración con SIFEN", "Factura, notas y remisión", "KuDE con tu logo", "KuDE listo para mandar por WhatsApp o correo", "Consulta de estado de cada documento"],
  },
  {
    id: "web",
    nombre: "Webs y catálogos",
    corta: "Una web que vende: catálogo claro, contacto directo por WhatsApp y una identidad que no parece plantilla.",
    larga: "Sitios para mostrar lo que hacés y cerrar la venta por WhatsApp: catálogo de productos, fichas, horarios y contacto. Rápidos, cuidados y pensados para el celular, que es donde te van a ver.",
    incluye: ["Catálogo con fichas de producto", "Derivación a WhatsApp", "Diseño propio, sin plantillas", "Carga rápida en el celular", "Dominio y publicación incluidos"],
  },
  {
    id: "automatizaciones",
    nombre: "Automatizaciones e integraciones",
    corta: "Lo que hoy se copia a mano entre planillas, sistemas y WhatsApp, pasa a hacerse solo.",
    larga: "Conectamos lo que ya usás: tu sistema, la facturación, WhatsApp, planillas, pasarelas de pago. Avisos, reportes y tareas repetitivas que dejan de depender de que alguien se acuerde.",
    incluye: ["Avisos y recordatorios automáticos", "Integración entre sistemas", "Reportes que llegan solos", "Pasarelas de pago", "Importación de datos"],
  },
  {
    id: "ia",
    nombre: "IA aplicada al negocio",
    corta: "Asistentes que responden, clasifican y resumen con tus datos, donde realmente ahorran tiempo.",
    larga: "Inteligencia artificial para tareas concretas: responder consultas frecuentes, clasificar pedidos, leer documentos, resumir lo que pasó en el día. Se aplica donde hay un ahorro medible, no por moda.",
    incluye: ["Asistentes que responden consultas frecuentes", "Clasificación y lectura de documentos", "Resúmenes y reportes en lenguaje claro", "Integrado a tu sistema"],
  },
];

export const proceso = [
  {
    numero: "01",
    titulo: "Hablamos",
    corta: "Veinte minutos para entender cómo vendés, cómo cobrás y dónde se te pierde la plata.",
    larga: "Sin formularios ni reuniones largas. Me contás cómo trabaja tu negocio hoy, qué te molesta y qué querés que cambie. De esa charla salen las prioridades.",
  },
  {
    numero: "02",
    titulo: "Lo pongo por escrito",
    corta: "Un documento de una página con lo que entendí y lo que propongo. Lo corregimos juntos antes de programar.",
    larga: "Qué se va a construir, en qué orden y qué queda afuera. Si algo está mal, se corrige ahí, cuando todavía no cuesta nada.",
  },
  {
    numero: "03",
    titulo: "Primera pantalla real",
    corta: "Lo primero que ves es una pantalla funcionando con tus productos y tus precios, no un PDF.",
    larga: "Arranco por la parte que más te duele y te la muestro por videollamada. La usás, la criticás y la ajustamos.",
  },
  {
    numero: "04",
    titulo: "Seguimos por partes",
    corta: "Cada parte se entrega, se usa y recién después viene la siguiente. Vos ves cada pieza funcionar.",
    larga: "El sistema crece con el negocio. Cuando termina, queda con soporte, respaldo y la documentación para que nadie dependa de nadie.",
  },
];

export const productos = [
  {
    id: "kuota",
    nombre: "Kuota",
    titulo: "Cobro de cuotas y facturación SIFEN",
    corta: "Para negocios que cobran todos los meses: mensualidades, vencimientos a la vista, estado de cuenta para mandar por WhatsApp y factura electrónica.",
    url: "https://kuota.com.py",
    externo: true,
    puntos: ["Mensualidades y cobro de varios meses", "Pago parcial y estado de cuenta para mandar por WhatsApp", "Factura, nota de crédito, remisión y KuDE con logo", "Archivo para el contador, varias sucursales y RUC"],
  },
  {
    id: "erp",
    nombre: "ERP Alldz",
    titulo: "Ventas, compras, stock y caja en un solo sistema",
    corta: "La base modular con la que arrancamos los sistemas de gestión: punto de venta, inventario, compras, caja, reportes y auditoría.",
    url: "/productos/erp",
    externo: false,
    puntos: ["Punto de venta rápido, con varios métodos de pago", "Stock actualizado en cada movimiento, con alertas", "Compras, proveedores y caja", "Reportes, auditoría, usuarios y roles", "Integración SIFEN en homologación"],
  },
];
