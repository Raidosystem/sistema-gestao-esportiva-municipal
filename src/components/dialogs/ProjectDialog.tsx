import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { projectSchema, type ProjectFormData } from '@/lib/validations'
import { Project, Modality, Location } from '@/lib/types'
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
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'sonner'

interface ProjectDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (project: Project) => void
  project?: Project | null
  modalities: Modality[]
  locations: Location[]
}

export function ProjectDialog({
  open,
  onOpenChange,
  onSave,
  project,
  modalities,
  locations,
}: ProjectDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: '',
      modalityId: '',
      description: '',
      targetAudience: '',
      ageMin: 6,
      ageMax: 99,
      gender: undefined,
      locationIds: [],
      startDate: '',
      endDate: '',
      status: 'planejamento',
      allowPublicEnrollment: true,
    },
  })

  const selectedLocationIds = watch('locationIds') || []

  useEffect(() => {
    if (project) {
      reset({
        name: project.name,
        modalityId: project.modalityId,
        description: project.description,
        targetAudience: project.targetAudience,
        ageMin: project.ageMin,
        ageMax: project.ageMax,
        gender: project.gender,
        locationIds: project.locationIds,
        startDate: project.startDate,
        endDate: project.endDate,
        status: project.status,
        allowPublicEnrollment: project.allowPublicEnrollment,
      })
    } else {
      reset({
        name: '',
        modalityId: '',
        description: '',
        targetAudience: '',
        ageMin: 6,
        ageMax: 99,
        gender: undefined,
        locationIds: [],
        startDate: '',
        endDate: '',
        status: 'planejado',
        allowPublicEnrollment: true,
      })
    }
  }, [project, reset])

  const onSubmit = (data: ProjectFormData) => {
    const newProject: Project = {
      id: project?.id || `proj-${Date.now()}`,
      ...data,
      createdAt: project?.createdAt || new Date().toISOString(),
    }

    onSave(newProject)
    onOpenChange(false)
  }

  const toggleLocation = (locationId: string) => {
    const current = selectedLocationIds
    if (current.includes(locationId)) {
      setValue('locationIds', current.filter(id => id !== locationId))
    } else {
      setValue('locationIds', [...current, locationId])
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{project ? 'Editar Projeto' : 'Novo Projeto'}</DialogTitle>
          <DialogDescription>
            Preencha as informações do projeto esportivo
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="name">Nome do Projeto *</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Ex: Escolinha de Futebol 2025"
              />
              {errors.name && (
                <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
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
                  <SelectItem value="planejamento">Planejamento</SelectItem>
                  <SelectItem value="ativo">Ativo</SelectItem>
                  <SelectItem value="concluido">Concluído</SelectItem>
                  <SelectItem value="cancelado">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2">
              <Label htmlFor="description">Descrição *</Label>
              <Textarea
                id="description"
                {...register('description')}
                placeholder="Descreva os objetivos e características do projeto..."
                rows={3}
              />
              {errors.description && (
                <p className="text-sm text-destructive mt-1">{errors.description.message}</p>
              )}
            </div>

            <div className="col-span-2">
              <Label htmlFor="targetAudience">Público-Alvo *</Label>
              <Input
                id="targetAudience"
                {...register('targetAudience')}
                placeholder="Ex: Crianças e adolescentes da rede municipal"
              />
              {errors.targetAudience && (
                <p className="text-sm text-destructive mt-1">{errors.targetAudience.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="ageMin">Idade Mínima *</Label>
              <Input
                id="ageMin"
                type="number"
                {...register('ageMin', { valueAsNumber: true })}
                min={0}
                max={99}
              />
              {errors.ageMin && (
                <p className="text-sm text-destructive mt-1">{errors.ageMin.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="ageMax">Idade Máxima *</Label>
              <Input
                id="ageMax"
                type="number"
                {...register('ageMax', { valueAsNumber: true })}
                min={0}
                max={99}
              />
              {errors.ageMax && (
                <p className="text-sm text-destructive mt-1">{errors.ageMax.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="gender">Gênero</Label>
              <Select
                value={watch('gender') || 'todos'}
                onValueChange={(value) => setValue('gender', value === 'todos' ? undefined : value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="masculino">Masculino</SelectItem>
                  <SelectItem value="feminino">Feminino</SelectItem>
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
              <Label htmlFor="endDate">Data de Término</Label>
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
              <Label>Locais de Realização *</Label>
              <div className="border rounded-lg p-3 space-y-2 max-h-40 overflow-y-auto">
                {locations.map((location) => (
                  <div key={location.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`location-${location.id}`}
                      checked={selectedLocationIds.includes(location.id)}
                      onCheckedChange={() => toggleLocation(location.id)}
                    />
                    <Label
                      htmlFor={`location-${location.id}`}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {location.name} - {location.address}
                    </Label>
                  </div>
                ))}
              </div>
              {errors.locationIds && (
                <p className="text-sm text-destructive mt-1">{errors.locationIds.message}</p>
              )}
            </div>

            <div className="col-span-2 flex items-center space-x-2">
              <Checkbox
                id="allowPublicEnrollment"
                checked={watch('allowPublicEnrollment')}
                onCheckedChange={(checked) => setValue('allowPublicEnrollment', !!checked)}
              />
              <Label htmlFor="allowPublicEnrollment" className="text-sm font-normal cursor-pointer">
                Permitir inscrições abertas ao público
              </Label>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Salvando...' : 'Salvar Projeto'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
