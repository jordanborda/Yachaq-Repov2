'use client'

import React from 'react'
import { License } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { getAvailableLicenses } from '@/lib/submission'
import { ExternalLink, Shield, Calendar } from '@/lib/icons'

interface LicenseData {
  selectedLicense?: License
  copyrightHolder?: string
  embargoDate?: Date
  embargoReason?: string
}

interface LicenseStepProps {
  data: LicenseData
  onUpdate: (data: LicenseData) => void
}

export function LicenseStep({ data, onUpdate }: LicenseStepProps) {
  const [selectedLicense, setSelectedLicense] = React.useState<License | undefined>(data.selectedLicense)
  const [formData, setFormData] = React.useState({
    copyrightHolder: data.copyrightHolder || '',
    embargoDate: data.embargoDate,
    embargoReason: data.embargoReason || ''
  })
  const licenses = getAvailableLicenses()

  React.useEffect(() => {
    onUpdate({
      ...formData,
      selectedLicense
    })
  }, [formData, selectedLicense, onUpdate])

  const handleLicenseSelect = (license: License) => {
    setSelectedLicense(license)
  }

  const handleChange = (field: string, value: string | Date | undefined) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Licencia y Derechos</h3>
        <p className="text-muted-foreground">
          Selecciona la licencia bajo la cual se publicará tu documento y configura opciones de acceso.
        </p>
      </div>

      {/* License Selection */}
      <div>
        <h4 className="text-md font-medium mb-4">Seleccionar Licencia *</h4>
        <div className="grid grid-cols-1 gap-4">
          {licenses.map(license => (
            <Card 
              key={license.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedLicense?.id === license.id ? 'ring-2 ring-primary bg-primary/5' : ''
              }`}
              onClick={() => handleLicenseSelect(license)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <CardTitle className="text-base">{license.name}</CardTitle>
                  </div>
                  {selectedLicense?.id === license.id && (
                    <Badge variant="default" className="text-xs">Seleccionada</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-3">
                  {license.text}
                </CardDescription>
                
                {license.url && (
                  <a 
                    href={license.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-primary hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Ver licencia completa
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Additional Options */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Titular de Derechos de Autor</label>
          <Input 
            placeholder="Nombre del titular de los derechos"
            value={formData.copyrightHolder}
            onChange={(e) => handleChange('copyrightHolder', e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Nombre de la persona o institución que posee los derechos de autor
          </p>
        </div>

        {/* Embargo Options */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Opciones de Embargo</span>
            </CardTitle>
            <CardDescription>
              Configura un período de embargo si el documento no debe ser accesible inmediatamente
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Fecha de Levantamiento del Embargo</label>
              <Input
                type="date"
                value={formData.embargoDate ? formData.embargoDate.toISOString().split('T')[0] : ''}
                onChange={(e) => handleChange('embargoDate', e.target.value ? new Date(e.target.value) : undefined)}
              />
              <p className="text-xs text-muted-foreground">
                Fecha en la que el documento estará disponible públicamente
              </p>
            </div>

            {formData.embargoDate && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Razón del Embargo</label>
                <Input 
                  placeholder="Ej: Pendiente de publicación en revista"
                  value={formData.embargoReason}
                  onChange={(e) => handleChange('embargoReason', e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Explica brevemente por qué se requiere el embargo
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Validation */}
      {!selectedLicense && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="text-sm font-medium text-yellow-800">
              Selecciona una licencia para continuar
            </span>
          </div>
        </div>
      )}

      {selectedLicense && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-green-800">
              Licencia seleccionada: {selectedLicense.name}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}