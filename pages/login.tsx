import Head from 'next/head'
import React, { useState } from 'react'
import { LoginForm } from '@/components/auth/login-form'
import { BookOpen } from '@/lib/icons'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function LoginPage() {
  const router = useRouter()
  const [loginSuccess, setLoginSuccess] = useState(false)

  const handleLoginSuccess = () => {
    setLoginSuccess(true)
    // Redirect to dashboard or return URL
    const returnUrl = router.query.returnUrl as string || '/dashboard'
    setTimeout(() => {
      router.push(returnUrl)
    }, 1500)
  }

  const handleLoginError = (error: string) => {
    console.error('Login error:', error)
  }

  if (loginSuccess) {
    return (
      <>
        <Head>
          <title>Inicio de Sesión Exitoso - Yachaq Repository</title>
        </Head>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 bg-green-500 rounded-full animate-ping"></div>
            </div>
            <h2 className="text-2xl font-bold text-green-600">¡Bienvenido!</h2>
            <p className="text-muted-foreground">Redirigiendo al panel de control...</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Head>
        <title>Iniciar Sesión - Yachaq Repository</title>
        <meta name="description" content="Inicia sesión en Yachaq Repository para acceder a funciones avanzadas" />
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
                <Link href="/search" className="text-muted-foreground hover:text-primary transition-colors">
                  Buscar
                </Link>
                <Link href="/register" className="text-muted-foreground hover:text-primary transition-colors">
                  Registrarse
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Acceso al Repositorio</h2>
                <p className="text-muted-foreground">
                  Inicia sesión para enviar documentos, gestionar contenido y acceder a funciones avanzadas
                </p>
              </div>

              <LoginForm
                onSuccess={handleLoginSuccess}
                onError={handleLoginError}
              />
            </div>
          </div>
        </main>

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold mb-4">Funciones para Usuarios Registrados</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Accede a herramientas adicionales y servicios exclusivos del repositorio institucional
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-lg font-semibold">Envío de Documentos</h4>
                <p className="text-sm text-muted-foreground">
                  Sube tus tesis, artículos e investigaciones al repositorio institucional
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-accent/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-accent" />
                </div>
                <h4 className="text-lg font-semibold">Gestión de Contenido</h4>
                <p className="text-sm text-muted-foreground">
                  Administra tus publicaciones y revisa el estado de tus envíos
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-secondary/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-secondary" />
                </div>
                <h4 className="text-lg font-semibold">Estadísticas Personales</h4>
                <p className="text-sm text-muted-foreground">
                  Visualiza métricas de visualizaciones y descargas de tus documentos
                </p>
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