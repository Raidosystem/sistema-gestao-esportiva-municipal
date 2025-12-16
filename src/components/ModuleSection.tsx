import { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from '@phosphor-icons/react'

interface ModuleSectionProps {
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
    icon?: ReactNode
  }
  children: ReactNode
}

export function ModuleSection({ title, description, action, children }: ModuleSectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {action && (
          <Button onClick={action.onClick} className="gap-2">
            {action.icon || <Plus size={18} />}
            {action.label}
          </Button>
        )}
      </div>
      {children}
    </div>
  )
}
