# Yachaq Repository V2 - Plan de Trabajo Completo

## 🎯 Visión General
Sistema de repositorio institucional open-source inspirado en DSpace para gestión de tesis, libros, artículos y documentos académicos con implementación completa del protocolo OAI-PMH para harvesting de metadatos.

## 🎨 Diseño Visual y Branding

### Paleta de Colores
```css
/* Colores Primarios */
--primary: #2563eb (Blue-600) /* Confianza, profesionalismo */
--primary-foreground: #ffffff

/* Colores Secundarios */
--secondary: #64748b (Slate-500)
--secondary-foreground: #ffffff

/* Colores de Acento */
--accent: #8b5cf6 (Violet-500) /* Innovación académica */
--accent-foreground: #ffffff

/* Colores de Estado */
--success: #10b981 (Emerald-500)
--warning: #f59e0b (Amber-500)
--error: #ef4444 (Red-500)
--info: #3b82f6 (Blue-500)

/* Fondos y Bordes */
--background: #ffffff
--foreground: #0f172a
--muted: #f8fafc
--muted-foreground: #64748b
--border: #e2e8f0
--card: #ffffff
--card-foreground: #0f172a
```

### Tipografía
- **Headings**: Inter (sans-serif) - Moderna y legible
- **Body**: Inter (sans-serif) - Consistencia visual
- **Monospace**: JetBrains Mono - Para códigos y identificadores

## 📊 Arquitectura del Sistema

### Stack Tecnológico
- **Frontend**: Next.js 14+ con App Router
- **UI Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod
- **Data Fetching**: TanStack Query
- **TypeScript**: Tipado estricto en toda la aplicación
- **Mock Data**: Faker.js para generación de datos
- **Charts**: Recharts para visualizaciones
- **Icons**: Lucide React

## 🗂️ Estructura de Datos

### Modelos Principales

#### 1. Document (Documento Base)
```typescript
interface Document {
  id: string;
  title: string;
  abstract: string;
  type: 'thesis' | 'book' | 'article' | 'report' | 'dataset';
  language: string;
  keywords: string[];
  publicationDate: Date;
  submissionDate: Date;
  uri: string;
  handle: string; // e.g., "123456789/1234"
  metadata: DublinCoreMetadata;
  files: DocumentFile[];
  collections: Collection[];
  authors: Author[];
  advisors?: Author[];
  embargo?: EmbargoInfo;
  statistics: DocumentStatistics;
  status: 'draft' | 'submitted' | 'reviewing' | 'published' | 'archived';
  license: License;
}

interface DublinCoreMetadata {
  // Dublin Core Elements
  title: string[];
  creator: string[];
  subject: string[];
  description: string[];
  publisher: string[];
  contributor: string[];
  date: string[];
  type: string[];
  format: string[];
  identifier: string[];
  source: string[];
  language: string[];
  relation: string[];
  coverage: string[];
  rights: string[];
  
  // Qualified Dublin Core
  abstract?: string[];
  accessRights?: string[];
  alternative?: string[];
  audience?: string[];
  available?: string[];
  bibliographicCitation?: string[];
  conformsTo?: string[];
  created?: string[];
  dateAccepted?: string[];
  dateCopyrighted?: string[];
  dateSubmitted?: string[];
  educationLevel?: string[];
  extent?: string[];
  hasFormat?: string[];
  hasPart?: string[];
  hasVersion?: string[];
  isFormatOf?: string[];
  isPartOf?: string[];
  isReferencedBy?: string[];
  isReplacedBy?: string[];
  isRequiredBy?: string[];
  isVersionOf?: string[];
  issued?: string[];
  license?: string[];
  mediator?: string[];
  medium?: string[];
  modified?: string[];
  provenance?: string[];
  references?: string[];
  replaces?: string[];
  requires?: string[];
  rightsHolder?: string[];
  spatial?: string[];
  tableOfContents?: string[];
  temporal?: string[];
  valid?: string[];
}

interface Author {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  orcid?: string;
  affiliation?: string;
  department?: string;
}

interface Collection {
  id: string;
  name: string;
  handle: string;
  description: string;
  parentCollection?: string;
  logo?: string;
  policy?: CollectionPolicy;
}

interface Community {
  id: string;
  name: string;
  handle: string;
  description: string;
  collections: Collection[];
  logo?: string;
  administrators: User[];
}
```

