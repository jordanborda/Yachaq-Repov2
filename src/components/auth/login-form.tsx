'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { login, LoginCredentials, mockUsers } from '@/lib/auth'
import { Eye, EyeOff, LogIn, User } from '@/lib/icons'
import Link from 'next/link'

interface LoginFormProps {
  onSuccess?: () => void
  onError?: (error: string) => void
}

export function LoginForm({ onSuccess, onError }: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState<string>('')
  const [formData, setFormData] = useState<LoginCredentials>({
    email: '',
    password: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setLoginError('')

    try {
      const result = await login(formData)
      
      if (result.success) {
        onSuccess?.()
      } else {
        setLoginError(result.error || 'Error al iniciar sesión')
        onError?.(result.error || 'Error al iniciar sesión')
      }
    } catch {
      const errorMessage = 'Error de conexión. Intenta nuevamente.'
      setLoginError(errorMessage)
      onError?.(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const updateField = (field: keyof LoginCredentials, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const fillDemoCredentials = (role: keyof typeof mockUsers) => {
    const demoUser = mockUsers[role]
    setFormData({
      email: demoUser.email,
      password: demoUser.password
    })
  }

  return (
    <div className="space-y-6">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">Iniciar Sesión</CardTitle>
          <CardDescription className="text-center">
            Ingresa tus credenciales para acceder al repositorio
          </CardDescription>
        </CardHeader>
        
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Correo Electrónico</label>
              <Input
                type="email"
                placeholder="usuario@ejemplo.com"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Contraseña</label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Ingresa tu contraseña"
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {loginError && (
              <div className="text-sm text-destructive text-center p-2 bg-destructive/10 rounded">
                {loginError}
              </div>
            )}
          </CardContent>

          <CardFooter className="flex flex-col space-y-4">
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4 mr-2" />
                  Iniciar Sesión
                </>
              )}
            </Button>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                ¿No tienes cuenta?{' '}
                <Link href="/register" className="text-primary hover:underline">
                  Regístrate aquí
                </Link>
              </p>
              <Link 
                href="/forgot-password" 
                className="text-sm text-muted-foreground hover:text-primary"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>

      {/* Demo Credentials */}
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-lg">Credenciales de Demostración</CardTitle>
          <CardDescription>
            Usa estas credenciales para probar diferentes roles del sistema
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(mockUsers).map(([role, userData]) => (
            <div key={role} className="flex items-center justify-between p-2 border rounded">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <div>
                  <div className="text-sm font-medium">{userData.email}</div>
                  <Badge variant="outline" className="text-xs">
                    {role === 'admin' ? 'Administrador' :
                     role === 'editor' ? 'Editor' :
                     role === 'submitter' ? 'Enviador' :
                     role === 'reviewer' ? 'Revisor' : 'Usuario'}
                  </Badge>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => fillDemoCredentials(role as keyof typeof mockUsers)}
              >
                Usar
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}