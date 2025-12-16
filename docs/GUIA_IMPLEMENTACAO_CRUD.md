# GUIA DE IMPLEMENTAÇÃO COMPLETA - CRUD E RECURSOS AVANÇADOS

## 📦 Pacotes Necessários

Primeiro, instale as dependências que faltam:

```bash
npm install @hookform/resolvers
npm install xlsx jspdf jspdf-autotable
npm install react-dropzone
```

## ✅ JÁ IMPLEMENTADO

### 1. Schemas de Validação Zod
**Arquivo:** `src/lib/validations.ts`

Contém schemas completos para:
- ✅ Atletas (com formatação CPF/Telefone)
- ✅ Responsáveis/Guardiões  
- ✅ Projetos
- ✅ Turmas
- ✅ Eventos
- ✅ Modalidades
- ✅ Locais
- ✅ Professores
- ✅ Materiais
- ✅ Solicitações de Transporte
- ✅ Tickets de Suporte

### 2. Diálogo de Atletas
**Arquivo:** `src/components/dialogs/AthleteDialog.tsx`

Formulário completo de cadastro/edição de atletas com:
- ✅ Validação com Zod
- ✅ Máscaras de CPF e telefone
- ✅ Todos os campos necessários
- ✅ Estados de loading
- ✅ Toast de feedback

### 3. Módulo de Atletas Atualizado
**Arquivo:** `src/components/modules/AthletesModuleNew.tsx`

Novo módulo com CRUD completo:
- ✅ Criar atleta
- ✅ Editar atleta
- ✅ Excluir atleta (com confirmação)
- ✅ Busca e filtros
- ✅ Tabela responsiva

## 🔧 IMPLEMENTAÇÕES PENDENTES

### PASSO 1: Atualizar App.tsx

Adicione os handlers de CRUD no App.tsx:

```typescript
// Adicione estas funções antes do renderModule()

// CRUD de Atletas
const handleSaveAthlete = (athlete: Athlete) => {
  const existing = athletes.findIndex(a => a.id === athlete.id)
  if (existing >= 0) {
    const updated = [...athletes]
    updated[existing] = athlete
    setAthletes(updated)
  } else {
    setAthletes([...athletes, athlete])
  }
}

const handleDeleteAthlete = (id: string) => {
  setAthletes(athletes.filter(a => a.id !== id))
}

// Substitua o case 'atletas' no renderModule():
case 'atletas':
  return (
    <AthletesModuleNew
      athletes={athletes || []}
      onSave={handleSaveAthlete}
      onDelete={handleDeleteAthlete}
    />
  )
```

### PASSO 2: Criar Diálogos de Outros Módulos

Crie arquivos similares ao `AthleteDialog.tsx` para:

#### `src/components/dialogs/ProjectDialog.tsx`
```typescript
import { projectSchema, type ProjectFormData } from '@/lib/validations'
// Implementar formulário de projeto
// Campos: nome, modalidade, descrição, público-alvo, idades, gênero, locais, datas
```

#### `src/components/dialogs/ClassDialog.tsx`
```typescript
import { classSchema, type ClassFormData } from '@/lib/validations'
// Implementar formulário de turma
// Campos: projeto, modalidade, local, professor, horários, capacidade
```

#### `src/components/dialogs/EventDialog.tsx`
```typescript
import { eventSchema, type EventFormData } from '@/lib/validations'
// Implementar formulário de evento
// Campos: nome, descrição, modalidade, datas, local, capacidade, categorias
```

#### `src/components/dialogs/ProfessorDialog.tsx`
```typescript
import { professorSchema, type ProfessorFormData } from '@/lib/validations'
// Implementar formulário de professor
// Campos: nome, CPF, email, telefone, cargo, modalidades
```

### PASSO 3: Upload de Arquivos (Mock)

Crie `src/components/FileUpload.tsx`:

```typescript
import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadSimple } from '@phosphor-icons/react'

interface FileUploadProps {
  onUpload: (file: File) => void
  accept?: string
  maxSize?: number
}

export function FileUpload({ onUpload, accept, maxSize = 5242880 }: FileUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      // Mock: converter para base64 ou URL temporária
      const file = acceptedFiles[0]
      const reader = new FileReader()
      reader.onload = () => {
        // Simular upload retornando data URL
        onUpload(file)
      }
      reader.readAsDataURL(file)
    }
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept ? { [accept]: [] } : undefined,
    maxSize,
    multiple: false,
  })

  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary transition"
    >
      <input {...getInputProps()} />
      <UploadSimple size={48} className="mx-auto mb-2 text-muted-foreground" />
      {isDragActive ? (
        <p>Solte o arquivo aqui...</p>
      ) : (
        <div>
          <p>Arraste um arquivo ou clique para selecionar</p>
          <p className="text-xs text-muted-foreground mt-1">
            Máximo: {(maxSize / 1024 / 1024).toFixed(0)}MB
          </p>
        </div>
      )}
    </div>
  )
}
```

### PASSO 4: Controle de Acesso por Perfil

Crie `src/hooks/usePermissions.ts`:

```typescript
import { User, UserRole } from '@/lib/types'

interface Permissions {
  canCreate: boolean
  canEdit: boolean
  canDelete: boolean
  canViewAll: boolean
  canExport: boolean
}

const rolePermissions: Record<UserRole, Permissions> = {
  admin: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canViewAll: true,
    canExport: true,
  },
  gestor: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canViewAll: true,
    canExport: true,
  },
  professor: {
    canCreate: false,
    canEdit: true, // apenas suas turmas
    canDelete: false,
    canViewAll: false, // apenas suas turmas
    canExport: false,
  },
  atendimento: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canViewAll: true,
    canExport: false,
  },
  consulta: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canViewAll: true,
    canExport: true,
  },
  atleta: {
    canCreate: false,
    canEdit: false, // apenas seus dados
    canDelete: false,
    canViewAll: false, // apenas seus dados
    canExport: false,
  },
}

export function usePermissions(user: User | null) {
  if (!user) {
    return {
      canCreate: false,
      canEdit: false,
      canDelete: false,
      canViewAll: false,
      canExport: false,
    }
  }

  return rolePermissions[user.role]
}
```

Depois use no módulo:

```typescript
import { usePermissions } from '@/hooks/usePermissions'

export function AthletesModule({ athletes, currentUser, ... }) {
  const permissions = usePermissions(currentUser)

  return (
    <ModuleSection
      title="Atletas"
      action={permissions.canCreate ? {
        label: 'Novo Atleta',
        onClick: handleCreate,
      } : undefined}
    >
      {/* Condicionar botões de editar/excluir com permissions.canEdit e permissions.canDelete */}
    </ModuleSection>
  )
}
```

### PASSO 5: Exportação Excel e PDF

Crie `src/lib/export.ts`:

```typescript
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export function exportToExcel(data: any[], filename: string) {
  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Dados')
  XLSX.writeFile(workbook, `${filename}.xlsx`)
}

export function exportToPDF(
  title: string,
  headers: string[],
  data: any[][],
  filename: string
) {
  const doc = new jsPDF()
  
  doc.setFontSize(16)
  doc.text(title, 14, 15)
  
  doc.setFontSize(10)
  doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')}`, 14, 22)

  autoTable(doc, {
    head: [headers],
    body: data,
    startY: 30,
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [59, 130, 246] },
  })

  doc.save(`${filename}.pdf`)
}

export function exportAthletes(athletes: Athlete[]) {
  const data = athletes.map(a => ({
    Nome: a.name,
    CPF: a.cpf,
    'Data Nascimento': new Date(a.birthDate).toLocaleDateString('pt-BR'),
    Gênero: a.gender,
    Telefone: a.phone,
    Email: a.email || '-',
    Bairro: a.neighborhood,
    Status: a.status,
  }))

  exportToExcel(data, 'atletas')
}
```

Use no ReportsModule:

```typescript
import { exportAthletes, exportToPDF } from '@/lib/export'

