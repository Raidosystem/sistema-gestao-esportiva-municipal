import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatCard } from '@/components/StatCard'
import { StatusBadge } from '@/components/StatusBadge'
import { Users, FolderOpen, Trophy, ChartBar, CalendarBlank, ClipboardText } from '@phosphor-icons/react'
import { DashboardStats, Enrollment, Event } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

interface DashboardModuleProps {
  stats: DashboardStats
  pendingEnrollments: Enrollment[]
  upcomingEvents: Event[]
}

export function DashboardModule({ stats, pendingEnrollments, upcomingEvents }: DashboardModuleProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Visão geral do sistema de gestão esportiva</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Atletas Ativos"
          value={stats.activeAthletes}
          icon={Users}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Projetos em Andamento"
          value={stats.activeProjects}
          icon={FolderOpen}
        />
        <StatCard
          title="Eventos Planejados"
          value={stats.upcomingEvents}
          icon={Trophy}
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Frequência Média"
          value={`${stats.averageAttendance}%`}
          icon={ChartBar}
          trend={{ value: 3, isPositive: false }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardText size={24} className="text-primary" />
              Pendências
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-muted/30 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Inscrições Aguardando Validação</p>
                  <p className="text-sm text-muted-foreground">
                    {stats.pendingEnrollments} matrículas para revisar
                  </p>
                </div>
                <Badge variant="secondary" className="bg-warning text-warning-foreground">
                  {stats.pendingEnrollments}
                </Badge>
              </div>
            </div>

            <div className="rounded-lg border bg-muted/30 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Documentos Pendentes</p>
                  <p className="text-sm text-muted-foreground">
                    {stats.pendingDocuments} atletas com documentação incompleta
                  </p>
                </div>
                <Badge variant="secondary" className="bg-warning text-warning-foreground">
                  {stats.pendingDocuments}
                </Badge>
              </div>
            </div>

            {pendingEnrollments.slice(0, 3).map((enrollment) => (
              <div key={enrollment.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Matrícula #{enrollment.protocol}</p>
                  <p className="text-xs text-muted-foreground">
                    Aguardando aprovação desde {new Date(enrollment.enrollmentDate).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <StatusBadge status={enrollment.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarBlank size={24} className="text-primary" />
              Próximos Eventos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <Trophy size={48} className="mx-auto mb-2 opacity-20" />
                <p>Nenhum evento programado</p>
              </div>
            ) : (
              upcomingEvents.map((event) => (
                <div key={event.id} className="space-y-2 border-b pb-4 last:border-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{event.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.startDate).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <StatusBadge status={event.status} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Inscrições</span>
                      <span className="font-mono font-medium">
                        {event.enrolled}/{event.capacity}
                      </span>
                    </div>
                    <Progress value={(event.enrolled / event.capacity) * 100} className="h-2" />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Distribuição de Atletas por Modalidade</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Futsal', count: 145, percentage: 32 },
              { name: 'Voleibol', count: 98, percentage: 22 },
              { name: 'Basquete', count: 76, percentage: 17 },
              { name: 'Atletismo', count: 64, percentage: 14 },
              { name: 'Judô', count: 52, percentage: 11 },
              { name: 'Natação', count: 18, percentage: 4 },
            ].map((modality) => (
              <div key={modality.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{modality.name}</span>
                  <span className="font-mono text-muted-foreground">{modality.count} atletas</span>
                </div>
                <Progress value={modality.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
