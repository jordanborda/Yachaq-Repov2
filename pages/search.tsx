import Head from 'next/head'
import React from 'react'
import { SearchInterface } from '@/components/search-interface'
import { BookOpen } from '@/lib/icons'
import Link from 'next/link'

export default function SearchPage() {
  return (
    <>
      <Head>
        <title>Búsqueda - Yachaq Repository</title>
        <meta name="description" content="Busca documentos académicos, tesis, libros y recursos de investigación en nuestro repositorio institucional" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-primary">Yachaq Repository</h1>
              </Link>
              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Inicio
                </Link>
                <Link href="/browse" className="text-muted-foreground hover:text-primary transition-colors">
                  Explorar
                </Link>
                <Link href="/search" className="text-primary font-medium">
                  Buscar
                </Link>
                <Link href="/communities" className="text-muted-foreground hover:text-primary transition-colors">
                  Comunidades
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Page Header */}
        <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Búsqueda Avanzada
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Encuentra documentos académicos utilizando filtros avanzados y facetas para refinar tu búsqueda.
              </p>
            </div>
          </div>
        </section>

        {/* Search Interface */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <SearchInterface />
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-muted py-12 mt-16">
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