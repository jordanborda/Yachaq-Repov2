'use client'

import React from 'react'
import { DocumentType } from '@/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X, Plus } from '@/lib/icons'

interface BasicInfoData {
  title?: string
  abstract?: string
  type?: DocumentType
  language?: string
  keywords?: string[]
}

interface BasicInfoStepProps {
  data: BasicInfoData
  onUpdate: (data: BasicInfoData) => void
}

export function BasicInfoStep({ data, onUpdate }: BasicInfoStepProps) {
  const [formData, setFormData] = React.useState<BasicInfoData>(data)
  const [keywords, setKeywords] = React.useState<string[]>(data.keywords || [])
  const [newKeyword, setNewKeyword] = React.useState('')

  React.useEffect(() => {
    onUpdate({ ...formData, keywords })
  }, [formData, keywords, onUpdate])

  const updateField = (field: keyof BasicInfoData, value: string | DocumentType) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const addKeyword = () => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords(prev => [...prev, newKeyword.trim()])
      setNewKeyword('')
    }
  }

  const removeKeyword = (keywordToRemove: string) => {
    setKeywords(prev => prev.filter(k => k !== keywordToRemove))
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Información Básica del Documento</h3>
        <p className="text-muted-foreground">
          Proporciona la información básica de tu documento incluyendo título, resumen y palabras clave.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-2 block">Título *</label>
          <Input
            placeholder="Ingresa el título completo del documento"
            value={formData.title || ''}
            onChange={(e) => updateField('title', e.target.value)}
          />
          <p className="text-sm text-muted-foreground mt-1">
            Ingresa un título descriptivo y específico para tu documento
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Tipo de Documento *</label>
            <Select 
              value={formData.type || ''}
              onValueChange={(value) => updateField('type', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona el tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="thesis">Tesis</SelectItem>
                <SelectItem value="book">Libro</SelectItem>
                <SelectItem value="article">Artículo</SelectItem>
                <SelectItem value="report">Informe</SelectItem>
                <SelectItem value="dataset">Dataset</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Idioma Principal *</label>
            <Select 
              value={formData.language || ''}
              onValueChange={(value) => updateField('language', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona el idioma" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="en">Inglés</SelectItem>
                <SelectItem value="fr">Francés</SelectItem>
                <SelectItem value="pt">Portugués</SelectItem>
                <SelectItem value="de">Alemán</SelectItem>
                <SelectItem value="it">Italiano</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Resumen *</label>
          <textarea
            className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Proporciona un resumen claro y conciso del contenido, metodología y principales conclusiones..."
            value={formData.abstract || ''}
            onChange={(e) => updateField('abstract', e.target.value)}
          />
          <p className="text-sm text-muted-foreground mt-1">
            Describe el contenido, metodología y principales hallazgos (mínimo 50 caracteres)
          </p>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Palabras Clave</label>
          <p className="text-sm text-muted-foreground mb-3">
            Agrega palabras clave que describan tu documento para mejorar su encontrabilidad
          </p>
          
          <div className="flex gap-2 mb-3">
            <Input
              placeholder="Ingresa una palabra clave"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addKeyword()
                }
              }}
            />
            <Button type="button" onClick={addKeyword} variant="outline">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {keywords.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {keywords.map((keyword, index) => (
                <Badge key={index} variant="secondary" className="gap-1">
                  {keyword}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => removeKeyword(keyword)}
                  />
                </Badge>
              ))}
            </div>
          )}
          
          {keywords.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No se han agregado palabras clave todavía
            </p>
          )}
        </div>

        {/* Preview */}
        {formData.title && (
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="text-sm font-medium mb-2">Vista Previa</h4>
            <div className="space-y-2">
              <h5 className="font-medium">{formData.title}</h5>
              {formData.type && (
                <Badge variant="outline">
                  {formData.type === 'thesis' ? 'Tesis' :
                   formData.type === 'book' ? 'Libro' :
                   formData.type === 'article' ? 'Artículo' :
                   formData.type === 'report' ? 'Informe' : 'Dataset'}
                </Badge>
              )}
              {formData.abstract && (
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {formData.abstract}
                </p>
              )}
              {keywords.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {keywords.slice(0, 5).map((keyword, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {keyword}
                    </Badge>
                  ))}
                  {keywords.length > 5 && (
                    <Badge variant="outline" className="text-xs">
                      +{keywords.length - 5} más
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}