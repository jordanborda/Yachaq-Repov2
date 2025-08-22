'use client'

import React from 'react'
import { Document } from '@/types'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Download, Eye, FileText, Users } from '@/lib/icons'
import Link from 'next/link'

interface DocumentCardProps {
  document: Document
  variant?: 'compact' | 'full' | 'list'
  showActions?: boolean
  showStatistics?: boolean
}

export function DocumentCard({ 
  document, 
  variant = 'compact', 
  showActions = true,
  showStatistics = false 
}: DocumentCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('es-ES').format(num)
  }

  const getTypeColor = (type: string): 'default' | 'secondary' | 'info' | 'warning' | 'success' => {
    switch(type) {
      case 'thesis': return 'default'
      case 'book': return 'secondary'
      case 'article': return 'info'
      case 'report': return 'warning'
      case 'dataset': return 'success'
      default: return 'outline'
    }
  }

  const getTypeLabel = (type: string) => {
    switch(type) {
      case 'thesis': return 'Tesis'
      case 'book': return 'Libro'
      case 'article': return 'Artículo'
      case 'report': return 'Informe'
      case 'dataset': return 'Dataset'
      default: return type
    }
  }

  if (variant === 'list') {
    return (
      <div className="flex items-start space-x-4 p-4 border-b hover:bg-muted/50 transition-colors">
        <div className="flex-1 min-w-0">
          <Link href={`/item/${document.id}`}>
            <h3 className="font-semibold text-lg hover:text-primary transition-colors line-clamp-2">
              {document.title}
            </h3>
          </Link>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {document.authors.map(a => `${a.firstName} ${a.lastName}`).join(', ')}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate(document.publicationDate)}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {document.abstract}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge variant={getTypeColor(document.type) }>
            {getTypeLabel(document.type)}
          </Badge>
          {showStatistics && (
            <div className="flex gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {formatNumber(document.statistics.views)}
              </span>
              <span className="flex items-center gap-1">
                <Download className="h-3 w-3" />
                {formatNumber(document.statistics.downloads)}
              </span>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant={getTypeColor(document.type) }>
            {getTypeLabel(document.type)}
          </Badge>
          {document.status === 'published' && (
            <Badge variant="success">Publicado</Badge>
          )}
        </div>
        <CardTitle className="line-clamp-2 text-lg">
          <Link href={`/item/${document.id}`} className="hover:text-primary transition-colors">
            {document.title}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-1">
          {document.authors.map(a => `${a.firstName} ${a.lastName}`).join(', ')}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {variant === 'full' && (
          <p className="text-sm text-muted-foreground line-clamp-3">
            {document.abstract}
          </p>
        )}
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formatDate(document.publicationDate)}
          </span>
          <span className="flex items-center gap-1">
            <FileText className="h-3 w-3" />
            {document.files.length} archivo{document.files.length !== 1 ? 's' : ''}
          </span>
        </div>

        {showStatistics && (
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {formatNumber(document.statistics.views)} vistas
            </span>
            <span className="flex items-center gap-1">
              <Download className="h-4 w-4" />
              {formatNumber(document.statistics.downloads)} descargas
            </span>
          </div>
        )}

        {document.keywords.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {document.keywords.slice(0, 3).map((keyword, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {keyword}
              </Badge>
            ))}
            {document.keywords.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{document.keywords.length - 3}
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      {showActions && (
        <CardFooter className="gap-2">
          <Button asChild variant="default" size="sm" className="flex-1">
            <Link href={`/item/${document.id}`}>
              Ver Detalles
            </Link>
          </Button>
          {document.files.length > 0 && !document.embargo && (
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  )
}