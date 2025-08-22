'use client'

import React, { useState } from 'react'
import { Author } from '@/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Trash2, User, Users, UserCheck } from '@/lib/icons'

interface AuthorsData {
  authors?: Author[]
  advisors?: Author[]
  contributors?: Author[]
}

interface AuthorsStepProps {
  data: AuthorsData
  onUpdate: (data: AuthorsData) => void
}

interface AuthorFormData {
  firstName: string
  lastName: string
  email: string
  orcid: string
  affiliation: string
  department: string
}

export function AuthorsStep({ data, onUpdate }: AuthorsStepProps) {
  const [authors, setAuthors] = useState<Author[]>(data.authors || [])
  const [advisors, setAdvisors] = useState<Author[]>(data.advisors || [])
  const [contributors, setContributors] = useState<Author[]>(data.contributors || [])
  const [activeTab, setActiveTab] = useState<'authors' | 'advisors' | 'contributors'>('authors')

  const [formData, setFormData] = React.useState<AuthorFormData>({
    firstName: '',
    lastName: '',
    email: '',
    orcid: '',
    affiliation: '',
    department: ''
  })

  const updateData = (newAuthors: Author[], newAdvisors: Author[], newContributors: Author[]) => {
    setAuthors(newAuthors)
    setAdvisors(newAdvisors)
    setContributors(newContributors)
    onUpdate({
      authors: newAuthors,
      advisors: newAdvisors,
      contributors: newContributors
    })
  }

  const addAuthor = (type: 'authors' | 'advisors' | 'contributors') => {
    if (!formData.firstName || !formData.lastName) return
    
    const newAuthor: Author = {
      id: `author_${Date.now()}`,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email || undefined,
      orcid: formData.orcid || undefined,
      affiliation: formData.affiliation || undefined,
      department: formData.department || undefined
    }

    const newAuthors = [...authors]
    const newAdvisors = [...advisors]
    const newContributors = [...contributors]

    switch (type) {
      case 'authors':
        newAuthors.push(newAuthor)
        break
      case 'advisors':
        newAdvisors.push(newAuthor)
        break
      case 'contributors':
        newContributors.push(newAuthor)
        break
    }

    updateData(newAuthors, newAdvisors, newContributors)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      orcid: '',
      affiliation: '',
      department: ''
    })
  }

  const removeAuthor = (authorId: string, type: 'authors' | 'advisors' | 'contributors') => {
    const newAuthors = [...authors]
    const newAdvisors = [...advisors]
    const newContributors = [...contributors]

    switch (type) {
      case 'authors':
        newAuthors = newAuthors.filter(a => a.id !== authorId)
        break
      case 'advisors':
        newAdvisors = newAdvisors.filter(a => a.id !== authorId)
        break
      case 'contributors':
        newContributors = newContributors.filter(a => a.id !== authorId)
        break
    }

    updateData(newAuthors, newAdvisors, newContributors)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addAuthor(activeTab)
  }

  const handleChange = (field: keyof AuthorFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const getCurrentList = () => {
    switch (activeTab) {
      case 'authors': return authors
      case 'advisors': return advisors
      case 'contributors': return contributors
    }
  }

  const getTabLabel = (tab: string) => {
    switch (tab) {
      case 'authors': return 'Autores'
      case 'advisors': return 'Asesores'
      case 'contributors': return 'Colaboradores'
      default: return tab
    }
  }

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'authors': return <User className="h-4 w-4" />
      case 'advisors': return <UserCheck className="h-4 w-4" />
      case 'contributors': return <Users className="h-4 w-4" />
      default: return <User className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Autores y Colaboradores</h3>
        <p className="text-muted-foreground">
          Agrega información de los autores, asesores y colaboradores del documento.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg">
        {(['authors', 'advisors', 'contributors'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {getTabIcon(tab)}
            <span>{getTabLabel(tab)}</span>
            {getCurrentList().length > 0 && (
              <Badge variant="secondary" className="text-xs">
                {getCurrentList().length}
              </Badge>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add Author Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Agregar {getTabLabel(activeTab).slice(0, -1)}</span>
            </CardTitle>
            <CardDescription>
              {activeTab === 'authors' && 'Los autores principales del documento (requerido)'}
              {activeTab === 'advisors' && 'Directores de tesis o asesores académicos'}
              {activeTab === 'contributors' && 'Otros colaboradores o co-autores'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nombre *</label>
                  <Input 
                    placeholder="Juan" 
                    value={formData.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Apellido *</label>
                  <Input 
                    placeholder="Pérez" 
                    value={formData.lastName}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input 
                  placeholder="juan.perez@ejemplo.com" 
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">ORCID iD</label>
                <Input 
                  placeholder="0000-0000-0000-0000" 
                  value={formData.orcid}
                  onChange={(e) => handleChange('orcid', e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Identificador único de investigador (opcional)
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Afiliación</label>
                <Input 
                  placeholder="Universidad Nacional" 
                  value={formData.affiliation}
                  onChange={(e) => handleChange('affiliation', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Departamento/Facultad</label>
                <Input 
                  placeholder="Facultad de Ingeniería" 
                  value={formData.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Agregar {getTabLabel(activeTab).slice(0, -1)}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Authors List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {getTabLabel(activeTab)} ({getCurrentList().length})
            </CardTitle>
            <CardDescription>
              Lista de {getTabLabel(activeTab).toLowerCase()} agregados
            </CardDescription>
          </CardHeader>
          <CardContent>
            {getCurrentList().length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No se han agregado {getTabLabel(activeTab).toLowerCase()} todavía</p>
                {activeTab === 'authors' && (
                  <p className="text-xs mt-1">Al menos un autor es requerido</p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {getCurrentList().map(author => (
                  <div key={author.id} className="flex items-start justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">
                        {author.firstName} {author.lastName}
                      </h4>
                      {author.email && (
                        <p className="text-sm text-muted-foreground">{author.email}</p>
                      )}
                      {author.affiliation && (
                        <p className="text-sm text-muted-foreground">{author.affiliation}</p>
                      )}
                      {author.department && (
                        <p className="text-xs text-muted-foreground">{author.department}</p>
                      )}
                      {author.orcid && (
                        <Badge variant="outline" className="text-xs mt-1">
                          ORCID: {author.orcid}
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAuthor(author.id, activeTab)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Summary */}
      {(authors.length > 0 || advisors.length > 0 || contributors.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Resumen de Participantes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{authors.length}</div>
                <div className="text-sm text-muted-foreground">Autores</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{advisors.length}</div>
                <div className="text-sm text-muted-foreground">Asesores</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">{contributors.length}</div>
                <div className="text-sm text-muted-foreground">Colaboradores</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Validation */}
      {authors.length === 0 && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="text-sm font-medium text-yellow-800">
              Se requiere al menos un autor para continuar
            </span>
          </div>
        </div>
      )}
    </div>
  )
}