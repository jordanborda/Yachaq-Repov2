import { 
  DocumentSubmission, 
  SubmissionStep, 
  Document, 
  DublinCoreMetadata, 
  DocumentFile, 
  Collection, 
  Author, 
  License, 
  User 
} from '@/types'
import { mockData } from './mock-data'

export interface SubmissionData {
  // Step 1: Collection Selection
  selectedCollection?: Collection
  
  // Step 2: Basic Information
  title?: string
  abstract?: string
  type?: 'thesis' | 'book' | 'article' | 'report' | 'dataset'
  language?: string
  keywords?: string[]
  
  // Step 3: Authors and Contributors
  authors?: Author[]
  advisors?: Author[]
  contributors?: Author[]
  
  // Step 4: Publication Details
  publicationDate?: Date
  publisher?: string
  isbn?: string
  doi?: string
  
  // Step 5: File Upload
  files?: DocumentFile[]
  
  // Step 6: License and Rights
  selectedLicense?: License
  copyrightHolder?: string
  embargoDate?: Date
  embargoReason?: string
  
  // Step 7: Additional Metadata
  subjects?: string[]
  coverage?: string[]
  references?: string[]
  notes?: string
}

export const SUBMISSION_STEPS: SubmissionStep[] = [
  {
    id: 'collection',
    title: 'Seleccionar Colección',
    description: 'Elige la colección donde será publicado tu documento',
    order: 1,
    required: true,
    completed: false
  },
  {
    id: 'basic-info',
    title: 'Información Básica',
    description: 'Proporciona título, resumen y detalles básicos',
    order: 2,
    required: true,
    completed: false
  },
  {
    id: 'authors',
    title: 'Autores y Colaboradores',
    description: 'Agrega información de autores, asesores y colaboradores',
    order: 3,
    required: true,
    completed: false
  },
  {
    id: 'publication',
    title: 'Detalles de Publicación',
    description: 'Información de publicación, fechas e identificadores',
    order: 4,
    required: false,
    completed: false
  },
  {
    id: 'files',
    title: 'Subir Archivos',
    description: 'Sube el documento principal y archivos complementarios',
    order: 5,
    required: true,
    completed: false
  },
  {
    id: 'license',
    title: 'Licencia y Derechos',
    description: 'Selecciona la licencia y configura permisos de acceso',
    order: 6,
    required: true,
    completed: false
  },
  {
    id: 'metadata',
    title: 'Metadatos Adicionales',
    description: 'Agrega metadatos opcionales para mejorar la findabilidad',
    order: 7,
    required: false,
    completed: false
  },
  {
    id: 'review',
    title: 'Revisar y Enviar',
    description: 'Revisa toda la información antes del envío final',
    order: 8,
    required: true,
    completed: false
  }
]

export function createSubmission(user: User): DocumentSubmission {
  return {
    id: `submission_${Date.now()}`,
    document: {},
    currentStep: 'collection',
    steps: [...SUBMISSION_STEPS],
    submittedBy: user,
    createdAt: new Date(),
    updatedAt: new Date(),
    status: 'draft'
  }
}

export function updateSubmissionData(
  submission: DocumentSubmission, 
  stepId: string, 
  data: Partial<SubmissionData>
): DocumentSubmission {
  const updatedSubmission = {
    ...submission,
    document: { ...submission.document, ...data },
    updatedAt: new Date()
  }
  
  // Mark step as completed if it has required data
  const stepIndex = updatedSubmission.steps.findIndex(step => step.id === stepId)
  if (stepIndex !== -1) {
    updatedSubmission.steps[stepIndex].completed = validateStepData(stepId, data)
  }
  
  return updatedSubmission
}

export function validateStepData(stepId: string, data: Partial<SubmissionData>): boolean {
  switch (stepId) {
    case 'collection':
      return !!data.selectedCollection
      
    case 'basic-info':
      return !!(data.title && data.abstract && data.type && data.language)
      
    case 'authors':
      return !!(data.authors && data.authors.length > 0)
      
    case 'publication':
      return true // Optional step
      
    case 'files':
      return !!(data.files && data.files.length > 0)
      
    case 'license':
      return !!data.selectedLicense
      
    case 'metadata':
      return true // Optional step
      
    case 'review':
      return validateAllRequiredSteps(data)
      
    default:
      return false
  }
}

export function validateAllRequiredSteps(data: Partial<SubmissionData>): boolean {
  return !!(
    data.selectedCollection &&
    data.title &&
    data.abstract &&
    data.type &&
    data.language &&
    data.authors &&
    data.authors.length > 0 &&
    data.files &&
    data.files.length > 0 &&
    data.selectedLicense
  )
}

export function getNextStep(currentStepId: string): string | null {
  const currentIndex = SUBMISSION_STEPS.findIndex(step => step.id === currentStepId)
  if (currentIndex === -1 || currentIndex >= SUBMISSION_STEPS.length - 1) {
    return null
  }
  return SUBMISSION_STEPS[currentIndex + 1].id
}

export function getPreviousStep(currentStepId: string): string | null {
  const currentIndex = SUBMISSION_STEPS.findIndex(step => step.id === currentStepId)
  if (currentIndex <= 0) {
    return null
  }
  return SUBMISSION_STEPS[currentIndex - 1].id
}

export function getStepProgress(submission: DocumentSubmission): number {
  const completedSteps = submission.steps.filter(step => step.completed).length
  return Math.round((completedSteps / submission.steps.length) * 100)
}

