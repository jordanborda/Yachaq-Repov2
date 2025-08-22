'use client'

import React from 'react'
import { DocumentSubmission } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SubmissionData } from '@/lib/submission'
import { 
  FileText, 
  Users, 
  Calendar, 
  Globe, 
  Upload, 
  Shield, 
  AlertCircle,
  CheckCircle,
  Send
} from '@/lib/icons'

interface ReviewStepProps {
  submission: DocumentSubmission
  onSubmit: () => void
  isSubmitting: boolean
  error?: string
}

export function ReviewStep({ submission, onSubmit, isSubmitting, error }: ReviewStepProps) {
  const data = submission.document as SubmissionData

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Revisar y Enviar</h3>
        <p className="text-muted-foreground">
          Revisa toda la información antes de enviar tu documento para revisión.
        </p>
      </div>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Información Básica</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <h4 className="font-medium text-lg">{data.title}</h4>
            <div className="flex items-center space-x-4 mt-2">
              <Badge variant="outline">
                {data.type === 'thesis' ? 'Tesis' :
                 data.type === 'book' ? 'Libro' :
                 data.type === 'article' ? 'Artículo' :
                 data.type === 'report' ? 'Informe' : 'Dataset'}
              </Badge>
              <Badge variant="outline">
                <Globe className="h-3 w-3 mr-1" />
                {data.language === 'es' ? 'Español' :
                 data.language === 'en' ? 'Inglés' :
                 data.language === 'fr' ? 'Francés' : data.language?.toUpperCase()}
              </Badge>
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-sm text-muted-foreground mb-1">Resumen</h5>
            <p className="text-sm">{data.abstract}</p>
          </div>

          {data.keywords && data.keywords.length > 0 && (
            <div>
              <h5 className="font-medium text-sm text-muted-foreground mb-2">Palabras Clave</h5>
              <div className="flex flex-wrap gap-1">
                {data.keywords.map((keyword, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Authors */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Autores y Colaboradores</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.authors && data.authors.length > 0 && (
            <div>
              <h5 className="font-medium text-sm text-muted-foreground mb-2">
                Autores ({data.authors.length})
              </h5>
              <div className="space-y-2">
                {data.authors.map(author => (
                  <div key={author.id} className="text-sm">
                    <span className="font-medium">{author.firstName} {author.lastName}</span>
                    {author.affiliation && (
                      <span className="text-muted-foreground"> - {author.affiliation}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.advisors && data.advisors.length > 0 && (
            <div>
              <h5 className="font-medium text-sm text-muted-foreground mb-2">
                Asesores ({data.advisors.length})
              </h5>
              <div className="space-y-2">
                {data.advisors.map(advisor => (
                  <div key={advisor.id} className="text-sm">
                    <span className="font-medium">{advisor.firstName} {advisor.lastName}</span>
                    {advisor.affiliation && (
                      <span className="text-muted-foreground"> - {advisor.affiliation}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Collection and Publication */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Colección</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">{data.selectedCollection?.name}</p>
            <p className="text-sm text-muted-foreground">{data.selectedCollection?.description}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Publicación</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.publicationDate && (
              <div className="text-sm">
                <span className="font-medium">Fecha: </span>
                {formatDate(data.publicationDate)}
              </div>
            )}
            {data.publisher && (
              <div className="text-sm">
                <span className="font-medium">Editorial: </span>
                {data.publisher}
              </div>
            )}
            {data.doi && (
              <div className="text-sm">
                <span className="font-medium">DOI: </span>
                {data.doi}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Files */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Upload className="h-4 w-4" />
            <span>Archivos ({data.files?.length || 0})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.files && data.files.length > 0 ? (
            <div className="space-y-2">
              {data.files.map(file => (
                <div key={file.id} className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <p className="font-medium text-sm">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(file.size)} • {file.mimeType}
                    </p>
                  </div>
                  <Badge variant="success" className="text-xs">Subido</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No se han subido archivos</p>
          )}
        </CardContent>
      </Card>

      {/* License */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span>Licencia y Derechos</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div>
            <span className="font-medium">Licencia: </span>
            {data.selectedLicense?.name}
          </div>
          {data.copyrightHolder && (
            <div>
              <span className="font-medium">Titular: </span>
              {data.copyrightHolder}
            </div>
          )}
          {data.embargoDate && (
            <div>
              <span className="font-medium">Embargo hasta: </span>
              {formatDate(data.embargoDate)}
              {data.embargoReason && (
                <span className="text-muted-foreground"> ({data.embargoReason})</span>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <span className="text-sm font-medium text-red-800">{error}</span>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2 text-green-600">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Documento listo para envío</span>
            </div>
            
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Al hacer clic en &quot;Enviar para Revisión&quot;, tu documento será enviado al equipo editorial 
              para su revisión. Recibirás notificaciones sobre el estado del proceso.
            </p>

            <Button 
              onClick={onSubmit}
              disabled={isSubmitting}
              size="lg"
              className="bg-green-600 hover:bg-green-700"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Enviar para Revisión
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}