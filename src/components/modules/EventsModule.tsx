import { ModuleSection } from '@/components/ModuleSection'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'
import { Event, Modality } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { MapPin, CalendarBlank, Users, Trophy } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface EventsModuleProps {
  events: Event[]
  modalities: Modality[]
  onCreateNew: () => void
}

export function EventsModule({ events, modalities, onCreateNew }: EventsModuleProps) {
  const getModalityName = (id: string) => modalities.find((m) => m.id === id)?.name || 'N/A'

  const upcomingEvents = events.filter((e) => ['planejado', 'inscricoes_abertas'].includes(e.status))
  const ongoingEvents = events.filter((e) => e.status === 'em_andamento')
  const completedEvents = events.filter((e) => e.status === 'finalizado')

  const renderEventCard = (event: Event) => (
    <Card key={event.id} className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{event.name}</CardTitle>
            <CardDescription>{getModalityName(event.modalityId)}</CardDescription>
          </div>
          <StatusBadge status={event.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="capitalize">
              {event.type}
            </Badge>
            {event.allowPublicRegistration && (
              <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                Inscrições públicas
              </Badge>
            )}
          </div>

          <div className="flex items-start gap-2">
            <CalendarBlank size={16} className="mt-0.5 text-muted-foreground" />
            <span className="text-muted-foreground">
              {new Date(event.startDate).toLocaleDateString('pt-BR')} -{' '}
              {new Date(event.endDate).toLocaleDateString('pt-BR')}
            </span>
          </div>

          <div className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 text-muted-foreground" />
            <span className="text-muted-foreground">
              {event.locationIds.length} {event.locationIds.length === 1 ? 'local' : 'locais'}
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Participantes</span>
            <span className="font-mono font-medium">
              {event.enrolled}/{event.capacity}
            </span>
          </div>
          <Progress value={(event.enrolled / event.capacity) * 100} className="h-2" />
        </div>

        {event.categories.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {event.categories.slice(0, 3).map((category) => (
              <Badge key={category} variant="secondary" className="text-xs">
                {category}
              </Badge>
            ))}
            {event.categories.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{event.categories.length - 3}
              </Badge>
            )}
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1">
            Ver Detalhes
          </Button>
          <Button variant="ghost" size="sm" className="flex-1">
            Gerenciar
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <ModuleSection
      title="Eventos & Competições"
      description="Gerencie campeonatos, torneios e eventos esportivos"
      action={{
        label: 'Novo Evento',
        onClick: onCreateNew,
      }}
    >
      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList>
          <TabsTrigger value="upcoming">
            Próximos ({upcomingEvents.length})
          </TabsTrigger>
          <TabsTrigger value="ongoing">
            Em Andamento ({ongoingEvents.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Finalizados ({completedEvents.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-6">
          {upcomingEvents.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Trophy size={48} className="mb-4 text-muted-foreground opacity-20" />
                <p className="text-muted-foreground">Nenhum evento próximo</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map(renderEventCard)}
            </div>
          )}
        </TabsContent>

        <TabsContent value="ongoing" className="space-y-6">
          {ongoingEvents.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Trophy size={48} className="mb-4 text-muted-foreground opacity-20" />
                <p className="text-muted-foreground">Nenhum evento em andamento</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ongoingEvents.map(renderEventCard)}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          {completedEvents.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Trophy size={48} className="mb-4 text-muted-foreground opacity-20" />
                <p className="text-muted-foreground">Nenhum evento finalizado</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {completedEvents.map(renderEventCard)}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </ModuleSection>
  )
}
