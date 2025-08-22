'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form'
import { X, Plus } from '@/lib/icons'

interface MetadataData {
  subjects?: string[]
  coverage?: string[]
  references?: string[]
  notes?: string
}

interface MetadataStepProps {
  data: MetadataData
  onUpdate: (data: MetadataData) => void
}

export function MetadataStep({ data, onUpdate }: MetadataStepProps) {
  const [subjects, setSubjects] = React.useState<string[]>(data.subjects || [])
  const [coverage, setCoverage] = React.useState<string[]>(data.coverage || [])
  const [references, setReferences] = React.useState<string[]>(data.references || [])
  const [newSubject, setNewSubject] = React.useState('')
  const [newCoverage, setNewCoverage] = React.useState('')
  const [newReference, setNewReference] = React.useState('')

  const form = useForm<MetadataData>({
    defaultValues: {
      notes: data.notes || ''
    }
  })

  React.useEffect(() => {
    const subscription = form.watch((value) => {
      onUpdate({
        ...value,
        subjects,
        coverage,
        references
      })
    })
    return () => subscription.unsubscribe()
  }, [form, subjects, coverage, references, onUpdate])

  const addSubject = () => {
    if (newSubject.trim() && !subjects.includes(newSubject.trim())) {
      const updated = [...subjects, newSubject.trim()]
      setSubjects(updated)
      setNewSubject('')
      onUpdate({
        ...form.getValues(),
        subjects: updated,
        coverage,
        references
      })
    }
  }

  const removeSubject = (subject: string) => {
    const updated = subjects.filter(s => s !== subject)
    setSubjects(updated)
    onUpdate({
      ...form.getValues(),
      subjects: updated,
      coverage,
      references
    })
  }

  const addCoverage = () => {
    if (newCoverage.trim() && !coverage.includes(newCoverage.trim())) {
      const updated = [...coverage, newCoverage.trim()]
      setCoverage(updated)
      setNewCoverage('')
      onUpdate({
        ...form.getValues(),
        subjects,
        coverage: updated,
        references
      })
    }
  }

  const removeCoverage = (item: string) => {
    const updated = coverage.filter(c => c !== item)
    setCoverage(updated)
    onUpdate({
      ...form.getValues(),
      subjects,
      coverage: updated,
      references
    })
  }

  const addReference = () => {
    if (newReference.trim() && !references.includes(newReference.trim())) {
      const updated = [...references, newReference.trim()]
      setReferences(updated)
      setNewReference('')
      onUpdate({
        ...form.getValues(),
        subjects,
        coverage,
        references: updated
      })
    }
  }

  const removeReference = (reference: string) => {
    const updated = references.filter(r => r !== reference)
    setReferences(updated)
    onUpdate({
      ...form.getValues(),
      subjects,
      coverage,
      references: updated
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Metadatos Adicionales</h3>
        <p className="text-muted-foreground">
          Agrega metadatos opcionales para mejorar la findabilidad y descripción de tu documento.
        </p>
      </div>

      <Form {...form}>
        <div className="space-y-6">
          {/* Subjects */}
          <div>
            <FormLabel>Temas/Materias</FormLabel>
            <FormDescription className="mb-3">
              Clasificación temática del documento según estándares bibliográficos
            </FormDescription>
            
            <div className="flex gap-2 mb-3">
              <Input
                placeholder="Ej: Ciencias de la Computación, Inteligencia Artificial"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addSubject()
                  }
                }}
              />
              <Button type="button" onClick={addSubject} variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {subjects.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {subjects.map((subject, index) => (
                  <Badge key={index} variant="secondary" className="gap-1">
                    {subject}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => removeSubject(subject)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Coverage */}
          <div>
            <FormLabel>Cobertura Geográfica/Temporal</FormLabel>
            <FormDescription className="mb-3">
              Ámbito geográfico o temporal cubierto por el documento
            </FormDescription>
            
            <div className="flex gap-2 mb-3">
              <Input
                placeholder="Ej: Perú, América Latina, 2020-2024"
                value={newCoverage}
                onChange={(e) => setNewCoverage(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addCoverage()
                  }
                }}
              />
              <Button type="button" onClick={addCoverage} variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {coverage.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {coverage.map((item, index) => (
                  <Badge key={index} variant="outline" className="gap-1">
                    {item}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => removeCoverage(item)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* References */}
          <div>
            <FormLabel>Referencias Relacionadas</FormLabel>
            <FormDescription className="mb-3">
              URLs o identificadores de recursos relacionados
            </FormDescription>
            
            <div className="flex gap-2 mb-3">
              <Input
                placeholder="Ej: https://ejemplo.com, doi:10.1000/123"
                value={newReference}
                onChange={(e) => setNewReference(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addReference()
                  }
                }}
              />
              <Button type="button" onClick={addReference} variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {references.length > 0 && (
              <div className="space-y-2">
                {references.map((reference, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">{reference}</span>
                    <X 
                      className="h-3 w-3 cursor-pointer text-muted-foreground hover:text-destructive" 
                      onClick={() => removeReference(reference)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notes */}
          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Notas Adicionales</FormLabel>
                <FormControl>
                  <textarea
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Información adicional relevante para el documento..."
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Cualquier información adicional que consideres relevante
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </Form>

      {/* Summary */}
      {(subjects.length > 0 || coverage.length > 0 || references.length > 0 || form.watch('notes')) && (
        <div className="p-4 bg-muted/50 rounded-lg">
          <h4 className="text-sm font-medium mb-2">Resumen de Metadatos Adicionales</h4>
          <div className="space-y-2 text-sm">
            {subjects.length > 0 && (
              <div>
                <span className="font-medium">Temas:</span> {subjects.length} agregado{subjects.length !== 1 ? 's' : ''}
              </div>
            )}
            {coverage.length > 0 && (
              <div>
                <span className="font-medium">Cobertura:</span> {coverage.length} elemento{coverage.length !== 1 ? 's' : ''}
              </div>
            )}
            {references.length > 0 && (
              <div>
                <span className="font-medium">Referencias:</span> {references.length} referencia{references.length !== 1 ? 's' : ''}
              </div>
            )}
            {form.watch('notes') && (
              <div>
                <span className="font-medium">Notas:</span> Agregadas
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}