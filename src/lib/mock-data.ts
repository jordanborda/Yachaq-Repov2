import { 
  Document, 
  Author, 
  Collection, 
  Community, 
  DocumentType, 
  DocumentStatus,
  DublinCoreMetadata,
  License,
  DocumentFile,
  OAIRecord,
  User,
  Role
} from '@/types';

const THESIS_TITLES = [
  "Implementación de Algoritmos Cuánticos para Optimización Combinatoria en Sistemas Distribuidos",
  "Análisis de Redes Neuronales Profundas en Procesamiento de Lenguaje Natural para Idiomas Indígenas",
  "Sostenibilidad Ambiental en Ciudades Inteligentes: Un Enfoque Holístico para América Latina",
  "Blockchain y Contratos Inteligentes en el Sector Financiero Peruano",
  "Biomateriales Avanzados para Ingeniería de Tejidos: Aplicaciones en Medicina Regenerativa",
  "Inteligencia Artificial Aplicada a la Predicción de Sismos en la Costa del Pacífico",
  "Desarrollo de Nanomateriales para Purificación de Agua en Zonas Rurales",
  "Machine Learning para Detección Temprana de Enfermedades Cardiovasculares",
  "Arquitecturas de Microservicios en Sistemas de Alta Disponibilidad",
  "Computación Cuántica: Algoritmos y Aplicaciones en Criptografía",
  "Robótica Colaborativa en Entornos Industriales 4.0",
  "Energías Renovables y Almacenamiento: Soluciones para la Transición Energética",
  "Neurociencia Computacional: Modelado de Procesos Cognitivos",
  "Internet de las Cosas en Agricultura de Precisión",
  "Realidad Aumentada y Virtual en Educación Superior"
];

const BOOK_TITLES = [
  "Fundamentos de Inteligencia Artificial: Teoría y Práctica",
  "Arquitectura de Software Moderna: Patrones y Principios",
  "Ciencia de Datos: Del Concepto a la Implementación",
  "Ciberseguridad en la Era Digital",
  "Introducción a la Computación Cuántica",
  "Matemáticas para Machine Learning",
  "Sistemas Distribuidos: Diseño y Operación",
  "Ingeniería de Software Ágil",
  "Bases de Datos NoSQL: Teoría y Aplicaciones",
  "Cloud Computing: Arquitecturas y Servicios"
];

const FIRST_NAMES = [
  "Carlos", "María", "José", "Ana", "Luis", "Carmen", "Francisco", "Laura",
  "Antonio", "Isabel", "Manuel", "Patricia", "Jorge", "Lucía", "Pedro", "Elena",
  "Diego", "Sofía", "Alejandro", "Valentina", "Roberto", "Camila", "Eduardo", "Daniela"
];

const LAST_NAMES = [
  "García", "Rodríguez", "Martínez", "López", "González", "Pérez", "Sánchez", "Ramírez",
  "Torres", "Flores", "Rivera", "Gómez", "Díaz", "Reyes", "Morales", "Jiménez",
  "Ruiz", "Hernández", "Medina", "Castro", "Vargas", "Guzmán", "Mendoza", "Vega"
];

const UNIVERSITIES = [
  "Universidad Nacional de Ingeniería",
  "Universidad Nacional Mayor de San Marcos",
  "Pontificia Universidad Católica del Perú",
  "Universidad del Pacífico",
  "Universidad de Lima",
  "Universidad Peruana Cayetano Heredia",
  "Universidad Nacional Agraria La Molina",
  "Universidad de San Martín de Porres"
];

const DEPARTMENTS = [
  "Facultad de Ciencias de la Computación",
  "Facultad de Ingeniería de Sistemas",
  "Facultad de Ingeniería Industrial",
  "Facultad de Matemáticas Aplicadas",
  "Facultad de Física",
  "Facultad de Ingeniería Electrónica",
  "Facultad de Ciencias Económicas",
  "Facultad de Arquitectura"
];

