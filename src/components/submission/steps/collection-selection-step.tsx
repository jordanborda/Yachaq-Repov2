'use client'

import React from 'react'
import { Collection } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getAvailableCollections } from '@/lib/submission'
import { Database, FileText } from '@/lib/icons'

interface CollectionSelectionStepProps {
  selectedCollection?: Collection
  onUpdate: (collection: Collection) => void
}

export function CollectionSelectionStep({ selectedCollection, onUpdate }: CollectionSelectionStepProps) {
  const collections = getAvailableCollections()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Selecciona una Colección</h3>
        <p className="text-muted-foreground">
          Elige la colección más apropiada para tu documento. Cada colección tiene sus propias 
          políticas de envío y revisión.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {collections.map(collection => (
          <Card 
            key={collection.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedCollection?.id === collection.id ? 'ring-2 ring-primary bg-primary/5' : ''
            }`}
            onClick={() => onUpdate(collection)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <Database className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{collection.name}</CardTitle>
                </div>
                {selectedCollection?.id === collection.id && (
                  <Badge variant="default" className="text-xs">Seleccionada</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-3">
                {collection.description}
              </CardDescription>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <FileText className="h-3 w-3" />
                  <span>{collection.itemCount} documento{collection.itemCount !== 1 ? 's' : ''}</span>
                </div>
                
                {collection.policy && (
                  <div className="flex space-x-1">
                    {collection.policy.reviewRequired && (
                      <Badge variant="outline" className="text-xs">Revisión</Badge>
                    )}
                    {collection.policy.embargoAllowed && (
                      <Badge variant="outline" className="text-xs">Embargo</Badge>
                    )}
                  </div>
                )}
              </div>

              {collection.policy && selectedCollection?.id === collection.id && (
                <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                  <h4 className="text-sm font-medium mb-2">Políticas de la Colección</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {collection.policy.reviewRequired && (
                      <li>• Requiere revisión por pares antes de la publicación</li>
                    )}
                    {collection.policy.embargoAllowed && (
                      <li>• Permite períodos de embargo hasta {collection.policy.maxEmbargoMonths} meses</li>
                    )}
                    <li>• {collection.policy.submissionGuidelines}</li>
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedCollection && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-green-800">
              Colección seleccionada: {selectedCollection.name}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}