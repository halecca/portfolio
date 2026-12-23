// Single source of truth for every fact on the page. Values trace back to
// PRODUCT.md: nothing here may be inferred or rounded.

export const site = {
  name: 'Alexander Echavarria Calle',
  shortName: 'Alexander Echavarria',
  location: 'Madrid, España',
  email: 'alex.haec.4711@gmail.com',
  linkedin: 'https://es.linkedin.com/in/alexanderechavarriacalle',
  product: {
    name: 'Touristely',
    url: 'https://touristely.com',
  },
  // shortcut: placeholder domain until it is registered; swap before deploy
  url: 'https://alexanderechavarria.dev',
} as const;

export const headline = {
  lead: 'Construyo buscadores',
  accent: 'que aguantan tráfico real.',
  intro:
    'Desarrollador full stack en Madrid. Mi último proyecto, Touristely, junta vuelos, estancias, trenes, coches y actividades de dieciocho fuentes en una sola búsqueda.',
} as const;

export const facts = [
  { label: 'Ubicación', value: 'Madrid' },
  { label: 'Experiencia', value: '+6 años' },
  { label: 'Actualmente', value: 'MindDen' },
] as const;

export const about = {
  title: 'Quién soy',
  body: [
    'Trabajo en MindDen, con CFP Juan XXIII como cliente. Antes de eso, seis años moviendo software de punta a punta: modelo de datos, API, frontend y el despliegue que lo sostiene.',
    'Touristely es donde eso se ve entero. No es una demo: está en producción, con colas, caché, CMS editorial y dieciocho fuentes de datos que cambian de forma sin avisar.',
  ],
  practice: [
    {
      title: 'El problema antes que el framework',
      body: 'Empiezo por el modelo de datos y el flujo real. La tecnología sale de ahí.',
    },
    {
      title: 'Lo que falla se mide',
      body: 'Cuando una fuente responde mal, el sistema lo sabe y la relega: tasa de éxito, latencia y rendimiento pesan en el orden de cada búsqueda.',
    },
    {
      title: 'Producción no es un paso final',
      body: 'Colas, caché, observabilidad y despliegue forman parte del diseño desde el primer día.',
    },
  ],
} as const;

export const stack = [
  { group: 'Frontend', items: ['Angular 22', 'TypeScript', 'PrimeNG', 'SSR'] },
  { group: 'Backend', items: ['NestJS', 'TypeORM', 'PostgreSQL', 'Redis'] },
  { group: 'Datos y colas', items: ['BullMQ', 'Cache manager', 'Strapi', 'Zod'] },
  { group: 'Scraping', items: ['Playwright', 'Browserless', 'CDP', 'cheerio'] },
  { group: 'Infra', items: ['Docker Compose', 'Sentry', 'Pino'] },
  { group: 'Calidad', items: ['Vitest', 'ESLint', 'Husky', 'Commitlint'] },
] as const;

export const project = {
  title: 'Touristely',
  tagline: 'Un buscador de viajes que consulta dieciocho sitios a la vez.',
  url: 'https://touristely.com',
  body: [
    'Una búsqueda devuelve vuelos, alojamiento, trenes, autobuses, coches y actividades. Detrás hay dos pipelines: una cadena síncrona para la búsqueda del usuario y un cron de ofertas que corre a las 08:00 solo cuando alguien sigue el precio de un chollo.',
    'Cada componente tiene su orden de fuentes, y ese orden lo decide un modelo de scoring. Pesa la tasa de éxito, la velocidad y el rendimiento de cada colector, así que el sistema aprende qué fuente responde mejor antes de gastar un navegador.',
  ],
  facts: [
    { label: 'Fuentes de scraping', value: '18' },
    { label: 'Fuentes HTTP sin navegador', value: '+12' },
    { label: 'Pools de navegador aislados', value: '2' },
    { label: 'Commits', value: '747' },
  ],
  components: [
    {
      name: 'Vuelos',
      chain: 'Ryanair y Kiwi por HTTP; si no llegan a tiempo, Kayak, Kiwi, Logitravel, Trip.com y Atrapalo en navegador.',
    },
    {
      name: 'Estancias',
      chain: 'Xotelo por HTTP como base, más un colector de navegador cuando hay hueco libre.',
    },
    {
      name: 'Trenes y buses',
      chain: 'Trainline y ComparaBUS por HTTP, con Atrapalo y Omio como respaldo en rutas domésticas.',
    },
    {
      name: 'Coches y actividades',
      chain: 'DiscoverCars, Carigami y Happycar; Civitatis, Musement y Tiqets se mezclan en un solo pool.',
    },
  ],
  stack: ['Angular 22', 'NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Playwright', 'Strapi', 'Docker'],
} as const;

export const nav = [
  { id: 'sobre-mi', label: 'Quién soy' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
] as const;
