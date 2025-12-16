export type UserRole = 'admin' | 'gestor' | 'professor' | 'atendimento' | 'consulta' | 'atleta'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  firstAccess: boolean
}

export interface Athlete {
  id: string
  name: string
  cpf: string
  ra?: string
  birthDate: string
  gender: 'M' | 'F' | 'Outro'
  address: string
  neighborhood: string
  phone: string
  email?: string
  guardianId?: string
  documents: Document[]
  medicalNotes?: string
  medicalCertificate: boolean
  status: 'ativo' | 'inativo' | 'aguardando' | 'transferido'
  photo?: string
  createdAt: string
  updatedAt: string
}

export interface Guardian {
  id: string
  name: string
  cpf: string
  phone: string
  email?: string
  relationship: string
  address: string
}

export interface Document {
  id: string
  type: 'rg' | 'cpf' | 'comprovante_residencia' | 'atestado_medico' | 'outro'
  name: string
  url: string
  uploadedAt: string
}

export interface Modality {
  id: string
  name: string
  description?: string
  icon: string
}

export interface Location {
  id: string
  name: string
  address: string
  type: 'ginásio' | 'campo' | 'quadra' | 'escola' | 'outro'
  capacity: number
  hasLighting: boolean
  hasChangingRoom: boolean
  notes?: string
}

export interface Project {
  id: string
  name: string
  modalityId: string
  description: string
  targetAudience: string
  ageMin: number
  ageMax: number
  gender?: 'M' | 'F'
  locationIds: string[]
  startDate: string
  endDate?: string
  status: 'planejado' | 'ativo' | 'encerrado'
  allowPublicEnrollment: boolean
  createdAt: string
}

export interface Class {
  id: string
  projectId: string
  modalityId: string
  locationId: string
  professorId: string
  name: string
  schedule: {
    dayOfWeek: number
    startTime: string
    endTime: string
  }[]
  capacity: number
  enrolled: number
  status: 'ativo' | 'inativo' | 'aguardando'
}

export interface Enrollment {
  id: string
  athleteId: string
  classId: string
  projectId: string
  enrollmentDate: string
  status: 'aprovado' | 'pendente' | 'recusado' | 'cancelado' | 'lista_espera'
  protocol: string
  notes?: string
}

export interface Attendance {
  id: string
  classId: string
  athleteId: string
  date: string
  status: 'presente' | 'ausente' | 'justificado'
  notes?: string
  recordedBy: string
  recordedAt: string
}

export interface Event {
  id: string
  name: string
  description: string
  type: 'campeonato' | 'festival' | 'amistoso' | 'torneio'
  modalityId: string
  locationIds: string[]
  startDate: string
  endDate: string
  categories: string[]
  capacity: number
  enrolled: number
  status: 'planejado' | 'inscricoes_abertas' | 'em_andamento' | 'finalizado'
  allowPublicRegistration: boolean
  regulationUrl?: string
  createdAt: string
}

export interface EventRegistration {
  id: string
  eventId: string
  athleteId?: string
  teamId?: string
  category: string
  registrationDate: string
  status: 'confirmado' | 'pendente' | 'eliminado'
}

export interface Team {
  id: string
  name: string
  modalityId: string
  coach?: string
  athleteIds: string[]
  createdAt: string
}

export interface Material {
  id: string
  name: string
  type: string
  quantity: number
  inUse: number
  condition: 'bom' | 'regular' | 'danificado'
  notes?: string
}

export interface MaterialAllocation {
  id: string
  materialId: string
  projectId?: string
  classId?: string
  quantity: number
  allocatedAt: string
  returnedAt?: string
}

export interface TransportRequest {
  id: string
  eventId: string
  location: string
  date: string
  departureTime: string
  returnTime: string
  numberOfAthletes: number
  status: 'solicitado' | 'autorizado' | 'concluido' | 'cancelado'
  notes?: string
  requestedBy: string
  requestedAt: string
}

export interface Professor {
  id: string
  name: string
  cpf: string
  email: string
  phone: string
  role: string
  modalityIds: string[]
  photo?: string
  status: 'ativo' | 'inativo'
}

export interface SupportTicket {
  id: string
  userId: string
  subject: string
  description: string
  status: 'aberto' | 'em_analise' | 'concluido' | 'cancelado'
  priority: 'baixa' | 'media' | 'alta'
  createdAt: string
  updatedAt: string
  responses: TicketResponse[]
}

export interface TicketResponse {
  id: string
  userId: string
  userName: string
  message: string
  createdAt: string
}

export interface DashboardStats {
  activeAthletes: number
  activeProjects: number
  upcomingEvents: number
  averageAttendance: number
  pendingEnrollments: number
  pendingDocuments: number
}