const KEYWORDS = [
  "inteligencia artificial", "machine learning", "deep learning", "redes neuronales",
  "blockchain", "criptografía", "seguridad informática", "big data",
  "computación cuántica", "algoritmos", "optimización", "sistemas distribuidos",
  "cloud computing", "IoT", "robótica", "automatización",
  "sostenibilidad", "energías renovables", "biomedicina", "nanotecnología",
  "realidad virtual", "realidad aumentada", "procesamiento de imágenes", "visión computacional"
];

const LICENSES: License[] = [
  {
    id: "cc-by-4.0",
    name: "Creative Commons Attribution 4.0 International",
    url: "https://creativecommons.org/licenses/by/4.0/",
    text: "This work is licensed under a Creative Commons Attribution 4.0 International License."
  },
  {
    id: "cc-by-sa-4.0",
    name: "Creative Commons Attribution-ShareAlike 4.0 International",
    url: "https://creativecommons.org/licenses/by-sa/4.0/",
    text: "This work is licensed under a Creative Commons Attribution-ShareAlike 4.0 International License."
  },
  {
    id: "cc-by-nc-4.0",
    name: "Creative Commons Attribution-NonCommercial 4.0 International",
    url: "https://creativecommons.org/licenses/by-nc/4.0/",
    text: "This work is licensed under a Creative Commons Attribution-NonCommercial 4.0 International License."
  }
];

function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function randomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function generateHandle(): string {
  const prefix = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
  const suffix = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
  return `${prefix}/${suffix}`;
}

function generateDate(yearsBack: number = 5): Date {
  const now = new Date();
  const past = new Date(now.getFullYear() - yearsBack, now.getMonth(), now.getDate());
  const diff = now.getTime() - past.getTime();
  return new Date(past.getTime() + Math.random() * diff);
}

