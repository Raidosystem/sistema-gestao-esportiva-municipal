import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { classSchema, type ClassFormData } from '@/lib/validations'
import { Class, Project, Modality, Location, Professor } from '@/lib/types'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Trash } from '@phosphor-icons/react'

const DAYS_MAP: Record<string, number> = {
  'domingo': 0,
  'segunda': 1,
  'terca': 2,
  'quarta': 3,
  'quinta': 4,
  'sexta': 5,
  'sabado': 6,
}

const DAYS_REVERSE: Record<number, string> = {
  0: 'domingo',
  1: 'segunda',
  2: 'terca',
  3: 'quarta',
  4: 'quinta',
  5: 'sexta',
  6: 'sabado',
}

interface ClassDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (classData: Class) => void
  classData?: Class | null
  projects: Project[]
  modalities: Modality[]
  locations: Location[]
  professors: Professor[]
}

export function ClassDialog({
  open,
  onOpenChange,
  onSave,
  classData,
  projects,
  modalities,
  locations,
  professors,
}: ClassDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<ClassFormData>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      name: '',
      projectId: '',
      modalityId: '',
      locationId: '',
      professorId: '',
      schedule: [{ dayOfWeek: 1, startTime: '08:00', endTime: '10:00' }],
      capacity: 30,
      status: 'ativo',
    },
  })

  const schedule = watch('schedule') || []

  useEffect(() => {
    if (classData) {
      reset({
        name: classData.name,
        projectId: classData.projectId,
        modalityId: classData.modalityId,
        locationId: classData.locationId,
        professorId: classData.professorId,
        schedule: classData.schedule,
        capacity: classData.capacity,
        status: classData.status,
      })
    } else {
      reset({
        name: '',
        projectId: '',
        modalityId: '',
        locationId: '',
        professorId: '',
        schedule: [{ dayOfWeek: 1, startTime: '08:00', endTime: '10:00' }],
        capacity: 30,
        status: 'ativo',
      })
    }
  }, [classData, reset])

  const onSubmit = (data: ClassFormData) => {
    const newClass: Class = {
      id: classData?.id || `class-${Date.now()}`,
      ...data,
      enrolled: classData?.enrolled || 0,
    }

    onSave(newClass)
    onOpenChange(false)
  }

  const addSchedule = () => {
    setValue('schedule', [...schedule, { dayOfWeek: 1, startTime: '08:00', endTime: '10:00' }])
  }

  const removeSchedule = (index: number) => {
    setValue('schedule', schedule.filter((_, i) => i !== index))
  }

  const updateSchedule = (index: number, field: 'dayOfWeek' | 'startTime' | 'endTime', value: string | number) => {
    const updated = [...schedule]
    updated[index] = { ...updated[index], [field]: value }
    setValue('schedule', updated)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{classData ? 'Editar Turma' : 'Nova Turma'}</DialogTitle>
          <DialogDescription>
            Configure os dados da turma esportiva
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="name">Nome da Turma *</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Ex: Futebol Infantil A - Manhã"
              />
              {errors.name && (
                <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="projectId">Projeto *</Label>
              <Select
                value={watch('projectId')}
                onValueChange={(value) => setValue('projectId', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o projeto" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.projectId && (
                <p className="text-sm text-destructive mt-1">{errors.projectId.message}</p>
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
              <Label htmlFor="locationId">Local *</Label>
              <Select
                value={watch('locationId')}
                onValueChange={(value) => setValue('locationId', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o local" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location.id} value={location.id}>
                      {location.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.locationId && (
                <p className="text-sm text-destructive mt-1">{errors.locationId.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="professorId">Professor *</Label>
              <Select
                value={watch('professorId')}
                onValueChange={(value) => setValue('professorId', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o professor" />
                </SelectTrigger>
                <SelectContent>
                  {professors.map((professor) => (
                    <SelectItem key={professor.id} value={professor.id}>
                      {professor.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.professorId && (
                <p className="text-sm text-destructive mt-1">{errors.professorId.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="capacity">Capacidade *</Label>
              <Input
                id="capacity"
                type="number"
                {...register('capacity', { valueAsNumber: true })}
                min={1}
                max={100}
              />
              {errors.capacity && (
                <p className="text-sm text-destructive mt-1">{errors.capacity.message}</p>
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
                  <SelectItem value="ativo">Ativo</SelectItem>
                  <SelectItem value="inativo">Inativo</SelectItem>
                  <SelectItem value="aguardando">Aguardando</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2">
              <div className="flex items-center justify-between mb-2">
                <Label>Horários *</Label>
                <Button type="button" size="sm" variant="outline" onClick={addSchedule}>
                  <Plus size={16} className="mr-1" />
                  Adicionar Horário
                </Button>
              </div>
              <div className="space-y-3">
                {schedule.map((item, index) => (
                  <div key={index} className="flex items-end gap-2 p-3 border rounded-lg">
                    <div className="flex-1">
                      <Label className="text-xs">Dia da Semana</Label>
                      <Select
                        value={DAYS_REVERSE[item.dayOfWeek]}
                        onValueChange={(value) => updateSchedule(index, 'dayOfWeek', DAYS_MAP[value])}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="domingo">Domingo</SelectItem>
                          <SelectItem value="segunda">Segunda</SelectItem>
                          <SelectItem value="terca">Terça</SelectItem>
                          <SelectItem value="quarta">Quarta</SelectItem>
                          <SelectItem value="quinta">Quinta</SelectItem>
                          <SelectItem value="sexta">Sexta</SelectItem>
                          <SelectItem value="sabado">Sábado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <Label className="text-xs">Início</Label>
                      <Input
                        type="time"
                        value={item.startTime}
                        onChange={(e) => updateSchedule(index, 'startTime', e.target.value)}
                      />
                    </div>
                    <div className="flex-1">
                      <Label className="text-xs">Término</Label>
                      <Input
                        type="time"
                        value={item.endTime}
                        onChange={(e) => updateSchedule(index, 'endTime', e.target.value)}
                      />
                    </div>
                    {schedule.length > 1 && (
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => removeSchedule(index)}
                      >
                        <Trash size={16} className="text-destructive" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              {errors.schedule && (
                <p className="text-sm text-destructive mt-1">{errors.schedule.message as string}</p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Salvando...' : 'Salvar Turma'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
