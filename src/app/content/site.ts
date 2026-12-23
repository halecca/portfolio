// Single source of truth for every fact on the page. Values trace back to
// PRODUCT.md: nothing here may be inferred or rounded.

export const site = {
  name: 'Alexander Echavarria Calle',
  shortName: 'Alexander Echavarria',
  email: 'contacto@alexecca.es',
  linkedin: 'https://es.linkedin.com/in/alexanderechavarriacalle',
  product: {
    name: 'Touristely',
    url: 'https://touristely.com',
  },
  // shortcut: placeholder domain until it is registered; swap before deploy
  url: 'https://alexanderechavarria.dev',
} as const;

export const headline = {
  lead: 'Desarrollador full stack',
  intro:
    'Seis años construyendo aplicaciones de punta a punta. La IA forma parte de cómo trabajo: agentes y flujos propios para generar, revisar y refactorizar código, sin perder de vista la arquitectura que hay debajo.',
} as const;

export const facts = [
  { label: 'Experiencia', value: '+6 años' },
  { label: 'Enfoque', value: 'Backend y frontend' },
  { label: 'Actualmente', value: 'MindDen' },
] as const;

export const about = {
  title: 'Quién soy',
  body: [
    'Empecé en backend y acabé cubriendo las dos mitades: modelos de datos, APIs REST, microservicios y, encima, la interfaz que los usa. Lo que me interesa de un proyecto es que siga aguantando cuando crece.',
    'Fuera del horario de trabajo mantengo Touristely, donde decido tanto lo técnico como lo de producto, desde el primer boceto hasta el despliegue. Ahí es donde pruebo lo que luego aplico en otros sitios.',
  ],
  practice: [
    {
      title: 'Código que se lee',
      body: 'Buenas prácticas, documentación y nombres que explican el porqué. Prefiero un diseño sencillo que alguien pueda mantener dentro de dos años.',
    },
    {
      title: 'Entender antes de construir',
      body: 'Me interesa por qué funciona algo y qué coste tiene cada decisión a medio plazo. Empiezo por el problema y el modelo de datos, no por el framework.',
    },
    {
      title: 'Del código al servidor',
      body: 'Contenedores, automatización del despliegue y observabilidad. Producción es parte del trabajo, no la última casilla.',
    },
  ],
} as const;

// The headline set shown under the hero, same marks as the stack section.
export const heroTech = [
  'angular',
  'typescript',
  'springboot',
  'openjdk',
  'nestjs',
  'postgresql',
  'redis',
  'docker',
  'tailwindcss',
  'primeng',
] as const;

export interface Tech {
  name: string;
  icon?: string;
}

export const stack = [
  {
    group: 'Backend',
    items: [
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'Java', icon: 'openjdk' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Microservicios' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'Angular 14 a 22', icon: 'angular' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'PrimeNG', icon: 'primeng' },
      { name: 'Tailwind', icon: 'tailwindcss' },
      { name: 'Angular Material' },
    ],
  },
  {
    group: 'Datos y colas',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'Redis', icon: 'redis' },
      { name: 'BullMQ' },
      { name: 'TypeORM', icon: 'typeorm' },
      { name: 'Strapi', icon: 'strapi' },
    ],
  },
  {
    group: 'Infra',
    items: [
      { name: 'Docker Compose', icon: 'docker' },
      { name: 'Linux', icon: 'linux' },
      { name: 'CI/CD', icon: 'githubactions' },
      { name: 'Elastic', icon: 'elasticsearch' },
      { name: 'Sentry', icon: 'sentry' },
      { name: 'Pino', icon: 'pino' },
    ],
  },
  {
    group: 'Calidad',
    items: [
      { name: 'Vitest', icon: 'vitest' },
      { name: 'Jest', icon: 'jest' },
      { name: 'ESLint', icon: 'eslint' },
      { name: 'Prettier', icon: 'prettier' },
      { name: 'Husky' },
      { name: 'Zod', icon: 'zod' },
    ],
  },
] satisfies { group: string; items: Tech[] }[];

export const project = {
  title: 'Touristely',
  url: 'https://touristely.com',
  purpose:
    'Que planear un viaje deje de ser abrir doce pestañas. Escribes el destino y las fechas, y Touristely te devuelve vuelos, alojamiento, trenes, autobuses, coches y actividades juntos, con los precios que publica cada proveedor, para que compares sin salir de la página.',
  body: [
    'Pensado para viajes reales: una escapada de fin de semana o un trayecto largo con escala, siempre con los datos al día y no con un catálogo guardado que envejece.',
  ],
  stack: [
    { name: 'Angular 22', icon: 'angular' },
    { name: 'NestJS', icon: 'nestjs' },
    { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'Redis', icon: 'redis' },
    { name: 'Playwright' },
    { name: 'Strapi', icon: 'strapi' },
    { name: 'Docker', icon: 'docker' },
  ] satisfies Tech[],
} as const;

export const nav = [
  { id: 'sobre-mi', label: 'Quién soy' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
] as const;
