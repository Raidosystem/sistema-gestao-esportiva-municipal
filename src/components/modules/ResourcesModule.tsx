import { ModuleSection } from '@/components/ModuleSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Material, TransportRequest } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/StatusBadge'
import { Package, Truck, Warning } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface ResourcesModuleProps {
  materials: Material[]
  transportRequests: TransportRequest[]
  onCreateMaterial: () => void
  onCreateTransport: () => void
}

export function ResourcesModule({
  materials,
  transportRequests,
  onCreateMaterial,
  onCreateTransport,
}: ResourcesModuleProps) {
  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'bom':
        return 'bg-success text-success-foreground'
      case 'regular':
        return 'bg-warning text-warning-foreground'
      case 'danificado':
        return 'bg-destructive text-destructive-foreground'
      default:
        return ''
    }
  }

  return (
    <ModuleSection
      title="Recursos & Logística"
      description="Gerencie materiais esportivos e transporte para eventos"
    >
      <Tabs defaultValue="materials" className="space-y-6">
        <TabsList>
          <TabsTrigger value="materials">
            <Package className="mr-2" size={16} />
            Materiais Esportivos
          </TabsTrigger>
          <TabsTrigger value="transport">
            <Truck className="mr-2" size={16} />
            Transporte
          </TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="space-y-6">
          <div className="flex justify-end">
            <Button onClick={onCreateMaterial}>Adicionar Material</Button>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Material</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Disponível</TableHead>
                      <TableHead>Em Uso</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Condição</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {materials.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-32 text-center">
                          <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <Package size={48} className="opacity-20" />
                            <p>Nenhum material cadastrado</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      materials.map((material) => {
                        const available = material.quantity - material.inUse
                        const usageRate = (material.inUse / material.quantity) * 100

                        return (
                          <TableRow key={material.id}>
                            <TableCell className="font-medium">{material.name}</TableCell>
                            <TableCell className="text-muted-foreground">{material.type}</TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="font-mono text-sm">{available}</div>
                                <Progress value={100 - usageRate} className="h-1.5 w-16" />
                              </div>
                            </TableCell>
                            <TableCell className="font-mono">{material.inUse}</TableCell>
                            <TableCell className="font-mono">{material.quantity}</TableCell>
                            <TableCell>
                              <Badge className={getConditionColor(material.condition)} variant="secondary">
                                {material.condition.charAt(0).toUpperCase() + material.condition.slice(1)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex justify-end gap-2">
                                <Button variant="outline" size="sm">
                                  Alocar
                                </Button>
                                <Button variant="ghost" size="sm">
                                  Editar
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transport" className="space-y-6">
          <div className="flex justify-end">
            <Button onClick={onCreateTransport}>Solicitar Transporte</Button>
          </div>

          <div className="grid gap-4">
            {transportRequests.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <Truck size={48} className="mb-4 text-muted-foreground opacity-20" />
                  <p className="text-muted-foreground">Nenhuma solicitação de transporte</p>
                </CardContent>
              </Card>
            ) : (
              transportRequests.map((request) => (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-base">Transporte para Evento</CardTitle>
                        <p className="text-sm text-muted-foreground">{request.location}</p>
                      </div>
                      <StatusBadge status={request.status} />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Data</p>
                        <p className="font-medium">{new Date(request.date).toLocaleDateString('pt-BR')}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Horários</p>
                        <p className="font-medium">
                          {request.departureTime} - {request.returnTime}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Nº de Atletas</p>
                        <p className="font-mono font-medium">{request.numberOfAthletes}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Solicitado por</p>
                        <p className="font-medium">{request.requestedBy}</p>
                      </div>
                    </div>

                    {request.notes && (
                      <div className="rounded-lg bg-muted/50 p-3">
                        <p className="text-sm text-muted-foreground">{request.notes}</p>
                      </div>
                    )}

                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        Ver Detalhes
                      </Button>
                      {request.status === 'solicitado' && (
                        <Button size="sm" className="flex-1">
                          Autorizar
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </ModuleSection>
  )
}
