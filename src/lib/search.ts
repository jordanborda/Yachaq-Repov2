import { Document, SearchQuery, SearchResults, FacetValue, DocumentType } from '@/types'
import { mockData } from './mock-data'

export function performSearch(query: SearchQuery): SearchResults {
  let filteredDocuments = [...mockData.documents]
  
  // Apply text search
  if (query.query && query.query.trim()) {
    const searchTerm = query.query.toLowerCase().trim()
    filteredDocuments = filteredDocuments.filter(doc => 
      doc.title.toLowerCase().includes(searchTerm) ||
      doc.abstract.toLowerCase().includes(searchTerm) ||
      doc.authors.some(author => 
        `${author.firstName} ${author.lastName}`.toLowerCase().includes(searchTerm)
      ) ||
      doc.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm))
    )
  }

  // Apply type filter
  if (query.filters.type && query.filters.type.length > 0) {
    filteredDocuments = filteredDocuments.filter(doc => 
      query.filters.type!.includes(doc.type)
    )
  }

  // Apply author filter
  if (query.filters.author && query.filters.author.length > 0) {
    filteredDocuments = filteredDocuments.filter(doc =>
      doc.authors.some(author =>
        query.filters.author!.some(filterAuthor =>
          `${author.firstName} ${author.lastName}`.toLowerCase().includes(filterAuthor.toLowerCase())
        )
      )
    )
  }

  // Apply date range filter
  if (query.filters.dateRange) {
    const { from, to } = query.filters.dateRange
    filteredDocuments = filteredDocuments.filter(doc => {
      const docDate = new Date(doc.publicationDate)
      return docDate >= from && docDate <= to
    })
  }

  // Apply collection filter
  if (query.filters.collection && query.filters.collection.length > 0) {
    filteredDocuments = filteredDocuments.filter(doc =>
      doc.collections.some(collection =>
        query.filters.collection!.includes(collection.id)
      )
    )
  }

  // Apply language filter
  if (query.filters.language && query.filters.language.length > 0) {
    filteredDocuments = filteredDocuments.filter(doc =>
      query.filters.language!.includes(doc.language)
    )
  }

  // Apply has file filter
  if (query.filters.hasFile !== undefined) {
    filteredDocuments = filteredDocuments.filter(doc =>
      query.filters.hasFile ? doc.files.length > 0 : doc.files.length === 0
    )
  }

  // Apply status filter
  if (query.filters.status && query.filters.status.length > 0) {
    filteredDocuments = filteredDocuments.filter(doc =>
      query.filters.status!.includes(doc.status)
    )
  }

  // Apply license filter
  if (query.filters.license && query.filters.license.length > 0) {
    filteredDocuments = filteredDocuments.filter(doc =>
      query.filters.license!.includes(doc.license.id)
    )
  }

  // Sort results
  if (query.sort) {
    filteredDocuments.sort((a, b) => {
      let comparison = 0
      
      switch (query.sort!.field) {
        case 'title':
          comparison = a.title.localeCompare(b.title)
          break
        case 'date':
          comparison = new Date(a.publicationDate).getTime() - new Date(b.publicationDate).getTime()
          break
        case 'author':
          const authorA = a.authors[0] ? `${a.authors[0].lastName}, ${a.authors[0].firstName}` : ''
          const authorB = b.authors[0] ? `${b.authors[0].lastName}, ${b.authors[0].firstName}` : ''
          comparison = authorA.localeCompare(authorB)
          break
        case 'views':
          comparison = a.statistics.views - b.statistics.views
          break
        case 'downloads':
          comparison = a.statistics.downloads - b.statistics.downloads
          break
        case 'relevance':
        default:
          // For relevance, we could implement a scoring algorithm
          // For now, we'll sort by views as a proxy for relevance
          comparison = b.statistics.views - a.statistics.views
          break
      }
      
      return query.sort!.order === 'desc' ? -comparison : comparison
    })
  }

  // Calculate facets
  const facets = calculateFacets(filteredDocuments)

  // Apply pagination
  const page = query.pagination?.page || 1
  const limit = query.pagination?.limit || 20
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedResults = filteredDocuments.slice(startIndex, endIndex)

  return {
    items: paginatedResults,
    facets,
    total: filteredDocuments.length,
    page,
    totalPages: Math.ceil(filteredDocuments.length / limit),
    query
  }
}

