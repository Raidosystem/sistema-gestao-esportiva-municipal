import { ModuleSection } from '@/components/ModuleSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'
import { Class, Project, Professor, Location, Modality } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { MapPin, Clock, User, Users, CalendarCheck } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

interface ClassesModuleProps {
  classes: Class[]
  projects: Project[]
  professors: Professor[]
  locations: Location[]
  modalities: Modality[]
  onCreateNew: () => void
}

const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export function ClassesModule({
  classes,
  projects,
  professors,
  locations,
  modalities,
  onCreateNew,
}: ClassesModuleProps) {
  const getProjectName = (id: string) => projects.find((p) => p.id === id)?.name || 'N/A'
  const getProfessorName = (id: string) => professors.find((p) => p.id === id)?.name || 'N/A'
  const getLocationName = (id: string) => locations.find((l) => l.id === id)?.name || 'N/A'
  const getModalityName = (id: string) => modalities.find((m) => m.id === id)?.name || 'N/A'

  return (
    <ModuleSection
      title="Turmas & Matrículas"
      description="Gerencie turmas, horários, capacidades e matrículas de atletas"
      action={{
        label: 'Nova Turma',
        onClick: onCreateNew,
      }}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((classItem) => {
          const occupancyRate = (classItem.enrolled / classItem.capacity) * 100

          return (
            <Card key={classItem.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-1">
                    <CardTitle className="text-lg">{classItem.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{getModalityName(classItem.modalityId)}</p>
                  </div>
                  <StatusBadge status={classItem.status} />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <User size={16} className="text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Prof. {getProfessorName(classItem.professorId)}
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="mt-0.5 text-muted-foreground" />
                    <span className="text-muted-foreground">{getLocationName(classItem.locationId)}</span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Clock size={16} className="mt-0.5 text-muted-foreground" />
                    <div className="flex flex-wrap gap-1">
                      {classItem.schedule.map((schedule, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {daysOfWeek[schedule.dayOfWeek]} {schedule.startTime}-{schedule.endTime}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Vagas ocupadas</span>
                    <span className="font-mono font-medium">
                      {classItem.enrolled}/{classItem.capacity}
                    </span>
                  </div>
                  <Progress value={occupancyRate} className="h-2" />
                  {occupancyRate >= 100 && (
                    <p className="text-xs text-destructive">Turma lotada</p>
                  )}
                </div>

                <Badge variant="secondary" className="w-full justify-center">
                  {getProjectName(classItem.projectId)}
                </Badge>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Users size={14} />
                    Alunos
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 gap-2">
                    <CalendarCheck size={14} />
                    Frequência
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}

        {classes.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <Users size={48} className="mb-4 text-muted-foreground opacity-20" />
              <p className="text-muted-foreground">Nenhuma turma cadastrada</p>
              <Button onClick={onCreateNew} className="mt-4">
                Criar Primeira Turma
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </ModuleSection>
  )
}
