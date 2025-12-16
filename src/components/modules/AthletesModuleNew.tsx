import { useState } from 'react'
import { ModuleSection } from '@/components/ModuleSection'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatusBadge } from '@/components/StatusBadge'
import { MagnifyingGlass, PencilSimple, Trash, User } from '@phosphor-icons/react'
import { Athlete } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { AthleteDialog } from '@/components/dialogs/AthleteDialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'

interface AthletesModuleProps {
  athletes: Athlete[]
  onSave: (athlete: Athlete) => void
  onDelete: (id: string) => void
}

export function AthletesModule({ athletes, onSave, onDelete }: AthletesModuleProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | undefined>()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [athleteToDelete, setAthleteToDelete] = useState<string | null>(null)

  const filteredAthletes = athletes.filter((athlete) => {
    const matchesSearch =
      athlete.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      athlete.cpf.includes(searchTerm) ||
      athlete.email?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'all' || athlete.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleCreate = () => {
    setSelectedAthlete(undefined)
    setDialogOpen(true)
  }

  const handleEdit = (athlete: Athlete) => {
    setSelectedAthlete(athlete)
    setDialogOpen(true)
  }

  const handleDeleteClick = (id: string) => {
    setAthleteToDelete(id)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (athleteToDelete) {
      onDelete(athleteToDelete)
      toast.success('Atleta excluído com sucesso!')
      setDeleteDialogOpen(false)
      setAthleteToDelete(null)
    }
  }

  const getAge = (birthDate: string) => {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  return (
    <>
      <ModuleSection
        title="Cadastro de Atletas"
        description="Gerencie o cadastro completo de todos os atletas participantes dos projetos"
        action={{
          label: 'Novo Atleta',
          onClick: handleCreate,
        }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="mb-6 grid gap-4 md:grid-cols-3">
              <div className="relative md:col-span-2">
                <MagnifyingGlass
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  placeholder="Buscar por nome, CPF ou e-mail..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="ativo">Ativo</SelectItem>
                  <SelectItem value="inativo">Inativo</SelectItem>
                  <SelectItem value="aguardando">Aguardando</SelectItem>
                  <SelectItem value="transferido">Transferido</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Atleta</TableHead>
                    <TableHead>CPF</TableHead>
                    <TableHead>Idade</TableHead>
                    <TableHead>Gênero</TableHead>
                    <TableHead>Contato</TableHead>
                    <TableHead>Bairro</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAthletes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-24 text-center">
                        {searchTerm || statusFilter !== 'all'
                          ? 'Nenhum atleta encontrado com os filtros aplicados'
                          : 'Nenhum atleta cadastrado'}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredAthletes.map((athlete) => (
                      <TableRow key={athlete.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={athlete.photo} />
                              <AvatarFallback>
                                <User size={16} />
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{athlete.name}</div>
                              {athlete.email && (
                                <div className="text-xs text-muted-foreground">{athlete.email}</div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-xs">{athlete.cpf}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{getAge(athlete.birthDate)} anos</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {athlete.gender === 'M' ? 'Masculino' : athlete.gender === 'F' ? 'Feminino' : 'Outro'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{athlete.phone}</TableCell>
                        <TableCell>{athlete.neighborhood}</TableCell>
                        <TableCell>
                          <StatusBadge status={athlete.status} />
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(athlete)}
                            >
                              <PencilSimple size={16} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteClick(athlete.id)}
                            >
                              <Trash size={16} className="text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {filteredAthletes.length > 0 && (
              <div className="mt-4 text-sm text-muted-foreground">
                Mostrando {filteredAthletes.length} de {athletes.length} atletas
              </div>
            )}
          </CardContent>
        </Card>
      </ModuleSection>

      <AthleteDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        athlete={selectedAthlete}
        onSave={onSave}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir este atleta? Esta ação não pode ser desfeita e todos os dados associados serão perdidos.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
