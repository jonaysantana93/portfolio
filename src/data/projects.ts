// Edita este archivo para cambiar los proyectos de la web.
// Los proyectos con status 'TODO' no se muestran hasta que los completes.

export type Project = {
  name: string;
  kind: 'personal' | 'colaboracion';  // personal = proyecto propio; colaboracion = trabajo con una empresa
  company?: string;        // solo en colaboraciones
  status: string;          // p. ej. "Publicada", "En desarrollo", "Backend", "TODO" (oculto)
  summary: string;         // una o dos frases
  role?: string;           // tu papel en el proyecto
  stack: string[];
  image?: string;          // ruta en /public, p. ej. "/capturas/travelcheck.png"
  links?: { label: string; url: string }[];
  highlights?: string[];
  // Versión en inglés de los textos (si falta, se usa la española)
  en?: { status?: string; summary?: string; role?: string; highlights?: string[] };
};

export const projects: Project[] = [
  {
    name: 'TravelCheck',
    kind: 'personal',
    status: 'Publicada',
    summary: 'App Android publicada en Google Play, que ahora está en fase de producción.',
    role: 'Desarrollo completo en solitario y publicación en Google Play, incluida la ficha de la tienda.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Clean Architecture', 'MVI / MVVM', 'Koin', 'Ktor', 'Navigation 3', 'Firebase'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.jonay.travelcheck' },
    ],
    en: {
      status: 'Published',
      summary: 'Android app published on Google Play, now in production.',
      role: 'Solo development of the whole app and publishing on Google Play, including the store listing.',
    },
  },
  {
    name: 'ChefBook (Android)',
    kind: 'personal',
    status: 'En desarrollo',
    summary: 'App Android para guardar y organizar recetas por categorías, con lectura de recetas desde texto, PDF o foto mediante IA en el propio dispositivo.',
    role: 'Diseño de la arquitectura y desarrollo de la app de principio a fin.',
    stack: ['Kotlin', 'Jetpack Compose', 'Clean Architecture', 'MVI / MVVM', 'Koin', 'Ktor', 'Navigation 3', 'Firebase Auth', 'Coil'],
    highlights: [
      'Arquitectura multimódulo (:app, :ui, :domain, :data) con patrón MVI',
      'Flavors dev / prod y navegación con Navigation 3',
      'Asistente de IA en el dispositivo: ML Kit para leer PDF o foto y MediaPipe para convertirlo en receta',
      'Tests unitarios con JUnit, MockK y Turbine, y tests de UI con Compose',
    ],
    en: {
      status: 'In development',
      summary: 'Android app to save and organize recipes by category, with on-device AI that reads recipes from text, PDF or a photo.',
      role: 'Architecture design and end-to-end development of the app.',
      highlights: [
        'Multi-module architecture (:app, :ui, :domain, :data) with the MVI pattern',
        'dev / prod flavors and Navigation 3',
        'On-device AI assistant: ML Kit reads a PDF or photo and MediaPipe turns it into a recipe',
        'Unit tests with JUnit, MockK and Turbine, and Compose UI tests',
      ],
    },
  },
  {
    name: 'ChefBook-API',
    kind: 'personal',
    status: 'Backend',
    summary: 'API REST que da soporte a ChefBook: recetas, categorías e imágenes, con autenticación de Firebase.',
    role: 'Diseño y desarrollo del backend.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Firebase', 'Swagger'],
    highlights: [
      'Autenticación con tokens de Firebase y límite de peticiones',
      'Subida de imágenes mediante URLs prefirmadas a almacenamiento S3',
      'Documentación de la API generada con Swagger',
    ],
    en: {
      status: 'Backend',
      summary: 'REST API powering ChefBook: recipes, categories and images, with Firebase authentication.',
      role: 'Backend design and development.',
      highlights: [
        'Firebase token authentication and rate limiting',
        'Image uploads through presigned URLs to S3 storage',
        'API documentation generated with Swagger',
      ],
    },
  },
  {
    name: 'Shopping List',
    kind: 'personal',
    status: 'En desarrollo',
    summary: 'App Android para gestionar la lista de la compra compartida del hogar.',
    role: 'Diseño de la arquitectura y desarrollo de la app de principio a fin.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Clean Architecture', 'Koin', 'Ktor', 'Firebase Auth', 'CameraX', 'Coil'],
    highlights: [
      'Arquitectura multimódulo: :app, :ui, :domain, :data y :core',
      'Flavors dev / stg / prod contra un backend propio en Railway',
      'Banner offline global y pantallas de login, splash y error',
      'Pendiente: listas, elementos y sincronización en tiempo real',
    ],
    en: {
      status: 'In development',
      summary: 'Android app to manage the household shared shopping list.',
      role: 'Architecture design and end-to-end development of the app.',
      highlights: [
        'Multi-module architecture: :app, :ui, :domain, :data and :core',
        'dev / stg / prod flavors against a custom backend on Railway',
        'Global offline banner and login, splash and error screens',
        'Pending: lists, items and real-time sync',
      ],
    },
  },
  {
    name: 'ShoppingList-API',
    kind: 'personal',
    status: 'Backend',
    summary: 'API que da soporte a la app Shopping List, con tiempo real y notificaciones push.',
    role: 'Diseño y desarrollo del backend.',
    stack: ['Node.js', 'Express', 'WebSockets', 'Notificaciones push'],
    links: [{ label: 'GitHub', url: 'https://github.com/jonaysantana93/ShoppingList-API' }],
    highlights: [
      'Cambios de la lista visibles al instante para los miembros del hogar',
      'Notificaciones push cuando alguien añade un elemento',
    ],
    en: {
      status: 'Backend',
      summary: 'API powering the Shopping List app, with real-time updates and push notifications.',
      role: 'Backend design and development.',
      highlights: [
        'List changes instantly visible to every household member',
        'Push notifications when someone adds an item',
      ],
    },
  },
  // Colaboraciones profesionales. Las que tienen status 'TODO' siguen ocultas hasta completarlas.
  {
    name: 'Guaguas GLOBAL',
    kind: 'colaboracion',
    company: 'DESIC',
    status: 'Publicada',
    summary: 'App de información al viajero para el transporte terrestre interurbano de la isla de Gran Canaria.',
    role: 'Desarrollo de la app en Android e iOS.',
    stack: ['Android', 'iOS'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.desicsl.globalsu.globalapp' },
      { label: 'App Store', url: 'https://apps.apple.com/app/id1448360154' },
    ],
    en: {
      status: 'Published',
      summary: 'Traveler information app for intercity land transport on the island of Gran Canaria.',
      role: 'Development of the app on Android and iOS.',
    },
  },
  {
    name: 'Guaguas LPA',
    kind: 'colaboracion',
    company: 'DESIC',
    status: 'Publicada',
    summary: 'App de Guaguas Municipales de Las Palmas de Gran Canaria para moverse por la ciudad en guagua.',
    role: 'Desarrollo de la app Android.',
    stack: ['Android'],
    links: [{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.desicsl.milinea' }],
    highlights: [
      'Mapa de la red de líneas, con geolocalización del servicio más cercano',
      'Pago online: BonoGuagua virtual, títulos de viaje y saldo',
      'Líneas y conexiones, noticias y avisos, tarifas y horarios',
    ],
    en: {
      status: 'Published',
      summary: 'App for Las Palmas de Gran Canaria municipal buses to get around the city by bus.',
      role: 'Development of the Android app.',
      highlights: [
        'Network map with geolocation of the nearest service',
        'Online payment: virtual BonoGuagua, travel passes and balance',
        'Lines and connections, news and alerts, fares and timetables',
      ],
    },
  },
  {
    name: 'Museo Canario',
    kind: 'colaboracion',
    company: '2Coders Studio',
    status: 'Publicada',
    summary: 'App oficial de El Museo Canario, la sociedad científica y cultural de Las Palmas de Gran Canaria fundada en 1879, para descubrir su historia.',
    role: 'Desarrollo de la app Android.',
    stack: ['Android'],
    links: [{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.coders.museocanario' }],
    en: {
      status: 'Published',
      summary: 'App for El Museo Canario, the scientific and cultural society of Las Palmas de Gran Canaria founded in 1879, to discover its history.',
      role: 'Development of the Android app.',
    },
  },
  {
    name: 'Visitr',
    kind: 'colaboracion',
    company: '2Coders Studio',
    status: 'Publicada',
    summary: 'App fácil de usar para museos, puntos culturales, parques y centros turísticos, con textos, fotos y vídeos de cada lugar.',
    role: 'Desarrollo y liderazgo del proyecto.',
    stack: ['Android'],
    links: [{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.visitrapp' }],
    en: {
      status: 'Published',
      summary: 'Easy-to-use app for museums, cultural spots, parks and tourist hubs, with text, photos and videos for each place.',
      role: 'Development and project leadership.',
    },
  },
  // Pendientes de datos: Paymaster Virtual y Pidion Lanzarote (servicio y recarga)
  { name: 'Paymaster Virtual', kind: 'colaboracion', status: 'TODO', summary: 'TODO', stack: [] },
  { name: 'Pidion Lanzarote (servicio)', kind: 'colaboracion', status: 'TODO', summary: 'TODO', stack: [] },
  { name: 'Pidion Lanzarote (recarga)', kind: 'colaboracion', status: 'TODO', summary: 'TODO', stack: [] },
];
