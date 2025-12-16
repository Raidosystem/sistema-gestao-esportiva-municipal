import { ModuleSection } from '@/components/ModuleSection'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Download, Users, FolderOpen, Trophy, CalendarCheck, FilePdf, FileXls } from '@phosphor-icons/react'
import { 
  exportAthletes, 
  exportProjects, 
  exportClasses, 
  exportEvents,
  exportAthletesPDF,
  exportProjectsPDF,
  exportClassesPDF,
} from '@/lib/export'
import { toast } from 'sonner'
import { Athlete, Project, Class, Event, Modality, Location, Professor } from '@/lib/types'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface ReportsModuleProps {
  athletes: Athlete[]
  projects: Project[]
  classes: Class[]
  events: Event[]
  modalities: Modality[]
  locations: Location[]
  professors: Professor[]
}

export function ReportsModule({ 
  athletes, 
  projects, 
  classes, 
  events, 
  modalities,
  locations,
  professors 
}: ReportsModuleProps) {
  
  const handleExport = (reportId: string, format: 'excel' | 'pdf') => {
    try {
      switch (reportId) {
        case 'athletes-by-modality':
        case 'athletes-by-age':
        case 'athletes-by-neighborhood':
          if (format === 'excel') {
            exportAthletes(athletes)
          } else {
            exportAthletesPDF(athletes)
          }
          break
        
        case 'projects-summary':
        case 'class-occupancy':
          if (format === 'excel') {
            exportProjects(projects, modalities)
          } else {
            exportProjectsPDF(projects, modalities)
          }
          break
        
        case 'attendance-average':
        case 'attendance-by-athlete':
          if (format === 'excel') {
            exportClasses(classes, projects, locations, professors)
          } else {
            exportClassesPDF(classes, projects, professors)
          }
          break
        
        case 'events-participation':
        case 'events-results':
          if (format === 'excel') {
            exportEvents(events, modalities)
          } else {
            toast.info('Exportação de eventos em PDF será implementada em breve')
          }
          break
        
        default:
          toast.info('Relatório em desenvolvimento')
      }
      
      toast.success(`Relatório exportado com sucesso em ${format.toUpperCase()}!`)
    } catch (error) {
      console.error('Erro ao exportar:', error)
      toast.error('Erro ao exportar relatório')
    }
  }
  const reports = [
    {
      id: 'athletes-by-modality',
      title: 'Atletas por Modalidade',
      description: 'Distribuição de atletas agrupados por modalidade esportiva',
      icon: Users,
      category: 'Atletas',
    },
    {
      id: 'athletes-by-age',
      title: 'Atletas por Faixa Etária',
      description: 'Análise demográfica dos participantes por idade',
      icon: Users,
      category: 'Atletas',
    },
    {
      id: 'athletes-by-neighborhood',
      title: 'Atletas por Bairro',
      description: 'Distribuição geográfica dos atletas cadastrados',
      icon: Users,
      category: 'Atletas',
    },
    {
      id: 'projects-summary',
      title: 'Resumo de Projetos',
      description: 'Projetos por período com número de turmas e alunos',
      icon: FolderOpen,
      category: 'Projetos',
    },
    {
      id: 'class-occupancy',
      title: 'Taxa de Ocupação de Vagas',
      description: 'Análise de capacidade e ocupação por turma',
      icon: FolderOpen,
      category: 'Projetos',
    },
    {
      id: 'attendance-average',
      title: 'Frequência Média',
      description: 'Média de frequência por turma e projeto',
      icon: CalendarCheck,
      category: 'Frequência',
    },
    {
      id: 'attendance-by-athlete',
      title: 'Frequência por Atleta',
      description: 'Histórico de presença individual dos atletas',
      icon: CalendarCheck,
      category: 'Frequência',
    },
    {
      id: 'events-participation',
      title: 'Participação em Eventos',
      description: 'Número de participantes por evento realizado',
      icon: Trophy,
      category: 'Eventos',
    },
    {
      id: 'events-results',
      title: 'Resultados de Competições',
      description: 'Classificações finais e medalhas por evento',
      icon: Trophy,
      category: 'Eventos',
    },
  ]

  const categories = Array.from(new Set(reports.map((r) => r.category)))

  return (
    <ModuleSection
      title="Relatórios"
      description="Exporte dados e gere relatórios para análise e tomada de decisão"
    >
      <div className="space-y-8">
        {categories.map((category) => {
          const categoryReports = reports.filter((r) => r.category === category)

          return (
            <div key={category} className="space-y-4">
              <h3 className="text-lg font-semibold">{category}</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {categoryReports.map((report) => {
                  const Icon = report.icon

                  return (
                    <Card key={report.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start gap-3">
                          <div className="rounded-lg bg-primary/10 p-2.5">
                            <Icon size={20} className="text-primary" />
                          </div>
                          <div className="flex-1 space-y-1">
                            <CardTitle className="text-base">{report.title}</CardTitle>
                            <CardDescription className="text-xs">
                              {report.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 gap-2"
                          onClick={() => toast.info('Visualização detalhada em desenvolvimento')}
                        >
                          <FileText size={14} />
                          Visualizar
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="sm" className="flex-1 gap-2">
                              <Download size={14} />
                              Exportar
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleExport(report.id, 'excel')}>
                              <FileXls size={16} className="mr-2 text-green-600" />
                              Exportar Excel
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleExport(report.id, 'pdf')}>
                              <FilePdf size={16} className="mr-2 text-red-600" />
                              Exportar PDF
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </ModuleSection>
  )
}