export function generateAuthor(): Author {
  return {
    id: generateId(),
    firstName: randomElement(FIRST_NAMES),
    lastName: randomElement(LAST_NAMES),
    email: `${randomElement(FIRST_NAMES).toLowerCase()}.${randomElement(LAST_NAMES).toLowerCase()}@example.edu`,
    orcid: `0000-000${Math.floor(Math.random() * 10)}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
    affiliation: randomElement(UNIVERSITIES),
    department: randomElement(DEPARTMENTS)
  };
}

export function generateAuthors(count: number): Author[] {
  return Array.from({ length: count }, generateAuthor);
}

export function generateDocumentFile(): DocumentFile {
  const fileTypes = [
    { name: 'documento.pdf', mimeType: 'application/pdf', size: 2500000 },
    { name: 'presentacion.pptx', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', size: 5000000 },
    { name: 'datos.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', size: 1000000 },
    { name: 'codigo_fuente.zip', mimeType: 'application/zip', size: 3000000 }
  ];
  
  const file = randomElement(fileTypes);
  
  return {
    id: generateId(),
    name: file.name,
    size: file.size + Math.floor(Math.random() * 1000000),
    mimeType: file.mimeType,
    checksum: Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
    url: `/api/files/${generateId()}/${file.name}`,
    downloadCount: Math.floor(Math.random() * 1000),
    createdAt: generateDate(1)
  };
}

export function generateDublinCoreMetadata(title: string, authors: Author[], type: DocumentType): DublinCoreMetadata {
  const abstract = `Este trabajo de investigación presenta un análisis exhaustivo sobre ${title.toLowerCase()}. 
    Se emplearon metodologías innovadoras para abordar los desafíos identificados en el campo de estudio. 
    Los resultados obtenidos demuestran avances significativos en el área, con aplicaciones prácticas 
    que pueden beneficiar tanto al sector académico como industrial. Las conclusiones derivadas de este 
    estudio proporcionan una base sólida para futuras investigaciones y desarrollos en el campo.`;

  return {
    title: [title],
    creator: authors.map(a => `${a.lastName}, ${a.firstName}`),
    subject: randomElements(KEYWORDS, 5),
    description: [abstract],
    publisher: [randomElement(UNIVERSITIES)],
    contributor: authors.slice(1).map(a => `${a.lastName}, ${a.firstName}`),
    date: [new Date().toISOString()],
    type: [type],
    format: ['application/pdf'],
    identifier: [`handle:${generateHandle()}`, `doi:10.${Math.floor(Math.random() * 10000)}/${generateId().substring(0, 8)}`],
    source: [],
    language: ['es', 'en'],
    relation: [],
    coverage: ['Perú', 'América Latina'],
    rights: [randomElement(LICENSES).name],
    abstract: [abstract],
    dateSubmitted: [generateDate(1).toISOString()],
    issued: [generateDate(1).toISOString()]
  };
}

export function generateCollection(): Collection {
  const collectionNames = [
    "Tesis de Pregrado",
    "Tesis de Maestría",
    "Tesis Doctorales",
    "Libros y Monografías",
    "Artículos de Investigación",
    "Conferencias y Ponencias",
    "Informes Técnicos",
    "Datasets de Investigación"
  ];

  return {
    id: generateId(),
    name: randomElement(collectionNames),
    handle: generateHandle(),
    description: `Colección de documentos académicos y de investigación del repositorio institucional.`,
    logo: `/images/collections/${generateId()}.png`,
    itemCount: Math.floor(Math.random() * 500) + 50,
    policy: {
      submissionGuidelines: "Los documentos deben cumplir con los estándares académicos establecidos por la institución.",
      reviewRequired: true,
      embargoAllowed: true,
      maxEmbargoMonths: 24
    }
  };
}

export function generateCollections(count: number): Collection[] {
  return Array.from({ length: count }, generateCollection);
}

export function generateCommunity(): Community {
  const communityNames = [
    "Facultad de Ingeniería",
    "Facultad de Ciencias",
    "Facultad de Medicina",
    "Facultad de Economía",
    "Facultad de Arquitectura",
    "Instituto de Investigación",
    "Centro de Innovación Tecnológica",
    "Escuela de Posgrado"
  ];

  const collections = generateCollections(Math.floor(Math.random() * 5) + 2);

  return {
    id: generateId(),
    name: randomElement(communityNames),
    handle: generateHandle(),
    description: `Comunidad académica dedicada a la preservación y difusión del conocimiento científico y académico.`,
    collections,
    logo: `/images/communities/${generateId()}.png`,
    itemCount: collections.reduce((sum, col) => sum + col.itemCount, 0),
    createdAt: generateDate(3)
  };
}

export function generateCommunities(count: number): Community[] {
  return Array.from({ length: count }, generateCommunity);
}

export function generateDocument(type: DocumentType = 'thesis'): Document {
  const title = type === 'thesis' ? randomElement(THESIS_TITLES) : randomElement(BOOK_TITLES);
  const authors = generateAuthors(Math.floor(Math.random() * 3) + 1);
  const advisors = type === 'thesis' ? generateAuthors(Math.floor(Math.random() * 2) + 1) : undefined;
  const publicationDate = generateDate(5);
  const submissionDate = new Date(publicationDate.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000);
  
  return {
    id: generateId(),
    title,
    abstract: `Este trabajo de investigación presenta un análisis exhaustivo sobre ${title.toLowerCase()}.`,
    type,
    language: Math.random() > 0.3 ? 'es' : 'en',
    keywords: randomElements(KEYWORDS, 5),
    publicationDate,
    submissionDate,
    uri: `https://repository.example.edu/handle/${generateHandle()}`,
    handle: generateHandle(),
    metadata: generateDublinCoreMetadata(title, authors, type),
    files: Array.from({ length: Math.floor(Math.random() * 3) + 1 }, generateDocumentFile),
    collections: generateCollections(Math.floor(Math.random() * 2) + 1),
    authors,
    advisors,
    statistics: {
      views: Math.floor(Math.random() * 10000),
      downloads: Math.floor(Math.random() * 5000),
      citations: Math.floor(Math.random() * 100),
      lastViewed: generateDate(0.1),
      lastDownloaded: generateDate(0.1)
    },
    status: randomElement<DocumentStatus>(['published', 'published', 'published', 'reviewing', 'archived']),
    license: randomElement(LICENSES),
    thumbnail: `/api/thumbnails/${generateId()}.jpg`,
    embargo: Math.random() > 0.9 ? {
      until: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000),
      reason: "Pendiente de publicación en revista indexada",
      liftAutomatically: true
    } : undefined
  };
}