### OAI-PMH Protocol Implementation

#### OAI-PMH Endpoints
```typescript
interface OAIEndpoint {
  baseURL: string; // e.g., "/oai/request"
  
  // OAI-PMH Verbs
  identify(): OAIIdentifyResponse;
  listMetadataFormats(): OAIMetadataFormat[];
  listSets(): OAISet[];
  listIdentifiers(params: OAIListParams): OAIIdentifierList;
  listRecords(params: OAIListParams): OAIRecordList;
  getRecord(identifier: string, metadataPrefix: string): OAIRecord;
}

interface OAIRecord {
  header: {
    identifier: string;
    datestamp: string;
    setSpec?: string[];
    status?: 'deleted';
  };
  metadata: any; // Dublin Core, METS, etc.
  about?: any[];
}

interface OAISet {
  setSpec: string;
  setName: string;
  setDescription?: {
    dc?: DublinCoreMetadata;
  };
}
```

## 🖥️ Componentes UI (shadcn/ui)

### Componentes Base Necesarios
- **Layout Components**
  - `AppShell` - Layout principal con sidebar y header
  - `NavigationMenu` - Menú de navegación principal
  - `Breadcrumb` - Navegación breadcrumb
  - `Footer` - Pie de página institucional

- **Data Display**
  - `Card` - Tarjetas para items
  - `Table` - Tablas de datos con sorting/filtering
  - `Badge` - Estados y etiquetas
  - `Avatar` - Fotos de autores
  - `Tabs` - Navegación por pestañas
  - `Accordion` - Secciones colapsables

- **Forms & Input**
  - `Form` - Formularios con validación
  - `Input` - Campos de texto
  - `Select` - Selectores
  - `Checkbox` - Checkboxes
  - `RadioGroup` - Radio buttons
  - `DatePicker` - Selector de fechas
  - `FileUpload` - Carga de archivos
  - `RichTextEditor` - Editor de texto enriquecido

- **Feedback**
  - `Alert` - Mensajes de alerta
  - `Toast` - Notificaciones
  - `Progress` - Barras de progreso
  - `Skeleton` - Loading states
  - `Dialog` - Modales
  - `Sheet` - Paneles laterales

- **Navigation**
  - `Pagination` - Paginación
  - `Command` - Command palette para búsqueda
  - `DropdownMenu` - Menús desplegables

### Componentes Específicos del Dominio

```typescript
// DocumentCard Component
interface DocumentCardProps {
  document: Document;
  variant?: 'compact' | 'full' | 'list';
  showActions?: boolean;
  showStatistics?: boolean;
}

// SearchInterface Component
interface SearchInterfaceProps {
  facets: SearchFacet[];
  onSearch: (query: SearchQuery) => void;
  initialFilters?: SearchFilters;
}

// MetadataEditor Component
interface MetadataEditorProps {
  metadata: DublinCoreMetadata;
  schema: MetadataSchema;
  onChange: (metadata: DublinCoreMetadata) => void;
  validation?: ValidationRules;
}

// SubmissionWizard Component
interface SubmissionWizardProps {
  steps: SubmissionStep[];
  onComplete: (submission: DocumentSubmission) => void;
  allowSaveDraft?: boolean;
}
```

## 📱 Páginas y Rutas

