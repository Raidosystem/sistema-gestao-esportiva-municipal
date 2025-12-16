import { User, UserRole } from '@/lib/types'

export interface Permissions {
  canCreate: boolean
  canEdit: boolean
  canDelete: boolean
  canViewAll: boolean
  canExport: boolean
  canManageUsers: boolean
  canAccessReports: boolean
}

const rolePermissions: Record<UserRole, Permissions> = {
  admin: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canViewAll: true,
    canExport: true,
    canManageUsers: true,
    canAccessReports: true,
  },
  gestor: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canViewAll: true,
    canExport: true,
    canManageUsers: false,
    canAccessReports: true,
  },
  professor: {
    canCreate: false,
    canEdit: true, // apenas suas turmas
    canDelete: false,
    canViewAll: false, // apenas suas turmas
    canExport: false,
    canManageUsers: false,
    canAccessReports: false,
  },
  atendimento: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canViewAll: true,
    canExport: false,
    canManageUsers: false,
    canAccessReports: false,
  },
  consulta: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canViewAll: true,
    canExport: true,
    canManageUsers: false,
    canAccessReports: true,
  },
  atleta: {
    canCreate: false,
    canEdit: false, // apenas seus dados
    canDelete: false,
    canViewAll: false, // apenas seus dados
    canExport: false,
    canManageUsers: false,
    canAccessReports: false,
  },
}

export function usePermissions(user: User | null): Permissions {
  if (!user) {
    return {
      canCreate: false,
      canEdit: false,
      canDelete: false,
      canViewAll: false,
      canExport: false,
      canManageUsers: false,
      canAccessReports: false,
    }
  }

  return rolePermissions[user.role]
}

export function checkPermission(user: User | null, permission: keyof Permissions): boolean {
  if (!user) return false
  return rolePermissions[user.role][permission]
}

export function canAccessModule(user: User | null, module: string): boolean {
  if (!user) return false
  
  const permissions = rolePermissions[user.role]
  
  // Professor só acessa turmas e frequência
  if (user.role === 'professor') {
    return ['turmas', 'frequencia', 'dashboard'].includes(module)
  }
  
  // Atleta só acessa dashboard e seus dados
  if (user.role === 'atleta') {
    return ['dashboard'].includes(module)
  }
  
  // Atendimento não acessa relatórios avançados
  if (user.role === 'atendimento') {
    return module !== 'relatorios'
  }
  
  // Consulta só visualiza
  if (user.role === 'consulta') {
    return ['dashboard', 'atletas', 'projetos', 'turmas', 'eventos', 'relatorios'].includes(module)
  }
  
  // Admin e Gestor acessam tudo
  return true
}