export function convertSubmissionToDocument(submission: DocumentSubmission): Document {
  const data = submission.document as SubmissionData
  
  if (!validateAllRequiredSteps(data)) {
    throw new Error('Submission data is incomplete')
  }
  
  const metadata: DublinCoreMetadata = {
    title: [data.title!],
    creator: data.authors!.map(author => `${author.lastName}, ${author.firstName}`),
    subject: data.keywords || [],
    description: [data.abstract!],
    publisher: [data.publisher || data.selectedCollection!.name],
    contributor: data.contributors?.map(c => `${c.lastName}, ${c.firstName}`) || [],
    date: [data.publicationDate?.toISOString() || new Date().toISOString()],
    type: [data.type!],
    format: data.files!.map(f => f.mimeType),
    identifier: [
      `handle:${generateHandle()}`,
      ...(data.doi ? [`doi:${data.doi}`] : []),
      ...(data.isbn ? [`isbn:${data.isbn}`] : [])
    ],
    source: [],
    language: [data.language!],
    relation: data.references || [],
    coverage: data.coverage || [],
    rights: [data.selectedLicense!.name],
    abstract: [data.abstract!],
    dateSubmitted: [submission.createdAt.toISOString()],
    issued: [data.publicationDate?.toISOString() || new Date().toISOString()]
  }
  
  const document: Document = {
    id: `doc_${Date.now()}`,
    title: data.title!,
    abstract: data.abstract!,
    type: data.type!,
    language: data.language!,
    keywords: data.keywords || [],
    publicationDate: data.publicationDate || new Date(),
    submissionDate: submission.createdAt,
    uri: `https://repository.yachaq.edu/handle/${generateHandle()}`,
    handle: generateHandle(),
    metadata,
    files: data.files!,
    collections: [data.selectedCollection!],
    authors: data.authors!,
    advisors: data.advisors,
    statistics: {
      views: 0,
      downloads: 0,
      citations: 0
    },
    status: 'submitted',
    license: data.selectedLicense!,
    embargo: data.embargoDate ? {
      until: data.embargoDate,
      reason: data.embargoReason || '',
      liftAutomatically: true
    } : undefined
  }
  
  return document
}

function generateHandle(): string {
  const prefix = Math.floor(Math.random() * 999999).toString().padStart(6, '0')
  const suffix = Math.floor(Math.random() * 9999).toString().padStart(4, '0')
  return `${prefix}/${suffix}`
}

export async function submitDocumentForReview(submission: DocumentSubmission): Promise<{ success: boolean; documentId?: string; error?: string }> {
  try {
    // Validate submission
    if (!validateAllRequiredSteps(submission.document as SubmissionData)) {
      throw new Error('Submission data is incomplete')
    }
    
    // Convert to document
    const document = convertSubmissionToDocument(submission)
    
    // Add to mock data (in real app, this would save to database)
    mockData.documents.push(document)
    
    // Update statistics
    mockData.statistics.totalItems = mockData.documents.length
    
    return {
      success: true,
      documentId: document.id
    }
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error al enviar el documento'
    }
  }
}

export function getAvailableCollections(_userRole?: string): Collection[] {
  // In a real app, this would filter based on user permissions
  return mockData.collections.slice(0, 10)
}

export function getAvailableLicenses(): License[] {
  return [
    {
      id: 'cc-by-4.0',
      name: 'Creative Commons Attribution 4.0 International',
      url: 'https://creativecommons.org/licenses/by/4.0/',
      text: 'This work is licensed under a Creative Commons Attribution 4.0 International License. You are free to share and adapt the material as long as you provide appropriate credit.'
    },
    {
      id: 'cc-by-sa-4.0',
      name: 'Creative Commons Attribution-ShareAlike 4.0 International',
      url: 'https://creativecommons.org/licenses/by-sa/4.0/',
      text: 'This work is licensed under a Creative Commons Attribution-ShareAlike 4.0 International License. You must share adaptations under the same license.'
    },
    {
      id: 'cc-by-nc-4.0',
      name: 'Creative Commons Attribution-NonCommercial 4.0 International',
      url: 'https://creativecommons.org/licenses/by-nc/4.0/',
      text: 'This work is licensed under a Creative Commons Attribution-NonCommercial 4.0 International License. Commercial use is not permitted.'
    },
    {
      id: 'cc-by-nd-4.0',
      name: 'Creative Commons Attribution-NoDerivatives 4.0 International',
      url: 'https://creativecommons.org/licenses/by-nd/4.0/',
      text: 'This work is licensed under a Creative Commons Attribution-NoDerivatives 4.0 International License. No derivatives or adaptations are permitted.'
    },
    {
      id: 'all-rights-reserved',
      name: 'All Rights Reserved',
      url: '',
      text: 'All rights reserved. No part of this work may be reproduced or used without explicit permission from the copyright holder.'
    }
  ]
}

// Mock file upload function
export async function uploadFile(file: File): Promise<DocumentFile> {
  // Simulate upload delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  return {
    id: `file_${Date.now()}`,
    name: file.name,
    size: file.size,
    mimeType: file.type,
    checksum: `sha256_${Math.random().toString(36).substring(2)}`,
    url: `/api/files/${Math.random().toString(36).substring(2)}/${file.name}`,
    downloadCount: 0,
    createdAt: new Date()
  }
}

export function validateFileType(file: File): boolean {
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/zip',
    'text/plain',
    'image/jpeg',
    'image/png',
    'image/gif'
  ]
  
  return allowedTypes.includes(file.type)
}

export function validateFileSize(file: File, maxSizeMB: number = 100): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  return file.size <= maxSizeBytes
}