### Estructura de Rutas (App Router)
```
/
├── (public)/
│   ├── page.tsx                    # Home - Dashboard público
│   ├── browse/
│   │   ├── page.tsx                # Browse por comunidades
│   │   ├── communities/
│   │   │   └── [id]/page.tsx       # Detalle de comunidad
│   │   ├── collections/
│   │   │   └── [id]/page.tsx       # Detalle de colección
│   │   └── recent/page.tsx         # Adiciones recientes
│   ├── search/
│   │   ├── page.tsx                # Búsqueda avanzada
│   │   └── results/page.tsx        # Resultados de búsqueda
│   ├── handle/
│   │   └── [...handle]/page.tsx    # Resolver handles (123456789/123)
│   ├── item/
│   │   └── [id]/page.tsx          # Detalle de documento
│   ├── author/
│   │   └── [id]/page.tsx          # Perfil de autor
│   └── oai/
│       └── request/route.ts        # OAI-PMH endpoint
│
├── (auth)/
│   ├── login/page.tsx              # Login
│   ├── register/page.tsx           # Registro
│   └── forgot-password/page.tsx    # Recuperar contraseña
│
└── (dashboard)/
    ├── dashboard/
    │   ├── page.tsx                # Dashboard usuario
    │   ├── submissions/
    │   │   ├── page.tsx            # Mis envíos
    │   │   └── new/page.tsx        # Nuevo envío
    │   ├── profile/page.tsx        # Perfil de usuario
    │   └── statistics/page.tsx     # Estadísticas personales
    │
    └── admin/
        ├── page.tsx                # Admin dashboard
        ├── users/page.tsx          # Gestión de usuarios
        ├── content/page.tsx        # Gestión de contenido
        ├── workflows/page.tsx      # Flujos de trabajo
        ├── harvest/page.tsx        # OAI-PMH harvesting
        └── settings/page.tsx       # Configuración del sistema
```

## 🔄 Flujos de Trabajo (Workflows)

### 1. Flujo de Envío de Documentos
```typescript
enum SubmissionStep {
  SELECT_COLLECTION = 'select_collection',
  DESCRIBE = 'describe',
  UPLOAD = 'upload',
  REVIEW = 'review',
  LICENSE = 'license',
  COMPLETE = 'complete'
}

interface SubmissionWorkflow {
  currentStep: SubmissionStep;
  steps: {
    [key in SubmissionStep]: {
      title: string;
      description: string;
      component: React.ComponentType;
      validation: ValidationSchema;
      canSkip?: boolean;
    };
  };
  data: Partial<DocumentSubmission>;
  progress: number;
}
```

### 2. Flujo de Revisión
```typescript
interface ReviewWorkflow {
  stages: ReviewStage[];
  currentStage: string;
  reviewers: Reviewer[];
  comments: ReviewComment[];
  decision: 'accept' | 'reject' | 'revise';
}
```

### 3. Flujo de Harvesting OAI-PMH
```typescript
interface HarvestingJob {
  id: string;
  source: {
    baseURL: string;
    set?: string;
    metadataPrefix: string;
  };
  schedule: CronExpression;
  lastRun?: Date;
  status: 'idle' | 'running' | 'failed' | 'completed';
  statistics: {
    recordsHarvested: number;
    recordsUpdated: number;
    recordsFailed: number;
  };
}
```

## 🔍 Funcionalidades de Búsqueda

### Búsqueda Avanzada
```typescript
interface SearchQuery {
  query?: string;
  filters: {
    type?: DocumentType[];
    author?: string[];
    dateRange?: {
      from: Date;
      to: Date;
    };
    collection?: string[];
    language?: string[];
    hasFile?: boolean;
    license?: string[];
  };
  facets: string[];
  sort: {
    field: 'relevance' | 'date' | 'title' | 'author';
    order: 'asc' | 'desc';
  };
  pagination: {
    page: number;
    limit: number;
  };
}

interface SearchResults {
  items: Document[];
  facets: {
    [key: string]: FacetValue[];
  };
  total: number;
  page: number;
  totalPages: number;
  query: SearchQuery;
}
```

## 🔐 Autenticación y Autorización

