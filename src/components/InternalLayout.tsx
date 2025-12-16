import { ReactNode, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  House,
  ChartBar,
  Users,
  BookOpen,
  Trophy,
  Package,
  FileText,
  Gear,
  Question,
  List,
  SignOut,
  User,
  CalendarBlank,
  UsersThree,
  Chalkboard,
  MapPin,
  FolderOpen,
  ClipboardText,
  Truck,
  Megaphone,
  UserList,
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { User as UserType } from '@/lib/types'

interface InternalLayoutProps {
  children: ReactNode
  currentModule: string
  onModuleChange: (module: string) => void
  user: UserType
  onLogout: () => void
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: ChartBar },
  {
    id: 'cadastros',
    label: 'Cadastros',
    icon: Users,
    submenu: [
      { id: 'atletas', label: 'Atletas', icon: Users },
      { id: 'responsaveis', label: 'Responsáveis', icon: UsersThree },
      { id: 'projetos', label: 'Projetos', icon: FolderOpen },
      { id: 'modalidades', label: 'Modalidades', icon: Trophy },
      { id: 'locais', label: 'Locais', icon: MapPin },
      { id: 'professores', label: 'Professores', icon: Chalkboard },
    ],
  },
  { id: 'turmas', label: 'Turmas & Matrículas', icon: BookOpen },
  { id: 'frequencia', label: 'Controle de Frequência', icon: UserList },
  { id: 'eventos', label: 'Eventos & Competições', icon: Trophy },
  { id: 'recursos', label: 'Recursos & Logística', icon: Package },
  { id: 'relatorios', label: 'Relatórios', icon: FileText },
  { id: 'administracao', label: 'Administração', icon: Gear },
  { id: 'suporte', label: 'Suporte & Ajuda', icon: Question },
]

export function InternalLayout({ children, currentModule, onModuleChange, user, onLogout }: InternalLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  const handleMenuClick = (itemId: string, hasSubmenu: boolean) => {
    if (hasSubmenu) {
      setExpandedMenu(expandedMenu === itemId ? null : itemId)
    } else {
      onModuleChange(itemId)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-card shadow-sm">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              <List size={24} />
            </Button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Trophy size={24} weight="fill" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">CME</h1>
                <p className="text-xs text-muted-foreground">Sistema de Gestão Esportiva</p>
              </div>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="hidden text-left md:block">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2" size={16} />
                Perfil
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Gear className="mr-2" size={16} />
                Configurações
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout} className="text-destructive">
                <SignOut className="mr-2" size={16} />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="flex">
        <aside
          className={cn(
            'fixed inset-y-0 left-0 top-16 z-40 w-64 border-r bg-card transition-transform lg:relative lg:top-0 lg:translate-x-0',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <nav className="space-y-1 p-4">
            {menuItems.map((item) => {
              const Icon = item.icon
              const hasSubmenu = 'submenu' in item
              const isExpanded = expandedMenu === item.id
              const isActive = currentModule === item.id || (hasSubmenu && item.submenu?.some(sub => sub.id === currentModule))

              return (
                <div key={item.id}>
                  <Button
                    variant={isActive && !hasSubmenu ? 'secondary' : 'ghost'}
                    className={cn(
                      'w-full justify-start gap-3',
                      isActive && !hasSubmenu && 'bg-primary/10 text-primary hover:bg-primary/20'
                    )}
                    onClick={() => handleMenuClick(item.id, hasSubmenu)}
                  >
                    <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
                    <span className="flex-1 text-left">{item.label}</span>
                  </Button>

                  {hasSubmenu && isExpanded && 'submenu' in item && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-4">
                      {item.submenu?.map((subItem) => {
                        const SubIcon = subItem.icon
                        const isSubActive = currentModule === subItem.id

                        return (
                          <Button
                            key={subItem.id}
                            variant={isSubActive ? 'secondary' : 'ghost'}
                            size="sm"
                            className={cn(
                              'w-full justify-start gap-2',
                              isSubActive && 'bg-primary/10 text-primary hover:bg-primary/20'
                            )}
                            onClick={() => onModuleChange(subItem.id)}
                          >
                            <SubIcon size={16} weight={isSubActive ? 'fill' : 'regular'} />
                            {subItem.label}
                          </Button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 z-30 bg-background/80 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
