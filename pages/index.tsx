import Head from 'next/head'
import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DocumentCard } from '@/components/document-card'
import { mockData } from '@/lib/mock-data'
import { 
  BookOpen, 
  Search, 
  TrendingUp, 
  Users, 
  FileText, 
  Database,
  Download,
  Eye,
  Globe
} from '@/lib/icons'
import Link from 'next/link'

export default function HomePage() {
  const [stats, setStats] = useState(mockData.statistics)
  const [recentDocuments, setRecentDocuments] = useState(stats.recentSubmissions.slice(0, 6))
  const [topDocuments, setTopDocuments] = useState(stats.topItems.slice(0, 3))
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Re-generate data only on client side to ensure consistency
    const newStats = mockData.statistics
    setStats(newStats)
    setRecentDocuments(newStats.recentSubmissions.slice(0, 6))
    setTopDocuments(newStats.topItems.slice(0, 3))
  }, [])

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('es-ES').format(num)
  }

  return (
    <>
      <Head>
        <title>Yachaq Repository - Repositorio Institucional</title>
        <meta name="description" content="Repositorio institucional de documentos académicos, tesis, libros y recursos de investigación" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-8 w-8 text-primary" />
                  <h1 className="text-2xl font-bold text-primary">Yachaq Repository</h1>
                </div>
              </div>
              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/browse" className="text-muted-foreground hover:text-primary transition-colors">
                  Explorar
                </Link>
                <Link href="/search" className="text-muted-foreground hover:text-primary transition-colors">
                  Buscar
                </Link>
                <Link href="/communities" className="text-muted-foreground hover:text-primary transition-colors">
                  Comunidades
                </Link>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  Acerca de
                </Link>
                <Button asChild>
                  <Link href="/login">Iniciar Sesión</Link>
                </Button>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Repositorio Institucional
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Preservamos y difundimos el conocimiento académico y científico de nuestra institución.
              Accede a tesis, libros, artículos y recursos de investigación.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Buscar tesis, libros, artículos..."
                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <Button size="lg">
                  <Search className="h-4 w-4 mr-2" />
                  Buscar
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-center space-x-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{mounted ? formatNumber(stats.totalItems) : '---'}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Documentos</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-center space-x-2">
                  <Eye className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{mounted ? formatNumber(stats.totalViews) : '---'}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Visualizaciones</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-center space-x-2">
                  <Download className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{mounted ? formatNumber(stats.totalDownloads) : '---'}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Descargas</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{mounted ? stats.communities.length : '---'}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Comunidades</p>
              </div>
            </div>
          </div>
        </section>

        {/* Browse Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-center mb-12">Explorar por Categoría</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {mounted ? 
                // Fixed order for consistent hydration
                (['thesis', 'book', 'article', 'report'] as const).map((type) => {
                  const count = stats.itemsByType[type] || 0
                  return (
                <Card key={type} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="text-center">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">
                      {type === 'thesis' ? 'Tesis' : 
                       type === 'book' ? 'Libros' :
                       type === 'article' ? 'Artículos' :
                       type === 'report' ? 'Informes' : 'Datasets'}
                    </CardTitle>
                    <CardDescription>
                      {mounted ? formatNumber(count) : '---'} documento{mounted && count !== 1 ? 's' : ''}
                    </CardDescription>
                  </CardHeader>
                </Card>
                  )
                }) : (
                  // Skeleton loading state for categories
                  ['thesis', 'book', 'article', 'report'].map((type) => (
                    <Card key={type} className="animate-pulse">
                      <CardHeader className="text-center">
                        <div className="mx-auto w-12 h-12 bg-gray-200 rounded-lg mb-2"></div>
                        <div className="h-6 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                      </CardHeader>
                    </Card>
                  ))
                )
              }
            </div>
          </div>
        </section>

        {/* Recent Submissions */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold">Últimas Publicaciones</h3>
              <Button variant="outline" asChild>
                <Link href="/browse/recent">Ver Todas</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mounted ? recentDocuments.map((document) => (
                <DocumentCard 
                  key={document.id} 
                  document={document}
                  variant="compact"
                  showActions={true}
                />
              )) : (
                // Skeleton loading state
                Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded mb-4 w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded mb-2 w-1/2"></div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Top Documents */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold mb-2">Documentos Destacados</h3>
                <p className="text-muted-foreground">Los documentos más consultados de la semana</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <div className="grid gap-6">
              {mounted ? topDocuments.map((document, index) => (
                <div key={document.id} className="flex items-start space-x-4 p-6 bg-white rounded-lg border hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <DocumentCard 
                      document={document}
                      variant="list"
                      showStatistics={true}
                      showActions={false}
                    />
                  </div>
                </div>
              )) : (
                // Skeleton loading state for top documents
                Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-lg border animate-pulse">
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded mb-2 w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Communities Preview */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold">Comunidades Académicas</h3>
              <Button variant="outline" asChild>
                <Link href="/communities">Ver Todas</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mounted ? stats.communities.slice(0, 4).map((community) => (
                <Card key={community.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-2">
                      <Database className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{community.name}</CardTitle>
                    <CardDescription>
                      {mounted ? formatNumber(community.itemCount) : '---'} documento{mounted && community.itemCount !== 1 ? 's' : ''}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {community.description}
                    </p>
                  </CardContent>
                </Card>
              )) : (
                // Skeleton loading state for communities
                Array.from({ length: 4 }).map((_, index) => (
                  <Card key={index} className="animate-pulse">
                    <CardHeader>
                      <div className="w-12 h-12 bg-gray-200 rounded-lg mb-2"></div>
                      <div className="h-6 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </section>

        {/* OAI-PMH Info */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Protocolo OAI-PMH</h3>
                  <p className="text-muted-foreground mb-4">
                    Nuestro repositorio es compatible con el protocolo OAI-PMH para el intercambio de metadatos.
                    Permite la recolección automatizada de registros bibliográficos.
                  </p>
                  <div className="flex items-center space-x-4">
                    <Badge variant="outline">
                      <Globe className="h-3 w-3 mr-1" />
                      OAI-PMH 2.0
                    </Badge>
                    <Badge variant="outline">
                      Dublin Core
                    </Badge>
                    <Badge variant="outline">
                      Qualified DC
                    </Badge>
                  </div>
                </div>
                <div className="hidden md:block">
                  <Button variant="outline" asChild>
                    <Link href="/api/oai/request?verb=Identify" target="_blank">
                      Ver Endpoint
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-muted py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <span className="font-bold text-lg">Yachaq Repository</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Preservando y difundiendo el conocimiento académico y científico.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Explorar</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/browse">Documentos</Link></li>
                  <li><Link href="/communities">Comunidades</Link></li>
                  <li><Link href="/collections">Colecciones</Link></li>
                  <li><Link href="/authors">Autores</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Servicios</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/submit">Enviar Documento</Link></li>
                  <li><Link href="/api/oai/request?verb=Identify">OAI-PMH</Link></li>
                  <li><Link href="/statistics">Estadísticas</Link></li>
                  <li><Link href="/help">Ayuda</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Contacto</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>admin@yachaq.edu</li>
                  <li>+51 1 234-5678</li>
                  <li>Lima, Perú</li>
                </ul>
              </div>
            </div>
            <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2024 Yachaq Repository. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