export function generateDocuments(count: number, type?: DocumentType): Document[] {
  return Array.from({ length: count }, () => 
    generateDocument(type || randomElement<DocumentType>(['thesis', 'book', 'article', 'report']))
  );
}

export function generateOAIRecord(document: Document): OAIRecord {
  return {
    header: {
      identifier: `oai:repository.example.edu:${document.handle}`,
      datestamp: document.publicationDate.toISOString(),
      setSpec: document.collections.map(c => c.handle)
    },
    metadata: {
      'oai_dc:dc': {
        'dc:title': document.metadata.title,
        'dc:creator': document.metadata.creator,
        'dc:subject': document.metadata.subject,
        'dc:description': document.metadata.description,
        'dc:publisher': document.metadata.publisher,
        'dc:contributor': document.metadata.contributor,
        'dc:date': document.metadata.date,
        'dc:type': document.metadata.type,
        'dc:format': document.metadata.format,
        'dc:identifier': document.metadata.identifier,
        'dc:language': document.metadata.language,
        'dc:rights': document.metadata.rights
      }
    }
  };
}

export function generateOAIRecords(count: number): OAIRecord[] {
  const documents = generateDocuments(count);
  return documents.map(generateOAIRecord);
}

export function generateUser(role: Role = 'registered'): User {
  const firstName = randomElement(FIRST_NAMES);
  const lastName = randomElement(LAST_NAMES);
  
  return {
    id: generateId(),
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.edu`,
    firstName,
    lastName,
    roles: [role],
    affiliation: randomElement(UNIVERSITIES),
    department: randomElement(DEPARTMENTS),
    orcid: `0000-000${Math.floor(Math.random() * 10)}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
    createdAt: generateDate(2),
    lastLogin: generateDate(0.1)
  };
}

export function generateUsers(count: number): User[] {
  const roles: Role[] = ['registered', 'submitter', 'reviewer', 'editor', 'admin'];
  return Array.from({ length: count }, (_, i) => 
    generateUser(i < roles.length ? roles[i] : 'registered')
  );
}

export function generateRepositoryStatistics() {
  const documents = generateDocuments(100);
  const typeCount = documents.reduce((acc, doc) => {
    acc[doc.type] = (acc[doc.type] || 0) + 1;
    return acc;
  }, {} as Record<DocumentType, number>);

  return {
    totalItems: documents.length,
    totalViews: documents.reduce((sum, doc) => sum + doc.statistics.views, 0),
    totalDownloads: documents.reduce((sum, doc) => sum + doc.statistics.downloads, 0),
    itemsByType: typeCount,
    topItems: documents.sort((a, b) => b.statistics.views - a.statistics.views).slice(0, 10),
    recentSubmissions: documents.sort((a, b) => b.submissionDate.getTime() - a.submissionDate.getTime()).slice(0, 10),
    communities: generateCommunities(8),
    collections: generateCollections(20),
    users: generateUsers(50)
  };
}

export const mockData = {
  documents: generateDocuments(50),
  communities: generateCommunities(8),
  collections: generateCollections(20),
  authors: generateAuthors(100),
  users: generateUsers(50),
  oaiRecords: generateOAIRecords(30),
  statistics: generateRepositoryStatistics()
};