function calculateFacets(documents: Document[]): Record<string, FacetValue[]> {
  const facets: Record<string, FacetValue[]> = {}

  // Type facets
  const typeCounts: Record<string, number> = {}
  documents.forEach(doc => {
    typeCounts[doc.type] = (typeCounts[doc.type] || 0) + 1
  })
  facets.type = Object.entries(typeCounts).map(([type, count]) => ({
    value: type,
    count,
    label: getTypeLabel(type as DocumentType)
  })).sort((a, b) => b.count - a.count)

  // Language facets
  const languageCounts: Record<string, number> = {}
  documents.forEach(doc => {
    languageCounts[doc.language] = (languageCounts[doc.language] || 0) + 1
  })
  facets.language = Object.entries(languageCounts).map(([lang, count]) => ({
    value: lang,
    count,
    label: getLanguageLabel(lang)
  })).sort((a, b) => b.count - a.count)

  // Author facets (top 20 authors)
  const authorCounts: Record<string, number> = {}
  documents.forEach(doc => {
    doc.authors.forEach(author => {
      const authorName = `${author.firstName} ${author.lastName}`
      authorCounts[authorName] = (authorCounts[authorName] || 0) + 1
    })
  })
  facets.author = Object.entries(authorCounts)
    .map(([author, count]) => ({
      value: author,
      count,
      label: author
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20)

  // Collection facets
  const collectionCounts: Record<string, { count: number, name: string }> = {}
  documents.forEach(doc => {
    doc.collections.forEach(collection => {
      if (!collectionCounts[collection.id]) {
        collectionCounts[collection.id] = { count: 0, name: collection.name }
      }
      collectionCounts[collection.id].count++
    })
  })
  facets.collection = Object.entries(collectionCounts).map(([id, data]) => ({
    value: id,
    count: data.count,
    label: data.name
  })).sort((a, b) => b.count - a.count)

  // Year facets (publication year)
  const yearCounts: Record<string, number> = {}
  documents.forEach(doc => {
    const year = new Date(doc.publicationDate).getFullYear().toString()
    yearCounts[year] = (yearCounts[year] || 0) + 1
  })
  facets.year = Object.entries(yearCounts).map(([year, count]) => ({
    value: year,
    count,
    label: year
  })).sort((a, b) => parseInt(b.value) - parseInt(a.value))

  // License facets
  const licenseCounts: Record<string, { count: number, name: string }> = {}
  documents.forEach(doc => {
    if (!licenseCounts[doc.license.id]) {
      licenseCounts[doc.license.id] = { count: 0, name: doc.license.name }
    }
    licenseCounts[doc.license.id].count++
  })
  facets.license = Object.entries(licenseCounts).map(([id, data]) => ({
    value: id,
    count: data.count,
    label: data.name
  })).sort((a, b) => b.count - a.count)

  return facets
}

function getTypeLabel(type: DocumentType): string {
  switch (type) {
    case 'thesis': return 'Tesis'
    case 'book': return 'Libros'
    case 'article': return 'Artículos'
    case 'report': return 'Informes'
    case 'dataset': return 'Datasets'
    default: return type
  }
}

function getLanguageLabel(lang: string): string {
  switch (lang) {
    case 'es': return 'Español'
    case 'en': return 'Inglés'
    case 'fr': return 'Francés'
    case 'pt': return 'Portugués'
    case 'de': return 'Alemán'
    default: return lang.toUpperCase()
  }
}

export function getSearchSuggestions(query: string): string[] {
  if (!query || query.length < 2) return []
  
  const suggestions = new Set<string>()
  const searchTerm = query.toLowerCase()
  
  // Add title suggestions
  mockData.documents.forEach(doc => {
    const words = doc.title.toLowerCase().split(' ')
    words.forEach(word => {
      if (word.includes(searchTerm) && word.length > 2) {
        suggestions.add(word)
      }
    })
  })
  
  // Add keyword suggestions
  mockData.documents.forEach(doc => {
    doc.keywords.forEach(keyword => {
      if (keyword.toLowerCase().includes(searchTerm)) {
        suggestions.add(keyword)
      }
    })
  })
  
  // Add author suggestions
  mockData.documents.forEach(doc => {
    doc.authors.forEach(author => {
      const fullName = `${author.firstName} ${author.lastName}`.toLowerCase()
      if (fullName.includes(searchTerm)) {
        suggestions.add(`${author.firstName} ${author.lastName}`)
      }
    })
  })
  
  return Array.from(suggestions).slice(0, 10)
}