### Roles y Permisos
```typescript
enum Role {
  ANONYMOUS = 'anonymous',
  REGISTERED = 'registered',
  SUBMITTER = 'submitter',
  REVIEWER = 'reviewer',
  EDITOR = 'editor',
  ADMIN = 'admin',
  SUPER_ADMIN = 'super_admin'
}

interface Permission {
  resource: string;
  action: 'read' | 'write' | 'delete' | 'admin';
  conditions?: PermissionCondition[];
}

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: Role[];
  permissions: Permission[];
  profile: UserProfile;
  preferences: UserPreferences;
}
```

## 📊 Estadísticas y Analytics

### Métricas del Repositorio
```typescript
interface RepositoryStatistics {
  totalItems: number;
  totalViews: number;
  totalDownloads: number;
  itemsByType: Record<DocumentType, number>;
  topItems: Document[];
  recentSubmissions: Document[];
  growthTrend: {
    period: 'day' | 'week' | 'month' | 'year';
    data: TimeSeriesData[];
  };
}

interface DocumentStatistics {
  views: number;
  downloads: number;
  citations?: number;
  altmetrics?: AltmetricsData;
  usage: {
    daily: TimeSeriesData[];
    monthly: TimeSeriesData[];
    geographical: GeoData[];
  };
}
```

## 🧪 Datos de Prueba (Mock Data)

### Generadores de Datos
```typescript
// Mock Data Generators
class MockDataGenerator {
  // Generar documentos de tesis
  generateThesis(count: number): Document[];
  
  // Generar libros
  generateBooks(count: number): Document[];
  
  // Generar autores
  generateAuthors(count: number): Author[];
  
  // Generar colecciones
  generateCollections(count: number): Collection[];
  
  // Generar comunidades
  generateCommunities(count: number): Community[];
  
  // Generar registros OAI-PMH
  generateOAIRecords(count: number): OAIRecord[];
  
  // Generar estadísticas
  generateStatistics(): RepositoryStatistics;
}

// Datos de ejemplo
const SAMPLE_DATA = {
  thesisTitles: [
    "Implementación de Algoritmos Cuánticos para Optimización Combinatoria",
    "Análisis de Redes Neuronales Profundas en Procesamiento de Lenguaje Natural",
    "Sostenibilidad Ambiental en Ciudades Inteligentes: Un Enfoque Holístico",
    "Blockchain y Contratos Inteligentes en el Sector Financiero",
    "Biomateriales Avanzados para Ingeniería de Tejidos"
  ],
  
  universities: [
    "Universidad Nacional de Ingeniería",
    "Universidad de San Marcos", 
    "Universidad Católica del Perú",
    "Universidad del Pacífico",
    "Universidad de Lima"
  ],
  
  departments: [
    "Ciencias de la Computación",
    "Ingeniería de Sistemas",
    "Ingeniería Industrial",
    "Matemáticas Aplicadas",
    "Física Teórica"
  ]
};
```

## 🚀 Fases de Implementación

### Fase 1: Fundación (Semana 1-2)
- [x] Configurar proyecto Next.js con TypeScript
- [ ] Instalar y configurar shadcn/ui
- [ ] Crear estructura de carpetas
- [ ] Configurar tema y colores
- [ ] Implementar layout base
- [ ] Crear componentes UI básicos

### Fase 2: Modelos y Mock Data (Semana 2-3)
- [ ] Definir interfaces TypeScript
- [ ] Crear generadores de mock data
- [ ] Implementar contextos y stores
- [ ] Configurar API routes mock

### Fase 3: Páginas Públicas (Semana 3-4)
- [ ] Home page con estadísticas
- [ ] Browse de comunidades/colecciones
- [ ] Página de búsqueda
- [ ] Detalle de documentos
- [ ] Perfil de autores

### Fase 4: OAI-PMH (Semana 4-5)
- [ ] Implementar endpoints OAI-PMH
- [ ] Crear parser de metadatos
- [ ] UI para harvesting
- [ ] Validación de protocolo

### Fase 5: Sistema de Envíos (Semana 5-6)
- [ ] Wizard de envío
- [ ] Validación de metadatos
- [ ] Upload de archivos
- [ ] Preview y confirmación

