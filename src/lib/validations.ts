import { z } from 'zod'

// Validações comuns
const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/
const phoneRegex = /^\(\d{2}\)\s?\d{4,5}-?\d{4}$/
const cepRegex = /^\d{5}-?\d{3}$/

// Schema de Atleta
export const athleteSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres').max(100),
  cpf: z.string().regex(cpfRegex, 'CPF inválido (formato: 000.000.000-00)'),
  ra: z.string().optional(),
  birthDate: z.string().min(1, 'Data de nascimento é obrigatória'),
  gender: z.enum(['M', 'F', 'Outro'], { required_error: 'Gênero é obrigatório' }),
  address: z.string().min(5, 'Endereço deve ter no mínimo 5 caracteres'),
  neighborhood: z.string().min(2, 'Bairro é obrigatório'),
  phone: z.string().regex(phoneRegex, 'Telefone inválido (formato: (00) 00000-0000)'),
  email: z.string().email('E-mail inválido').optional().or(z.literal('')),
  guardianId: z.string().optional(),
  medicalNotes: z.string().optional(),
  medicalCertificate: z.boolean().default(false),
  status: z.enum(['ativo', 'inativo', 'aguardando', 'transferido']).default('aguardando'),
  photo: z.string().optional(),
})

export type AthleteFormData = z.infer<typeof athleteSchema>

// Schema de Responsável/Guardião
export const guardianSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres').max(100),
  cpf: z.string().regex(cpfRegex, 'CPF inválido'),
  phone: z.string().regex(phoneRegex, 'Telefone inválido'),
  email: z.string().email('E-mail inválido').optional().or(z.literal('')),
  relationship: z.string().min(2, 'Grau de parentesco é obrigatório'),
  address: z.string().min(5, 'Endereço é obrigatório'),
})

export type GuardianFormData = z.infer<typeof guardianSchema>

// Schema de Projeto
export const projectSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres').max(100),
  modalityId: z.string().min(1, 'Modalidade é obrigatória'),
  description: z.string().min(10, 'Descrição deve ter no mínimo 10 caracteres'),
  targetAudience: z.string().min(5, 'Público-alvo é obrigatório'),
  ageMin: z.number().min(0, 'Idade mínima inválida').max(100),
  ageMax: z.number().min(0, 'Idade máxima inválida').max(100),
  gender: z.enum(['M', 'F']).optional(),
  locationIds: z.array(z.string()).min(1, 'Selecione pelo menos um local'),
  startDate: z.string().min(1, 'Data de início é obrigatória'),
  endDate: z.string().optional(),
  status: z.enum(['planejado', 'ativo', 'encerrado']).default('planejado'),
  allowPublicEnrollment: z.boolean().default(true),
})

export type ProjectFormData = z.infer<typeof projectSchema>

// Schema de Turma
export const classSchema = z.object({
  id: z.string().optional(),
  projectId: z.string().min(1, 'Projeto é obrigatório'),
  modalityId: z.string().min(1, 'Modalidade é obrigatória'),
  locationId: z.string().min(1, 'Local é obrigatório'),
  professorId: z.string().min(1, 'Professor é obrigatório'),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  schedule: z.array(z.object({
    dayOfWeek: z.number().min(0).max(6),
    startTime: z.string().regex(/^\d{2}:\d{2}$/, 'Formato inválido (HH:MM)'),
    endTime: z.string().regex(/^\d{2}:\d{2}$/, 'Formato inválido (HH:MM)'),
  })).min(1, 'Adicione pelo menos um horário'),
  capacity: z.number().min(1, 'Capacidade deve ser maior que 0').max(100),
  status: z.enum(['ativo', 'inativo', 'aguardando']).default('aguardando'),
})

export type ClassFormData = z.infer<typeof classSchema>

// Schema de Evento
export const eventSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres').max(100),
  description: z.string().min(10, 'Descrição deve ter no mínimo 10 caracteres'),
  modalityId: z.string().min(1, 'Modalidade é obrigatória'),
  startDate: z.string().min(1, 'Data de início é obrigatória'),
  endDate: z.string().min(1, 'Data de término é obrigatória'),
  location: z.string().min(3, 'Local é obrigatório'),
  capacity: z.number().min(1, 'Capacidade deve ser maior que 0'),
  registrationDeadline: z.string().optional(),
  categories: z.array(z.string()).min(1, 'Adicione pelo menos uma categoria'),
  status: z.enum(['planejado', 'aberto', 'andamento', 'encerrado', 'cancelado']).default('planejado'),
})

