import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type Status = 
  | 'ativo' 
  | 'inativo' 
  | 'pendente' 
  | 'aprovado' 
  | 'recusado' 
  | 'cancelado'
  | 'aguardando'
  | 'concluido'
  | 'em_andamento'
  | 'planejado'
  | 'finalizado'
  | 'encerrado'
  | 'lista_espera'
  | 'inscricoes_abertas'
  | 'solicitado'
  | 'autorizado'
  | 'transferido'
  | 'confirmado'
  | 'eliminado'
  | 'aberto'
  | 'em_analise'

interface StatusBadgeProps {
  status: Status
  className?: string
}

const statusConfig: Record<Status, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; className: string }> = {
  ativo: { label: 'Ativo', variant: 'default', className: 'bg-success text-success-foreground' },
  inativo: { label: 'Inativo', variant: 'secondary', className: 'bg-muted text-muted-foreground' },
  pendente: { label: 'Pendente', variant: 'secondary', className: 'bg-warning text-warning-foreground' },
  aprovado: { label: 'Aprovado', variant: 'default', className: 'bg-success text-success-foreground' },
  recusado: { label: 'Recusado', variant: 'destructive', className: '' },
  cancelado: { label: 'Cancelado', variant: 'secondary', className: 'bg-muted text-muted-foreground' },
  aguardando: { label: 'Aguardando', variant: 'secondary', className: 'bg-warning text-warning-foreground' },
  concluido: { label: 'Concluído', variant: 'default', className: 'bg-success text-success-foreground' },
  em_andamento: { label: 'Em Andamento', variant: 'default', className: 'bg-primary text-primary-foreground' },
  planejado: { label: 'Planejado', variant: 'outline', className: '' },
  finalizado: { label: 'Finalizado', variant: 'secondary', className: 'bg-muted text-muted-foreground' },
  encerrado: { label: 'Encerrado', variant: 'secondary', className: 'bg-muted text-muted-foreground' },
  lista_espera: { label: 'Lista de Espera', variant: 'secondary', className: 'bg-warning/50 text-warning-foreground' },
  inscricoes_abertas: { label: 'Inscrições Abertas', variant: 'default', className: 'bg-accent text-accent-foreground' },
  solicitado: { label: 'Solicitado', variant: 'outline', className: '' },
  autorizado: { label: 'Autorizado', variant: 'default', className: 'bg-success text-success-foreground' },
  transferido: { label: 'Transferido', variant: 'secondary', className: 'bg-muted text-muted-foreground' },
  confirmado: { label: 'Confirmado', variant: 'default', className: 'bg-success text-success-foreground' },
  eliminado: { label: 'Eliminado', variant: 'destructive', className: '' },
  aberto: { label: 'Aberto', variant: 'default', className: 'bg-accent text-accent-foreground' },
  em_analise: { label: 'Em Análise', variant: 'secondary', className: 'bg-warning text-warning-foreground' },
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]
  
  return (
    <Badge 
      variant={config.variant}
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  )
}
