import { User, Role } from '@/types'
import { mockData } from './mock-data'

export interface AuthSession {
  user: User | null
  isAuthenticated: boolean
  token?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  affiliation?: string
  department?: string
}

// Mock authentication state (in a real app, this would use NextAuth.js or similar)
let currentSession: AuthSession = {
  user: null,
  isAuthenticated: false
}

export function getCurrentSession(): AuthSession {
  return currentSession
}

export async function login(credentials: LoginCredentials): Promise<{ success: boolean; error?: string; session?: AuthSession }> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Find user in mock data
  const user = mockData.users.find(u => u.email === credentials.email)
  
  if (!user) {
    return { success: false, error: 'Usuario no encontrado' }
  }
  
  // In a real app, you would hash and compare passwords
  // For this mock, we'll accept any password for demo purposes
  if (credentials.password.length < 6) {
    return { success: false, error: 'Contraseña incorrecta' }
  }
  
  const session: AuthSession = {
    user: {
      ...user,
      lastLogin: new Date()
    },
    isAuthenticated: true,
    token: `mock_token_${user.id}_${Date.now()}`
  }
  
  currentSession = session
  
  return { success: true, session }
}

export async function register(userData: RegisterData): Promise<{ success: boolean; error?: string; user?: User }> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Check if user already exists
  const existingUser = mockData.users.find(u => u.email === userData.email)
  if (existingUser) {
    return { success: false, error: 'El usuario ya existe' }
  }
  
  // Create new user
  const newUser: User = {
    id: `user_${Date.now()}`,
    email: userData.email,
    firstName: userData.firstName,
    lastName: userData.lastName,
    roles: ['registered'],
    affiliation: userData.affiliation,
    department: userData.department,
    createdAt: new Date()
  }
  
  // Add to mock data
  mockData.users.push(newUser)
  
  return { success: true, user: newUser }
}

export async function logout(): Promise<void> {
  currentSession = {
    user: null,
    isAuthenticated: false
  }
}

export function hasRole(user: User | null, role: Role): boolean {
  return user?.roles.includes(role) || false
}

export function hasAnyRole(user: User | null, roles: Role[]): boolean {
  return roles.some(role => hasRole(user, role))
}

export function canSubmitDocuments(user: User | null): boolean {
  return hasAnyRole(user, ['submitter', 'editor', 'admin', 'super_admin'])
}

export function canReviewDocuments(user: User | null): boolean {
  return hasAnyRole(user, ['reviewer', 'editor', 'admin', 'super_admin'])
}

export function canEditDocuments(user: User | null): boolean {
  return hasAnyRole(user, ['editor', 'admin', 'super_admin'])
}

export function canAdministrate(user: User | null): boolean {
  return hasAnyRole(user, ['admin', 'super_admin'])
}

export function canManageUsers(user: User | null): boolean {
  return hasRole(user, 'super_admin')
}

// Permission checking utilities
export function checkPermission(
  user: User | null, 
  action: 'read' | 'write' | 'delete' | 'admin',
  _resource?: string
): boolean {
  if (!user) {
    return action === 'read' // Anonymous users can only read
  }
  
  switch (action) {
    case 'read':
      return true // All authenticated users can read
    case 'write':
      return canSubmitDocuments(user)
    case 'delete':
      return canEditDocuments(user)
    case 'admin':
      return canAdministrate(user)
    default:
      return false
  }
}

// Mock user data for testing
export const mockUsers = {
  admin: {
    email: 'admin@yachaq.edu',
    password: 'admin123',
    user: mockData.users.find(u => u.roles.includes('admin'))
  },
  editor: {
    email: 'editor@yachaq.edu', 
    password: 'editor123',
    user: mockData.users.find(u => u.roles.includes('editor'))
  },
  submitter: {
    email: 'submitter@yachaq.edu',
    password: 'submit123', 
    user: mockData.users.find(u => u.roles.includes('submitter'))
  },
  reviewer: {
    email: 'reviewer@yachaq.edu',
    password: 'review123',
    user: mockData.users.find(u => u.roles.includes('reviewer'))
  },
  user: {
    email: 'user@yachaq.edu',
    password: 'user123',
    user: mockData.users.find(u => u.roles.includes('registered'))
  }
}

// Middleware function to check authentication
export function requireAuth(requiredRoles?: Role[]) {
  return (handler: (...args: unknown[]) => unknown) => {
    return async (...args: unknown[]) => {
      const session = getCurrentSession()
      
      if (!session.isAuthenticated) {
        throw new Error('Authentication required')
      }
      
      if (requiredRoles && !hasAnyRole(session.user, requiredRoles)) {
        throw new Error('Insufficient permissions')
      }
      
      return handler(...args)
    }
  }
}