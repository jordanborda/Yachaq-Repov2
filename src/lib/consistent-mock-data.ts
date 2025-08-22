// Consistent mock data for SSR/Client hydration
import { Community, DocumentType } from '@/types'

// Fixed data to prevent hydration mismatches
export const FIXED_COMMUNITIES: Community[] = [
  {
    id: "comm_001",
    name: "Facultad de Ingeniería",
    handle: "facultad-ingenieria",
    description: "Comunidad académica dedicada a la preservación y difusión del conocimiento científico y académico.",
    itemCount: 1250,
    collections: []
  },
  {
    id: "comm_002",
    name: "Facultad de Medicina",
    handle: "facultad-medicina", 
    description: "Comunidad académica dedicada a la preservación y difusión del conocimiento científico y académico.",
    itemCount: 890,
    collections: []
  },
  {
    id: "comm_003",
    name: "Escuela de Posgrado",
    handle: "escuela-posgrado",
    description: "Comunidad académica dedicada a la preservación y difusión del conocimiento científico y académico.",
    itemCount: 650,
    collections: []
  },
  {
    id: "comm_004", 
    name: "Instituto de Investigación",
    handle: "instituto-investigacion",
    description: "Comunidad académica dedicada a la preservación y difusión del conocimiento científico y académico.",
    itemCount: 320,
    collections: []
  }
]

export const FIXED_ITEM_COUNTS_BY_TYPE: Record<DocumentType, number> = {
  thesis: 1250,
  book: 890, 
  article: 2100,
  report: 320,
  dataset: 150
}

// Function to get consistent statistics
export function getConsistentStats() {
  return {
    totalItems: 4710,
    totalViews: 468387,
    totalDownloads: 125420,
    communities: FIXED_COMMUNITIES,
    itemsByType: FIXED_ITEM_COUNTS_BY_TYPE
  }
}