### Fase 6: Dashboard y Admin (Semana 6-7)
- [ ] Dashboard de usuario
- [ ] Panel de administración
- [ ] Gestión de workflows
- [ ] Configuración del sistema

### Fase 7: Búsqueda Avanzada (Semana 7-8)
- [ ] Motor de búsqueda
- [ ] Facetas y filtros
- [ ] Ordenamiento
- [ ] Exportación de resultados

### Fase 8: Optimización (Semana 8)
- [ ] Performance optimization
- [ ] Accesibilidad (WCAG 2.1)
- [ ] SEO
- [ ] Testing
- [ ] Documentación

## 🎯 Criterios de Éxito

### Funcionales
- ✅ Navegación intuitiva por comunidades y colecciones
- ✅ Búsqueda eficiente con facetas
- ✅ Protocolo OAI-PMH completamente funcional
- ✅ Workflow de envío paso a paso
- ✅ Sistema de permisos granular
- ✅ Estadísticas en tiempo real

### No Funcionales
- ✅ Tiempo de carga < 3 segundos
- ✅ Responsive design (mobile-first)
- ✅ Accesibilidad WCAG 2.1 AA
- ✅ Score de Lighthouse > 90
- ✅ TypeScript coverage > 95%
- ✅ Documentación completa

## 🛠️ Comandos de Desarrollo

```bash
# Desarrollo
npm run dev           # Iniciar servidor de desarrollo
npm run build        # Build de producción
npm run start        # Iniciar servidor de producción

# Testing
npm run test         # Ejecutar tests
npm run test:e2e     # Tests end-to-end
npm run test:coverage # Coverage report

# Linting y Formato
npm run lint         # Ejecutar ESLint
npm run format       # Formatear código con Prettier
npm run type-check   # Verificar tipos TypeScript

# Mock Data
npm run generate:mock # Generar datos de prueba
npm run seed:db      # Poblar base de datos mock

# OAI-PMH
npm run oai:validate # Validar implementación OAI-PMH
npm run oai:harvest  # Ejecutar harvesting manual
```

## 📚 Referencias y Recursos

### Documentación Técnica
- [DSpace Documentation](https://wiki.lyrasis.org/display/DSDOC7x)
- [OAI-PMH Protocol v2.0](http://www.openarchives.org/OAI/openarchivesprotocol.html)
- [Dublin Core Metadata](https://www.dublincore.org/specifications/dublin-core/)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Next.js Documentation](https://nextjs.org/docs)

### Repositorios de Referencia
- DSpace Demo: https://demo.dspace.org/
- EPrints: https://www.eprints.org/
- Islandora: https://islandora.ca/

### Estándares y Protocolos
- OAI-PMH 2.0 Specification
- Dublin Core Metadata Element Set
- METS (Metadata Encoding and Transmission Standard)
- SWORD Protocol for Deposit
- Handle System for Persistent Identifiers

## 🔧 Configuración Inicial del Proyecto

### Variables de Entorno (.env.local)
```env
# Application
NEXT_PUBLIC_APP_NAME="Yachaq Repository"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_DESCRIPTION="Repositorio Institucional de Documentos Académicos"

# OAI-PMH
NEXT_PUBLIC_OAI_REPOSITORY_NAME="Yachaq Institutional Repository"
NEXT_PUBLIC_OAI_BASE_URL="http://localhost:3000/oai/request"
NEXT_PUBLIC_OAI_ADMIN_EMAIL="admin@yachaq.edu"
NEXT_PUBLIC_OAI_EARLIEST_DATESTAMP="2024-01-01T00:00:00Z"

# Features
NEXT_PUBLIC_ENABLE_OAI_PMH="true"
NEXT_PUBLIC_ENABLE_STATISTICS="true"
NEXT_PUBLIC_ENABLE_SOCIAL_SHARING="true"

# Storage
NEXT_PUBLIC_MAX_FILE_SIZE="100MB"
NEXT_PUBLIC_ALLOWED_FILE_TYPES=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip"
```

---

**Última actualización**: 2025-01-22
**Versión**: 2.0.0
**Estado**: En Desarrollo