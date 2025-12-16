import { Card, CardContent } from '@/components/ui/card'
import { Icon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface StatCardProps {
  title: string
  value: string | number
  icon: Icon
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export function StatCard({ title, value, icon: Icon, trend, className }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`hover:shadow-lg transition-shadow ${className}`}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <p className="text-3xl font-bold tracking-tight">{value}</p>
              {trend && (
                <div className="flex items-center gap-1 text-sm">
                  <span className={trend.isPositive ? 'text-success' : 'text-destructive'}>
                    {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
                  </span>
                  <span className="text-muted-foreground">vs. mês anterior</span>
                </div>
              )}
            </div>
            <div className="rounded-full bg-primary/10 p-3">
              <Icon className="h-6 w-6 text-primary" weight="duotone" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
