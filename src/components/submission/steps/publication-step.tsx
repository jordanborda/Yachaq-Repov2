'use client'

import React from 'react'
import { Input } from '@/components/ui/input'

interface PublicationData {
  publicationDate?: Date
  publisher?: string
  isbn?: string
  doi?: string
}

interface PublicationStepProps {
  data: PublicationData
  onUpdate: (data: PublicationData) => void
}

export function PublicationStep({ data, onUpdate }: PublicationStepProps) {
  const [formData, setFormData] = React.useState<PublicationData>({
    publicationDate: data.publicationDate,
    publisher: data.publisher || '',
    isbn: data.isbn || '',
    doi: data.doi || ''
  })

  React.useEffect(() => {
    onUpdate(formData)
  }, [formData, onUpdate])

  const handleChange = (field: keyof PublicationData, value: string | Date | undefined) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Detalles de Publicación</h3>
        <p className="text-muted-foreground">
          Información adicional sobre la publicación (opcional).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Fecha de Publicación</label>
          <Input
            type="date"
            value={formData.publicationDate ? formData.publicationDate.toISOString().split('T')[0] : ''}
            onChange={(e) => handleChange('publicationDate', e.target.value ? new Date(e.target.value) : undefined)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Editorial</label>
          <Input 
            placeholder="Editorial Universidad" 
            value={formData.publisher || ''}
            onChange={(e) => handleChange('publisher', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">ISBN</label>
          <Input 
            placeholder="978-3-16-148410-0" 
            value={formData.isbn || ''}
            onChange={(e) => handleChange('isbn', e.target.value)}
          />
          <p className="text-xs text-muted-foreground">Número Internacional Estándar del Libro</p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">DOI</label>
          <Input 
            placeholder="10.1000/182" 
            value={formData.doi || ''}
            onChange={(e) => handleChange('doi', e.target.value)}
          />
          <p className="text-xs text-muted-foreground">Identificador de Objeto Digital</p>
        </div>
      </div>
    </div>
  )
}