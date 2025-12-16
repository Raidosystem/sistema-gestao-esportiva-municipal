import { Athlete, Project, Class, Modality, Location, Professor, Enrollment, Attendance } from './types'
import { format, subDays, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from 'date-fns'

export const generateSampleAthletes = (): Athlete[] => {
  const firstNames = [
    'João', 'Maria', 'Pedro', 'Ana', 'Lucas', 'Julia', 'Gabriel', 'Beatriz',
    'Rafael', 'Carolina', 'Felipe', 'Larissa', 'Gustavo', 'Fernanda', 'Mateus',
    'Camila', 'Thiago', 'Amanda', 'Bruno', 'Juliana', 'Diego', 'Isabela',
    'Rodrigo', 'Patricia', 'André', 'Aline', 'Marcelo', 'Bruna', 'Vinicius', 'Mariana'
  ]
  const lastNames = [
    'Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Pereira', 'Costa', 'Ferreira',
    'Rodrigues', 'Almeida', 'Nascimento', 'Carvalho', 'Araujo', 'Ribeiro', 'Martins'
  ]
  const neighborhoods = ['Centro', 'Jardim das Flores', 'Vila Nova', 'Parque Industrial', 'Bela Vista']

  const athletes: Athlete[] = []
  
  for (let i = 0; i < 50; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const neighborhood = neighborhoods[Math.floor(Math.random() * neighborhoods.length)]
    
    athletes.push({
      id: `athlete-${i + 1}`,
      name: `${firstName} ${lastName}`,
      cpf: `${String(Math.floor(Math.random() * 1000000000)).padStart(9, '0')}-${String(Math.floor(Math.random() * 100)).padStart(2, '0')}`,
      birthDate: format(new Date(2005 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1), 'yyyy-MM-dd'),
      gender: Math.random() > 0.5 ? 'M' : 'F',
      address: `Rua ${Math.floor(Math.random() * 500) + 1}, ${neighborhood}`,
      neighborhood,
      phone: `(11) 9${String(Math.floor(Math.random() * 100000000)).padStart(8, '0')}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
      documents: [],
      medicalCertificate: Math.random() > 0.3,
      status: 'ativo',
      createdAt: format(subDays(new Date(), Math.floor(Math.random() * 90)), 'yyyy-MM-dd'),
      updatedAt: format(new Date(), 'yyyy-MM-dd'),
    })
  }
  
  return athletes
}

export const generateSampleModalities = (): Modality[] => {
  return [
    { id: 'mod-1', name: 'Futsal', description: 'Futebol de salão', icon: '⚽' },
    { id: 'mod-2', name: 'Vôlei', description: 'Voleibol', icon: '🏐' },
    { id: 'mod-3', name: 'Basquete', description: 'Basquetebol', icon: '🏀' },
    { id: 'mod-4', name: 'Handebol', description: 'Handebol', icon: '🤾' },
    { id: 'mod-5', name: 'Natação', description: 'Natação', icon: '🏊' },
    { id: 'mod-6', name: 'Atletismo', description: 'Atletismo', icon: '🏃' },
  ]
}

export const generateSampleLocations = (): Location[] => {
  return [
    {
      id: 'loc-1',
      name: 'Ginásio Municipal',
      address: 'Av. Principal, 100 - Centro',
      type: 'ginásio',
      capacity: 200,
      hasLighting: true,
      hasChangingRoom: true,
    },
    {
      id: 'loc-2',
      name: 'Quadra Esportiva Jardim das Flores',
      address: 'Rua das Flores, 50 - Jardim das Flores',
      type: 'quadra',
      capacity: 100,
      hasLighting: true,
      hasChangingRoom: false,
    },
    {
      id: 'loc-3',
      name: 'Complexo Aquático',
      address: 'Av. dos Esportes, 200 - Parque Industrial',
      type: 'outro',
      capacity: 150,
      hasLighting: true,
      hasChangingRoom: true,
    },
  ]
}

export const generateSampleProfessors = (): Professor[] => {
  return [
    {
      id: 'prof-1',
      name: 'Carlos Eduardo Silva',
      cpf: '123.456.789-00',
      email: 'carlos.silva@cme.gov.br',
      phone: '(11) 98765-4321',
      role: 'Professor',
      modalityIds: ['mod-1', 'mod-4'],
      status: 'ativo',
    },
    {
      id: 'prof-2',
      name: 'Mariana Costa Santos',
      cpf: '987.654.321-00',
      email: 'mariana.santos@cme.gov.br',
      phone: '(11) 98765-1234',
      role: 'Professora',
      modalityIds: ['mod-2', 'mod-3'],
      status: 'ativo',
    },
    {
      id: 'prof-3',
      name: 'Roberto Almeida',
      cpf: '456.789.123-00',
      email: 'roberto.almeida@cme.gov.br',
      phone: '(11) 98765-5678',
      role: 'Professor',
      modalityIds: ['mod-5', 'mod-6'],
      status: 'ativo',
    },
  ]
}

export const generateSampleProjects = (modalities: Modality[], locations: Location[]): Project[] => {
  return [
    {
      id: 'proj-1',
      name: 'Escola de Futsal',
      modalityId: 'mod-1',
      description: 'Projeto de formação de atletas de futsal',
      targetAudience: 'Crianças e adolescentes',
      ageMin: 8,
      ageMax: 16,
      locationIds: ['loc-1', 'loc-2'],
      startDate: format(subDays(new Date(), 90), 'yyyy-MM-dd'),
      status: 'ativo',
      allowPublicEnrollment: true,
      createdAt: format(subDays(new Date(), 90), 'yyyy-MM-dd'),
    },
    {
      id: 'proj-2',
      name: 'Vôlei Escolar',
      modalityId: 'mod-2',
      description: 'Desenvolvimento de habilidades em voleibol',
      targetAudience: 'Jovens estudantes',
      ageMin: 10,
      ageMax: 17,
      locationIds: ['loc-1'],
      startDate: format(subDays(new Date(), 60), 'yyyy-MM-dd'),
      status: 'ativo',
      allowPublicEnrollment: true,
      createdAt: format(subDays(new Date(), 60), 'yyyy-MM-dd'),
    },
    {
      id: 'proj-3',
      name: 'Natação para Todos',
      modalityId: 'mod-5',
      description: 'Aulas de natação para iniciantes',
      targetAudience: 'Todas as idades',
      ageMin: 6,
      ageMax: 60,
      locationIds: ['loc-3'],
      startDate: format(subDays(new Date(), 45), 'yyyy-MM-dd'),
      status: 'ativo',
      allowPublicEnrollment: true,
      createdAt: format(subDays(new Date(), 45), 'yyyy-MM-dd'),
    },
  ]
}

export const generateSampleClasses = (projects: Project[], professors: Professor[], locations: Location[]): Class[] => {
  return [
    {
      id: 'class-1',
      projectId: 'proj-1',
      modalityId: 'mod-1',
      locationId: 'loc-1',
      professorId: 'prof-1',
      name: 'Futsal Iniciante - Turma A',
      schedule: [
        { dayOfWeek: 2, startTime: '14:00', endTime: '16:00' },
        { dayOfWeek: 4, startTime: '14:00', endTime: '16:00' },
      ],
      capacity: 20,
      enrolled: 18,
      status: 'ativo',
    },
    {
      id: 'class-2',
      projectId: 'proj-1',
      modalityId: 'mod-1',
      locationId: 'loc-2',
      professorId: 'prof-1',
      name: 'Futsal Avançado - Turma B',
      schedule: [
        { dayOfWeek: 3, startTime: '16:00', endTime: '18:00' },
        { dayOfWeek: 5, startTime: '16:00', endTime: '18:00' },
      ],
      capacity: 20,
      enrolled: 15,
      status: 'ativo',
    },
    {
      id: 'class-3',
      projectId: 'proj-2',
      modalityId: 'mod-2',
      locationId: 'loc-1',
      professorId: 'prof-2',
      name: 'Vôlei Escolar - Turma A',
      schedule: [
        { dayOfWeek: 2, startTime: '09:00', endTime: '11:00' },
        { dayOfWeek: 4, startTime: '09:00', endTime: '11:00' },
      ],
      capacity: 15,
      enrolled: 12,
      status: 'ativo',
    },
    {
      id: 'class-4',
      projectId: 'proj-3',
      modalityId: 'mod-5',
      locationId: 'loc-3',
      professorId: 'prof-3',
      name: 'Natação Infantil',
      schedule: [
        { dayOfWeek: 1, startTime: '15:00', endTime: '16:00' },
        { dayOfWeek: 3, startTime: '15:00', endTime: '16:00' },
        { dayOfWeek: 5, startTime: '15:00', endTime: '16:00' },
      ],
      capacity: 15,
      enrolled: 14,
      status: 'ativo',
    },
  ]
}

export const generateSampleEnrollments = (athletes: Athlete[], classes: Class[]): Enrollment[] => {
  const enrollments: Enrollment[] = []
  
  classes.forEach((cls) => {
    const enrolledCount = cls.enrolled
    const selectedAthletes = athletes.slice(0, enrolledCount)
    
    selectedAthletes.forEach((athlete, index) => {
      enrollments.push({
        id: `enroll-${cls.id}-${athlete.id}`,
        athleteId: athlete.id,
        classId: cls.id,
        projectId: cls.projectId,
        enrollmentDate: format(subDays(new Date(), 60 - index), 'yyyy-MM-dd'),
        status: index < enrolledCount - 2 ? 'aprovado' : 'pendente',
        protocol: `PROT-${Date.now()}-${index}`,
      })
    })
  })
  
  return enrollments
}

export const generateSampleAttendances = (
  classes: Class[],
  enrollments: Enrollment[],
  daysBack: number = 30
): Attendance[] => {
  const attendances: Attendance[] = []
  const endDate = new Date()
  const startDate = subDays(endDate, daysBack)
  
  classes.forEach((cls) => {
    const classEnrollments = enrollments.filter(
      (e) => e.classId === cls.id && e.status === 'aprovado'
    )
    
    const classDays = cls.schedule.map((s) => s.dayOfWeek)
    
    const dateRange = eachDayOfInterval({ start: startDate, end: endDate })
    
    dateRange.forEach((date) => {
      const dayOfWeek = getDay(date)
      
      if (classDays.includes(dayOfWeek)) {
        classEnrollments.forEach((enrollment) => {
          const randomValue = Math.random()
          let status: 'presente' | 'ausente' | 'justificado'
          
          if (randomValue < 0.85) {
            status = 'presente'
          } else if (randomValue < 0.95) {
            status = 'ausente'
          } else {
            status = 'justificado'
          }
          
          attendances.push({
            id: `att-${cls.id}-${enrollment.athleteId}-${format(date, 'yyyy-MM-dd')}`,
            classId: cls.id,
            athleteId: enrollment.athleteId,
            date: format(date, 'yyyy-MM-dd'),
            status,
            recordedBy: 'system',
            recordedAt: format(date, "yyyy-MM-dd'T'HH:mm:ss"),
          })
        })
      }
    })
  })
  
  return attendances
}

export const initializeSampleData = () => {
  const modalities = generateSampleModalities()
  const locations = generateSampleLocations()
  const professors = generateSampleProfessors()
  const athletes = generateSampleAthletes()
  const projects = generateSampleProjects(modalities, locations)
  const classes = generateSampleClasses(projects, professors, locations)
  const enrollments = generateSampleEnrollments(athletes, classes)
  const attendances = generateSampleAttendances(classes, enrollments, 30)
  
  return {
    modalities,
    locations,
    professors,
    athletes,
    projects,
    classes,
    enrollments,
    attendances,
  }
}
