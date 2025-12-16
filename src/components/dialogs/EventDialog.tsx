import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { eventSchema, type EventFormData } from '@/lib/validations'
import { Event, Modality } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, X } from '@phosphor-icons/react'

interface EventDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (event: Event) => void
  event?: Event | null
  modalities: Modality[]
}

export function EventDialog({
  open,
  onOpenChange,
  onSave,
  event,
  modalities,
}: EventDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      name: '',
      description: '',
      modalityId: '',
      startDate: '',
      endDate: '',
      location: '',
      capacity: 100,
      registrationDeadline: '',
      categories: [],
      status: 'planejado',
    },
  })

  const categories = watch('categories') || []
  const newCategory = watch('newCategory' as any) || ''

  useEffect(() => {
    if (event) {
      reset({
        name: event.name,
        description: event.description,
        modalityId: event.modalityId,
        startDate: event.startDate,
        endDate: event.endDate,
        location: '', // Local será texto descritivo
        capacity: event.capacity,
        registrationDeadline: '',
        categories: event.categories,
        status: event.status as any,
      })
    } else {
      reset({
        name: '',
        description: '',
        modalityId: '',
        startDate: '',
        endDate: '',
        location: '',
        capacity: 100,
        registrationDeadline: '',
        categories: [],
        status: 'planejado',
      })
    }
  }, [event, reset])

  const onSubmit = (data: EventFormData) => {
    const newEvent: Event = {
      id: event?.id || `event-${Date.now()}`,
      name: data.name,
      description: data.description,
      type: 'campeonato',
      modalityId: data.modalityId,
      locationIds: [], // Será implementado futuramente
      startDate: data.startDate,
      endDate: data.endDate,
      categories: data.categories,
      capacity: data.capacity,
      enrolled: event?.enrolled || 0,
      status: data.status as any,
      allowPublicRegistration: true,
      createdAt: event?.createdAt || new Date().toISOString(),
    }

    onSave(newEvent)
    onOpenChange(false)
  }

  const addCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setValue('categories', [...categories, newCategory.trim()])
      setValue('newCategory' as any, '')
    }
  }

  const removeCategory = (category: string) => {
    setValue('categories', categories.filter(c => c !== category))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{event ? 'Editar Evento' : 'Novo Evento'}</DialogTitle>
          <DialogDescription>
            Configure os detalhes do evento esportivo
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="name">Nome do Evento *</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Ex: Campeonato Municipal de Futebol 2025"
              />
              {errors.name && (
                <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
              )}
            </div>

            <div className="col-span-2">
              <Label htmlFor="description">Descrição *</Label>
              <Textarea
                id="description"
                {...register('description')}
                placeholder="Descreva o evento, regulamento e objetivos..."
                rows={3}
              />
              {errors.description && (
                <p className="text-sm text-destructive mt-1">{errors.description.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="modalityId">Modalidade *</Label>
              <Select
                value={watch('modalityId')}
                onValueChange={(value) => setValue('modalityId', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a modalidade" />
                </SelectTrigger>
                <SelectContent>
                  {modalities.map((modality) => (
                    <SelectItem key={modality.id} value={modality.id}>
                      {modality.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.modalityId && (
                <p className="text-sm text-destructive mt-1">{errors.modalityId.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={watch('status')}
                onValueChange={(value: any) => setValue('status', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planejado">Planejado</SelectItem>
                  <SelectItem value="aberto">Inscrições Abertas</SelectItem>
                  <SelectItem value="andamento">Em Andamento</SelectItem>
                  <SelectItem value="encerrado">Encerrado</SelectItem>
                  <SelectItem value="cancelado">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="startDate">Data de Início *</Label>
              <Input
                id="startDate"
                type="date"
                {...register('startDate')}
              />
              {errors.startDate && (
                <p className="text-sm text-destructive mt-1">{errors.startDate.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="endDate">Data de Término *</Label>
              <Input
                id="endDate"
                type="date"
                {...register('endDate')}
              />
              {errors.endDate && (
                <p className="text-sm text-destructive mt-1">{errors.endDate.message}</p>
              )}
            </div>

            <div className="col-span-2">
              <Label htmlFor="location">Local *</Label>
              <Input
                id="location"
                {...register('location')}
                placeholder="Ex: Ginásio Municipal de Esportes"
              />
              {errors.location && (
                <p className="text-sm text-destructive mt-1">{errors.location.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="capacity">Capacidade *</Label>
              <Input
                id="capacity"
                type="number"
                {...register('capacity', { valueAsNumber: true })}
                min={1}
              />
              {errors.capacity && (
                <p className="text-sm text-destructive mt-1">{errors.capacity.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="registrationDeadline">Prazo de Inscrição</Label>
              <Input
                id="registrationDeadline"
                type="date"
                {...register('registrationDeadline')}
              />
              {errors.registrationDeadline && (
                <p className="text-sm text-destructive mt-1">{errors.registrationDeadline.message}</p>
              )}
            </div>

            <div className="col-span-2">
              <Label>Categorias *</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  placeholder="Ex: Sub-12, Adulto, Feminino..."
                  value={newCategory}
                  onChange={(e) => setValue('newCategory' as any, e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      addCategory()
                    }
                  }}
                />
                <Button type="button" onClick={addCategory}>
                  <Plus size={16} />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <div
                    key={category}
                    className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                  >
                    <span>{category}</span>
                    <button
                      type="button"
                      onClick={() => removeCategory(category)}
                      className="hover:text-destructive"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              {errors.categories && (
                <p className="text-sm text-destructive mt-1">{errors.categories.message as string}</p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Salvando...' : 'Salvar Evento'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
