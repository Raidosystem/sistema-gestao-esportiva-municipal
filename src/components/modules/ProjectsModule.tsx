import { ModuleSection } from '@/components/ModuleSection'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'
import { Project, Modality, Location } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { MapPin, Users, CalendarBlank } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

interface ProjectsModuleProps {
  projects: Project[]
  modalities: Modality[]
  locations: Location[]
  onCreateNew: () => void
}

export function ProjectsModule({ projects, modalities, locations, onCreateNew }: ProjectsModuleProps) {
  const getModalityName = (id: string) => modalities.find((m) => m.id === id)?.name || 'N/A'
  const getLocationNames = (ids: string[]) =>
    ids.map((id) => locations.find((l) => l.id === id)?.name || 'N/A').join(', ')

  return (
    <ModuleSection
      title="Projetos Esportivos"
      description="Gerencie todos os projetos e programas esportivos do município"
      action={{
        label: 'Novo Projeto',
        onClick: onCreateNew,
      }}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <CardDescription>{getModalityName(project.modalityId)}</CardDescription>
                </div>
                <StatusBadge status={project.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>

              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5 text-muted-foreground" />
                  <span className="text-muted-foreground">{getLocationNames(project.locationIds)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {project.ageMin} - {project.ageMax} anos
                    {project.gender && ` • ${project.gender === 'M' ? 'Masculino' : 'Feminino'}`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarBlank size={16} className="text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {new Date(project.startDate).toLocaleDateString('pt-BR')}
                    {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString('pt-BR')}`}
                  </span>
                </div>
              </div>

              {project.allowPublicEnrollment && (
                <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                  Inscrições abertas
                </Badge>
              )}

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Ver Detalhes
                </Button>
                <Button variant="ghost" size="sm" className="flex-1">
                  Editar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {projects.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <Users size={48} className="mb-4 text-muted-foreground opacity-20" />
              <p className="text-muted-foreground">Nenhum projeto cadastrado</p>
              <Button onClick={onCreateNew} className="mt-4">
                Criar Primeiro Projeto
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </ModuleSection>
  )
}
