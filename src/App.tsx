import { useState, useEffect } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { InternalLayout } from '@/components/InternalLayout'
import { DashboardModule } from '@/components/modules/DashboardModule'
import { AthletesModule } from '@/components/modules/AthletesModuleNew'
import { ProjectsModule } from '@/components/modules/ProjectsModule'
import { EventsModule } from '@/components/modules/EventsModule'
import { ClassesModule } from '@/components/modules/ClassesModule'
import { ResourcesModule } from '@/components/modules/ResourcesModule'
import { ReportsModule } from '@/components/modules/ReportsModule'
import { AttendanceModule } from '@/components/modules/AttendanceModule'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Trophy, Database } from '@phosphor-icons/react'
import { toast, Toaster } from 'sonner'
import { initializeSampleData } from '@/lib/sampleData'
import {
  User,
  Athlete,
  Project,
  Event,
  Class,
  Modality,
  Location,
  Professor,
  Enrollment,
  Material,
  TransportRequest,
  DashboardStats,
  Attendance,
} from '@/lib/types'

function App() {
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>('currentUser', null)
  const [currentModule, setCurrentModule] = useLocalStorage<string>('currentModule', 'dashboard')

  const [athletes, setAthletes] = useLocalStorage<Athlete[]>('athletes', [])
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', [])
  const [events] = useLocalStorage<Event[]>('events', [])
  const [classes, setClasses] = useLocalStorage<Class[]>('classes', [])
  const [modalities, setModalities] = useLocalStorage<Modality[]>('modalities', [])
  const [locations, setLocations] = useLocalStorage<Location[]>('locations', [])
  const [professors, setProfessors] = useLocalStorage<Professor[]>('professors', [])
  const [enrollments, setEnrollments] = useLocalStorage<Enrollment[]>('enrollments', [])
  const [materials] = useLocalStorage<Material[]>('materials', [])
  const [transportRequests] = useLocalStorage<TransportRequest[]>('transportRequests', [])
  const [attendances, setAttendances] = useLocalStorage<Attendance[]>('attendances', [])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showDataInit, setShowDataInit] = useState(false)

  useEffect(() => {
    if (athletes && athletes.length === 0) {
      setShowDataInit(true)
    }
  }, [athletes])

  const handleInitializeSampleData = () => {
    const sampleData = initializeSampleData()
    
    setAthletes(sampleData.athletes)
    setProjects(sampleData.projects)
    setClasses(sampleData.classes)
    setModalities(sampleData.modalities)
    setLocations(sampleData.locations)
    setProfessors(sampleData.professors)
    setEnrollments(sampleData.enrollments)
    setAttendances(sampleData.attendances)
    
    toast.success('Dados de exemplo carregados com sucesso!')
    setShowDataInit(false)
  }

  const handleLogin = () => {
    if (!email || !password) {
      toast.error('Por favor, preencha todos os campos')
      return
    }

    const mockUser: User = {
      id: '1',
      name: 'Administrador CME',
      email: email,
      role: 'admin',
      avatar: undefined,
      firstAccess: false,
    }

    setCurrentUser(mockUser)
    toast.success('Login realizado com sucesso!')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentModule('dashboard')
    toast.success('Logout realizado com sucesso!')
  }

  const dashboardStats: DashboardStats = {
    activeAthletes: athletes?.filter((a) => a.status === 'ativo').length || 0,
    activeProjects: projects?.filter((p) => p.status === 'ativo').length || 0,
    upcomingEvents: events?.filter((e) => ['planejado', 'inscricoes_abertas'].includes(e.status)).length || 0,
    averageAttendance: 87,
    pendingEnrollments: enrollments?.filter((e) => e.status === 'pendente').length || 0,
    pendingDocuments: athletes?.filter((a) => !a.medicalCertificate).length || 0,
  }

  const pendingEnrollments = enrollments?.filter((e) => e.status === 'pendente') || []
  const upcomingEvents = events
    ?.filter((e) => ['planejado', 'inscricoes_abertas'].includes(e.status))
    .slice(0, 3) || []

  if (!currentUser) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-primary/5 via-background to-accent/5 p-4">
          <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="space-y-1 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Trophy size={32} weight="fill" />
              </div>
              <CardTitle className="text-2xl">Sistema CME</CardTitle>
              <CardDescription>
                Sistema de Gestão Esportiva Municipal
                <br />
                Faça login para acessar o painel
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {showDataInit && (
                <Card className="border-accent bg-accent/5">
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center gap-3 text-center">
                      <Database size={32} className="text-accent" weight="duotone" />
                      <p className="text-sm text-muted-foreground">
                        Sistema sem dados. Carregar dados de exemplo para testar?
                      </p>
                      <Button onClick={handleInitializeSampleData} variant="outline" size="sm" className="w-full">
                        <Database className="mr-2" size={16} />
                        Carregar Dados de Exemplo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                />
              </div>
              <Button className="w-full" onClick={handleLogin}>
                Entrar
              </Button>
              <div className="text-center">
                <Button variant="link" size="sm" className="text-xs text-muted-foreground">
                  Esqueceu a senha?
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </>
    )
  }

  const renderModule = () => {
    switch (currentModule) {
      case 'dashboard':
        return (
          <DashboardModule
            stats={dashboardStats}
            pendingEnrollments={pendingEnrollments}
            upcomingEvents={upcomingEvents}
          />
        )
      case 'atletas':
        return (
          <AthletesModule
            athletes={athletes || []}
            onSave={(athlete) => {
              const existingIndex = athletes.findIndex(a => a.id === athlete.id)
              if (existingIndex >= 0) {
                const updated = [...athletes]
                updated[existingIndex] = athlete
                setAthletes(updated)
                toast.success('Atleta atualizado com sucesso!')
              } else {
                setAthletes([...athletes, athlete])
                toast.success('Atleta cadastrado com sucesso!')
              }
            }}
            onDelete={(id) => {
              setAthletes(athletes.filter(a => a.id !== id))
              toast.success('Atleta excluído com sucesso!')
            }}
          />
        )
      case 'projetos':
        return (
          <ProjectsModule
            projects={projects || []}
            modalities={modalities || []}
            locations={locations || []}
            onCreateNew={() => toast.info('Função de criar projeto em desenvolvimento')}
          />
        )
      case 'eventos':
        return (
          <EventsModule
            events={events || []}
            modalities={modalities || []}
            onCreateNew={() => toast.info('Função de criar evento em desenvolvimento')}
          />
        )
      case 'turmas':
        return (
          <ClassesModule
            classes={classes || []}
            projects={projects || []}
            professors={professors || []}
            locations={locations || []}
            modalities={modalities || []}
            onCreateNew={() => toast.info('Função de criar turma em desenvolvimento')}
          />
        )
      case 'frequencia':
        return (
          <AttendanceModule
            classes={classes || []}
            athletes={athletes || []}
            enrollments={enrollments || []}
            projects={projects || []}
            locations={locations || []}
            professors={professors || []}
            modalities={modalities || []}
          />
        )
      case 'recursos':
        return (
          <ResourcesModule
            materials={materials || []}
            transportRequests={transportRequests || []}
            onCreateMaterial={() => toast.info('Função de adicionar material em desenvolvimento')}
            onCreateTransport={() => toast.info('Função de solicitar transporte em desenvolvimento')}
          />
        )
      case 'relatorios':
        return (
          <ReportsModule 
            athletes={athletes || []}
            projects={projects || []}
            classes={classes || []}
            events={events || []}
            modalities={modalities || []}
            locations={locations || []}
            professors={professors || []}
          />
        )
      default:
        return (
          <div className="flex h-96 items-center justify-center">
            <Card className="w-full max-w-md">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Trophy size={48} className="mb-4 text-muted-foreground opacity-20" />
                <p className="text-muted-foreground">
                  Módulo "{currentModule || 'desconhecido'}" em desenvolvimento
                </p>
              </CardContent>
            </Card>
          </div>
        )
    }
  }

  return (
    <>
      <Toaster position="top-right" richColors />
      <InternalLayout
        currentModule={currentModule || 'dashboard'}
        onModuleChange={setCurrentModule}
        user={currentUser}
        onLogout={handleLogout}
      >
        {renderModule()}
      </InternalLayout>
    </>
  )
}

export default App
