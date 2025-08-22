export type DocumentType = 'thesis' | 'book' | 'article' | 'report' | 'dataset';
export type DocumentStatus = 'draft' | 'submitted' | 'reviewing' | 'published' | 'archived';
export type Role = 'anonymous' | 'registered' | 'submitter' | 'reviewer' | 'editor' | 'admin' | 'super_admin';

export interface Author {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  orcid?: string;
  affiliation?: string;
  department?: string;
}

export interface DublinCoreMetadata {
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

export interface DocumentFile {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  checksum: string;
  url: string;
  downloadCount: number;
  createdAt: Date;
}

export interface License {
  id: string;
  name: string;
  url: string;
  text: string;
}

export interface EmbargoInfo {
  until: Date;
  reason: string;
  liftAutomatically: boolean;
}

export interface DocumentStatistics {
  views: number;
  downloads: number;
  citations?: number;
  lastViewed?: Date;
  lastDownloaded?: Date;
}

export interface CollectionPolicy {
  submissionGuidelines: string;
  reviewRequired: boolean;
  embargoAllowed: boolean;
  maxEmbargoMonths?: number;
}

export interface Collection {
  id: string;
  name: string;
  handle: string;
  description: string;
  parentCollection?: string;
  logo?: string;
  policy?: CollectionPolicy;
  itemCount: number;
}

export interface Community {
  id: string;
  name: string;
  handle: string;
  description: string;
  collections: Collection[];
  logo?: string;
  itemCount: number;
  createdAt: Date;
}

export interface Document {
  id: string;
  title: string;
  abstract: string;
  type: DocumentType;
  language: string;
  keywords: string[];
  publicationDate: Date;
  submissionDate: Date;
  uri: string;
  handle: string;
  metadata: DublinCoreMetadata;
  files: DocumentFile[];
  collections: Collection[];
  authors: Author[];
  advisors?: Author[];
  embargo?: EmbargoInfo;
  statistics: DocumentStatistics;
  status: DocumentStatus;
  license: License;
  thumbnail?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: Role[];
  affiliation?: string;
  department?: string;
  orcid?: string;
  createdAt: Date;
  lastLogin?: Date;
}

export interface SearchQuery {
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
    status?: DocumentStatus[];
  };
  facets?: string[];
  sort?: {
    field: 'relevance' | 'date' | 'title' | 'author' | 'views' | 'downloads';
    order: 'asc' | 'desc';
  };
  pagination?: {
    page: number;
    limit: number;
  };
}

export interface FacetValue {
  value: string;
  count: number;
  label: string;
}

export interface SearchFacet {
  field: string;
  label: string;
  values: FacetValue[];
}

export interface SearchResults {
  items: Document[];
  facets: Record<string, FacetValue[]>;
  total: number;
  page: number;
  totalPages: number;
  query: SearchQuery;
}

export interface SubmissionStep {
  id: string;
  title: string;
  description: string;
  order: number;
  required: boolean;
  completed: boolean;
}

export interface DocumentSubmission {
  id: string;
  document: Partial<Document>;
  currentStep: string;
  steps: SubmissionStep[];
  submittedBy: User;
  createdAt: Date;
  updatedAt: Date;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
}

export interface OAIIdentifyResponse {
  repositoryName: string;
  baseURL: string;
  protocolVersion: string;
  adminEmail: string[];
  earliestDatestamp: string;
  deletedRecord: 'no' | 'persistent' | 'transient';
  granularity: 'YYYY-MM-DD' | 'YYYY-MM-DDThh:mm:ssZ';
}

export interface OAIMetadataFormat {
  metadataPrefix: string;
  schema: string;
  metadataNamespace: string;
}

export interface OAISet {
  setSpec: string;
  setName: string;
  setDescription?: {
    dc?: DublinCoreMetadata;
  };
}

export interface OAIRecord {
  header: {
    identifier: string;
    datestamp: string;
    setSpec?: string[];
    status?: 'deleted';
  };
  metadata?: Record<string, unknown>;
  about?: Record<string, unknown>[];
}

export interface OAIListParams {
  metadataPrefix: string;
  from?: string;
  until?: string;
  set?: string;
  resumptionToken?: string;
}

export interface OAIError {
  code: 'badArgument' | 'badResumptionToken' | 'badVerb' | 'cannotDisseminateFormat' | 
        'idDoesNotExist' | 'noRecordsMatch' | 'noMetadataFormats' | 'noSetHierarchy';
  message: string;
}