export type EventFormData = z.infer<typeof eventSchema>

// Schema de Modalidade
export const modalitySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres').max(50),
  description: z.string().optional(),
  icon: z.string().min(1, 'Ícone é obrigatório'),
})

export type ModalityFormData = z.infer<typeof modalitySchema>

// Schema de Local
export const locationSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres').max(100),
  address: z.string().min(5, 'Endereço é obrigatório'),
  type: z.enum(['ginásio', 'campo', 'quadra', 'escola', 'outro']),
  capacity: z.number().min(1, 'Capacidade deve ser maior que 0'),
  hasLighting: z.boolean().default(false),
  hasChangingRoom: z.boolean().default(false),
  notes: z.string().optional(),
})

export type LocationFormData = z.infer<typeof locationSchema>

// Schema de Professor
export const professorSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres').max(100),
  cpf: z.string().regex(cpfRegex, 'CPF inválido'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().regex(phoneRegex, 'Telefone inválido'),
  role: z.string().min(2, 'Cargo é obrigatório'),
  modalityIds: z.array(z.string()).min(1, 'Selecione pelo menos uma modalidade'),
  photo: z.string().optional(),
  status: z.enum(['ativo', 'inativo']).default('ativo'),
})

export type ProfessorFormData = z.infer<typeof professorSchema>

// Schema de Material
export const materialSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres').max(100),
  category: z.string().min(2, 'Categoria é obrigatória'),
  quantity: z.number().min(0, 'Quantidade não pode ser negativa'),
  unit: z.string().min(1, 'Unidade é obrigatória'),
  condition: z.enum(['novo', 'bom', 'regular', 'ruim']).default('bom'),
  status: z.enum(['disponível', 'alocado', 'manutenção', 'descartado']).default('disponível'),
  location: z.string().optional(),
  notes: z.string().optional(),
})

export type MaterialFormData = z.infer<typeof materialSchema>

// Schema de Solicitação de Transporte
export const transportRequestSchema = z.object({
  id: z.string().optional(),
  eventName: z.string().min(3, 'Nome do evento é obrigatório'),
  date: z.string().min(1, 'Data é obrigatória'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Formato inválido (HH:MM)'),
  destination: z.string().min(5, 'Destino é obrigatório'),
  numberOfAthletes: z.number().min(1, 'Número de atletas deve ser maior que 0'),
  requestedBy: z.string().min(3, 'Solicitante é obrigatório'),
  notes: z.string().optional(),
  status: z.enum(['pendente', 'aprovado', 'rejeitado', 'concluído']).default('pendente'),
})

export type TransportRequestFormData = z.infer<typeof transportRequestSchema>

// Schema de Ticket de Suporte
export const supportTicketSchema = z.object({
  id: z.string().optional(),
  subject: z.string().min(5, 'Assunto deve ter no mínimo 5 caracteres').max(100),
  description: z.string().min(10, 'Descrição deve ter no mínimo 10 caracteres'),
  priority: z.enum(['baixa', 'media', 'alta']).default('media'),
  status: z.enum(['aberto', 'em_analise', 'concluido', 'cancelado']).default('aberto'),
})

export type SupportTicketFormData = z.infer<typeof supportTicketSchema>

// Helper para formatar CPF
export const formatCPF = (value: string): string => {
  const numbers = value.replace(/\D/g, '')
  if (numbers.length <= 11) {
    return numbers
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
  }
  return value
}

// Helper para formatar telefone
export const formatPhone = (value: string): string => {
  const numbers = value.replace(/\D/g, '')
  if (numbers.length <= 11) {
    return numbers
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4,5})(\d{4})$/, '$1-$2')
  }
  return value
}

// Helper para formatar CEP
export const formatCEP = (value: string): string => {
  const numbers = value.replace(/\D/g, '')
  if (numbers.length <= 8) {
    return numbers.replace(/(\d{5})(\d)/, '$1-$2')
  }
  return value
}