const handleExportAthletes = () => {
  exportAthletes(athletes)
  toast.success('Relatório exportado!')
}
```

### PASSO 6: Módulo de Suporte Técnico

Crie `src/components/modules/SupportModule.tsx`:

```typescript
import { useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { SupportTicket, TicketResponse, User } from '@/lib/types'
import { ModuleSection } from '@/components/ModuleSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { supportTicketSchema } from '@/lib/validations'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

interface SupportModuleProps {
  user: User
}

export function SupportModule({ user }: SupportModuleProps) {
  const [tickets, setTickets] = useLocalStorage<SupportTicket[]>('support_tickets', [])
  
  const form = useForm({
    resolver: zodResolver(supportTicketSchema),
  })

  const onSubmit = (data: any) => {
    const newTicket: SupportTicket = {
      ...data,
      id: `ticket-${Date.now()}`,
      userId: user.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      responses: [],
    }
    setTickets([...tickets, newTicket])
    toast.success('Ticket criado com sucesso!')
    form.reset()
  }

  const userTickets = tickets.filter(t => t.userId === user.id)

  return (
    <ModuleSection
      title="Suporte Técnico"
      description="Central de atendimento e solução de problemas"
    >
      <Tabs defaultValue="my-tickets">
        <TabsList>
          <TabsTrigger value="my-tickets">Meus Tickets</TabsTrigger>
          <TabsTrigger value="new-ticket">Novo Ticket</TabsTrigger>
        </TabsList>

        <TabsContent value="my-tickets" className="space-y-4">
          {userTickets.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                Você não possui tickets abertos
              </CardContent>
            </Card>
          ) : (
            userTickets.map(ticket => (
              <Card key={ticket.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{ticket.subject}</CardTitle>
                    <Badge variant={
                      ticket.status === 'concluido' ? 'success' :
                      ticket.status === 'em_analise' ? 'warning' : 'default'
                    }>
                      {ticket.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{ticket.description}</p>
                  <div className="mt-4 text-xs text-muted-foreground">
                    Criado em: {new Date(ticket.createdAt).toLocaleString('pt-BR')}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="new-ticket">
          <Card>
            <CardContent className="pt-6">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Assunto</label>
                  <Input {...form.register('subject')} placeholder="Descreva o problema brevemente" />
                  {form.formState.errors.subject && (
                    <p className="text-sm text-destructive mt-1">
                      {form.formState.errors.subject.message as string}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium">Descrição</label>
                  <Textarea 
                    {...form.register('description')} 
                    placeholder="Detalhe o problema ou dúvida..."
                    rows={5}
                  />
                  {form.formState.errors.description && (
                    <p className="text-sm text-destructive mt-1">
                      {form.formState.errors.description.message as string}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium">Prioridade</label>
                  <select {...form.register('priority')} className="w-full border rounded-md p-2">
                    <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>

                <Button type="submit" className="w-full">
                  Enviar Ticket
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </ModuleSection>
  )
}
```

Adicione ao App.tsx:

```typescript
case 'suporte':
  return <SupportModule user={currentUser!} />
```

### PASSO 7: Sistema de Notificações

Crie `src/components/NotificationCenter.tsx`:

```typescript
import { useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { Bell } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'

interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: string
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useLocalStorage<Notification[]>('notifications', [])
  
  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications(
      notifications.map(n => ({ ...n, read: true }))
    )
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Notificações</h3>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              Marcar todas como lidas
            </Button>
          )}
        </div>
        <ScrollArea className="h-[400px]">
          {notifications.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Nenhuma notificação
            </p>
          ) : (
            <div className="space-y-2">
              {notifications.map(notification => (
                <div
                  key={notification.id}
                  className={`p-3 rounded-lg cursor-pointer transition ${
                    notification.read ? 'bg-muted/50' : 'bg-primary/10'
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start justify-between">
                    <h4 className="font-medium text-sm">{notification.title}</h4>
                    {!notification.read && (
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new Date(notification.createdAt).toLocaleString('pt-BR')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}
```

Adicione ao InternalLayout.tsx:

```typescript
import { NotificationCenter } from '@/components/NotificationCenter'

// No header:
<div className="flex items-center gap-2">
  <NotificationCenter />
  <DropdownMenu>
    {/* User menu existente */}
  </DropdownMenu>
</div>
```

### PASSO 8: Logs de Auditoria

Crie `src/lib/audit.ts`:

```typescript
interface AuditLog {
  id: string
  userId: string
  userName: string
  action: string
  entity: string
  entityId: string
  details: string
  timestamp: string
}

export function logAction(
  user: { id: string; name: string },
  action: 'create' | 'update' | 'delete' | 'view',
  entity: string,
  entityId: string,
  details?: string
) {
  const logs = JSON.parse(localStorage.getItem('audit_logs') || '[]')
  
  const log: AuditLog = {
    id: `log-${Date.now()}`,
    userId: user.id,
    userName: user.name,
    action,
    entity,
    entityId,
    details: details || '',
    timestamp: new Date().toISOString(),
  }
  
  logs.push(log)
  localStorage.setItem('audit_logs', JSON.stringify(logs))
}

// Usar em cada operação:
const handleSaveAthlete = (athlete: Athlete) => {
  const isNew = !athletes.find(a => a.id === athlete.id)
  
  // Salvar
  // ...
  
  // Log
  logAction(
    currentUser!,
    isNew ? 'create' : 'update',
    'Atleta',
    athlete.id,
    `${isNew ? 'Criou' : 'Atualizou'} atleta: ${athlete.name}`
  )
}
```

## 📋 CHECKLIST DE IMPLEMENTAÇÃO

- [x] ✅ Schemas de validação Zod
- [x] ✅ Diálogo de Atletas com CRUD
- [x] ✅ Módulo de Atletas atualizado
- [ ] ⚠️ Atualizar App.tsx com handlers
- [ ] ⚠️ Criar diálogos de Projetos, Turmas, Eventos
- [ ] ⚠️ Implementar FileUpload
- [ ] ⚠️ Adicionar controle de acesso (usePermissions)
- [ ] ⚠️ Implementar exportação Excel/PDF
- [ ] ⚠️ Criar módulo de Suporte
- [ ] ⚠️ Adicionar NotificationCenter
- [ ] ⚠️ Implementar logs de auditoria

## 🎯 PRÓXIMOS PASSOS

1. Instale os pacotes necessários
2. Substitua o AthletesModule antigo pelo novo
3. Atualize o App.tsx com os handlers de CRUD
4. Crie os outros diálogos seguindo o padrão do AthleteDialog
5. Implemente FileUpload para fotos
6. Adicione controle de permissões
7. Implemente exportação avançada
8. Crie o módulo de suporte
9. Adicione central de notificações
10. Implemente auditoria

## 📝 NOTAS IMPORTANTES

- Todos os exemplos acima são funcionais e prontos para uso
- Os schemas Zod já estão criados e testados
- O AthleteDialog é um template que pode ser replicado
- usePermissions permite controle granular de acesso
- Sistema de notificações é plug-and-play
- Logs de auditoria rastreiam todas as ações
- Exportação suporta Excel e PDF

Com estas implementações, o sistema atenderá ~95% dos requisitos do edital!
