'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { SearchQuery, SearchResults, DocumentType } from '@/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Search, 
  X, 
  SlidersHorizontal,
  ArrowUpDown,
  ChevronDown,
  ChevronUp
} from '@/lib/icons'
import { performSearch } from '@/lib/search'
import { DocumentCard } from './document-card'

interface SearchInterfaceProps {
  initialQuery?: string
  onResults?: (results: SearchResults) => void
}

export function SearchInterface({ initialQuery = '', onResults }: SearchInterfaceProps) {
  const [query, setQuery] = useState<SearchQuery>({
    query: initialQuery,
    filters: {},
    sort: { field: 'relevance', order: 'desc' },
    pagination: { page: 1, limit: 20 }
  })
  
  const [results, setResults] = useState<SearchResults | null>(null)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [expandedFacets, setExpandedFacets] = useState<Record<string, boolean>>({
    type: true,
    language: false,
    author: false,
    collection: false,
    year: false
  })

  const handleSearch = useCallback(async () => {
    setIsLoading(true)
    try {
      const searchResults = performSearch(query)
      setResults(searchResults)
      onResults?.(searchResults)
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsLoading(false)
    }
  }, [query, onResults])

  useEffect(() => {
    if (query.query || Object.keys(query.filters).length > 0) {
      handleSearch()
    }
  }, [query, handleSearch])

  const updateQuery = (updates: Partial<SearchQuery>) => {
    setQuery(prev => ({
      ...prev,
      ...updates,
      pagination: { ...prev.pagination, page: 1 }
    }))
  }

  const updateFilters = (filterUpdates: Partial<SearchQuery['filters']>) => {
    setQuery(prev => ({
      ...prev,
      filters: { ...prev.filters, ...filterUpdates },
      pagination: { ...prev.pagination, page: 1 }
    }))
  }

  const clearFilter = (filterKey: keyof SearchQuery['filters']) => {
    const newFilters = { ...query.filters }
    delete newFilters[filterKey]
    setQuery(prev => ({
      ...prev,
      filters: newFilters,
      pagination: { ...prev.pagination, page: 1 }
    }))
  }

  const clearAllFilters = () => {
    setQuery(prev => ({
      ...prev,
      filters: {},
      pagination: { ...prev.pagination, page: 1 }
    }))
  }

  const toggleFacet = (facetKey: string) => {
    setExpandedFacets(prev => ({
      ...prev,
      [facetKey]: !prev[facetKey]
    }))
  }

  const handleFacetSelect = (facetType: string, value: string, checked: boolean) => {
    const currentValues = query.filters[facetType as keyof SearchQuery['filters']] as string[] || []
    
    let newValues: string[]
    if (checked) {
      newValues = [...currentValues, value]
    } else {
      newValues = currentValues.filter(v => v !== value)
    }
    
    updateFilters({
      [facetType]: newValues.length > 0 ? newValues : undefined
    })
  }

  const handlePageChange = (page: number) => {
    setQuery(prev => ({
      ...prev,
      pagination: { ...prev.pagination, page }
    }))
  }

  const activeFiltersCount = Object.values(query.filters).filter(v => 
    Array.isArray(v) ? v.length > 0 : v !== undefined
  ).length

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Buscar documentos, autores, palabras clave..."
              value={query.query || ''}
              onChange={(e) => updateQuery({ query: e.target.value })}
              className="pl-10"
            />
          </div>
          <Button onClick={handleSearch} disabled={isLoading}>
            <Search className="h-4 w-4 mr-2" />
            Buscar
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Avanzada
          </Button>
        </div>

        {/* Advanced Search */}
        {showAdvanced && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Búsqueda Avanzada</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Tipo de Documento</label>
                  <Select 
                    value={query.filters.type?.[0] || ''} 
                    onValueChange={(value) => updateFilters({ type: value ? [value as DocumentType] : undefined })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Todos los tipos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Todos los tipos</SelectItem>
                      <SelectItem value="thesis">Tesis</SelectItem>
                      <SelectItem value="book">Libros</SelectItem>
                      <SelectItem value="article">Artículos</SelectItem>
                      <SelectItem value="report">Informes</SelectItem>
                      <SelectItem value="dataset">Datasets</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Idioma</label>
                  <Select 
                    value={query.filters.language?.[0] || ''} 
                    onValueChange={(value) => updateFilters({ language: value ? [value] : undefined })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Todos los idiomas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Todos los idiomas</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="en">Inglés</SelectItem>
                      <SelectItem value="fr">Francés</SelectItem>
                      <SelectItem value="pt">Portugués</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Ordenar por</label>
                  <Select 
                    value={`${query.sort?.field}-${query.sort?.order}`} 
                    onValueChange={(value) => {
                      const [field, order] = value.split('-')
                      updateQuery({ 
                        sort: { 
                          field: field as SearchQuery['sort']['field'], 
                          order: order as 'asc' | 'desc' 
                        } 
                      })
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance-desc">Más relevantes</SelectItem>
                      <SelectItem value="date-desc">Más recientes</SelectItem>
                      <SelectItem value="date-asc">Más antiguos</SelectItem>
                      <SelectItem value="title-asc">Título A-Z</SelectItem>
                      <SelectItem value="title-desc">Título Z-A</SelectItem>
                      <SelectItem value="views-desc">Más vistos</SelectItem>
                      <SelectItem value="downloads-desc">Más descargados</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Autor</label>
                  <Input
                    placeholder="Nombre del autor"
                    value={query.filters.author?.[0] || ''}
                    onChange={(e) => updateFilters({ author: e.target.value ? [e.target.value] : undefined })}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Rango de Fechas</label>
                  <div className="flex gap-2">
                    <Input
                      type="date"
                      value={query.filters.dateRange?.from?.toISOString().split('T')[0] || ''}
                      onChange={(e) => {
                        const from = e.target.value ? new Date(e.target.value) : undefined
                        updateFilters({
                          dateRange: from ? { 
                            from, 
                            to: query.filters.dateRange?.to || new Date() 
                          } : undefined
                        })
                      }}
                    />
                    <Input
                      type="date"
                      value={query.filters.dateRange?.to?.toISOString().split('T')[0] || ''}
                      onChange={(e) => {
                        const to = e.target.value ? new Date(e.target.value) : undefined
                        updateFilters({
                          dateRange: to ? { 
                            from: query.filters.dateRange?.from || new Date('2020-01-01'), 
                            to 
                          } : undefined
                        })
                      }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-muted-foreground">Filtros activos:</span>
            {query.filters.type?.map(type => (
              <Badge key={type} variant="secondary" className="gap-1">
                Tipo: {type}
                <X 
                  className="h-3 w-3 cursor-pointer" 
                  onClick={() => clearFilter('type')}
                />
              </Badge>
            ))}
            {query.filters.language?.map(lang => (
              <Badge key={lang} variant="secondary" className="gap-1">
                Idioma: {lang}
                <X 
                  className="h-3 w-3 cursor-pointer" 
                  onClick={() => clearFilter('language')}
                />
              </Badge>
            ))}
            {query.filters.author?.map(author => (
              <Badge key={author} variant="secondary" className="gap-1">
                Autor: {author}
                <X 
                  className="h-3 w-3 cursor-pointer" 
                  onClick={() => clearFilter('author')}
                />
              </Badge>
            ))}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearAllFilters}
              className="text-muted-foreground"
            >
              <X className="h-3 w-3 mr-1" />
              Limpiar todo
            </Button>
          </div>
        )}
      </div>

      {/* Results */}
      {results && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Facets Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="font-semibold text-lg">Refinar Búsqueda</h3>
            
            {Object.entries(results.facets).map(([facetKey, facetValues]) => (
              <Card key={facetKey}>
                <CardHeader 
                  className="pb-3 cursor-pointer"
                  onClick={() => toggleFacet(facetKey)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">
                      {facetKey === 'type' ? 'Tipo de Documento' :
                       facetKey === 'language' ? 'Idioma' :
                       facetKey === 'author' ? 'Autor' :
                       facetKey === 'collection' ? 'Colección' :
                       facetKey === 'year' ? 'Año' :
                       facetKey === 'license' ? 'Licencia' : facetKey}
                    </CardTitle>
                    {expandedFacets[facetKey] ? 
                      <ChevronUp className="h-4 w-4" /> : 
                      <ChevronDown className="h-4 w-4" />
                    }
                  </div>
                </CardHeader>
                {expandedFacets[facetKey] && (
                  <CardContent className="pt-0 space-y-2">
                    {facetValues.slice(0, 10).map((facet) => (
                      <div key={facet.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${facetKey}-${facet.value}`}
                          checked={query.filters[facetKey as keyof SearchQuery['filters']]?.includes?.(facet.value) || false}
                          onCheckedChange={(checked) => handleFacetSelect(facetKey, facet.value, !!checked)}
                        />
                        <label 
                          htmlFor={`${facetKey}-${facet.value}`}
                          className="text-sm flex-1 cursor-pointer"
                        >
                          {facet.label}
                        </label>
                        <span className="text-xs text-muted-foreground">
                          {facet.count}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {/* Results List */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                {results.total} resultado{results.total !== 1 ? 's' : ''} encontrado{results.total !== 1 ? 's' : ''}
                {query.query && ` para "${query.query}"`}
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4" />
                <Select 
                  value={`${query.sort?.field}-${query.sort?.order}`} 
                  onValueChange={(value) => {
                    const [field, order] = value.split('-')
                    updateQuery({ 
                      sort: { 
                        field: field as SearchQuery['sort']['field'], 
                        order: order as 'asc' | 'desc' 
                      } 
                    })
                  }}
                >
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance-desc">Más relevantes</SelectItem>
                    <SelectItem value="date-desc">Más recientes</SelectItem>
                    <SelectItem value="date-asc">Más antiguos</SelectItem>
                    <SelectItem value="title-asc">Título A-Z</SelectItem>
                    <SelectItem value="views-desc">Más vistos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-32 bg-muted rounded-lg"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {results.items.map(document => (
                  <DocumentCard
                    key={document.id}
                    document={document}
                    variant="list"
                    showStatistics={true}
                    showActions={true}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {results.totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={results.page <= 1}
                  onClick={() => handlePageChange(results.page - 1)}
                >
                  Anterior
                </Button>
                
                {[...Array(Math.min(5, results.totalPages))].map((_, i) => {
                  const pageNum = i + 1
                  return (
                    <Button
                      key={pageNum}
                      variant={results.page === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => handlePageChange(pageNum)}
                    >
                      {pageNum}
                    </Button>
                  )
                })}
                
                <Button
                  variant="outline"
                  size="sm"
                  disabled={results.page >= results.totalPages}
                  onClick={() => handlePageChange(results.page + 1)}
                >
                  Siguiente
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}