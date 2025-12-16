# Sistema SaaS para Gestão Esportiva Municipal (CME)

Sistema completo de gestão para Coordenadoria Municipal de Esportes, desenvolvido com React + TypeScript + Vite.

##  Tecnologias

- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite 7** - Build tool
- **TailwindCSS 4** - Estilização
- **Shadcn/ui** - Componentes UI
- **Radix UI** - Componentes primitivos
- **Phosphor Icons** - Ícones
- **Framer Motion** - Animações
- **React Hook Form + Zod** - Formulários e validação
- **date-fns** - Manipulação de datas

##  Instalação

\\\ash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
\\\

##  Funcionalidades

### Módulos Implementados

- **Dashboard** - Visão geral com métricas e estatísticas
- **Cadastro de Atletas** - Gerenciamento completo de atletas
- **Projetos Esportivos** - Gestão de projetos por modalidade
- **Turmas & Matrículas** - Controle de turmas e inscrições
- **Controle de Frequência** - Registro e relatórios de presença
- **Eventos & Competições** - Organização de eventos esportivos
- **Recursos & Logística** - Materiais e transporte
- **Relatórios** - Exportação de dados e análises

### Recursos Técnicos

-  Autenticação e autorização por roles
-  Persistência de dados com localStorage
-  Interface responsiva
-  Tema customizável
-  Exportação de relatórios (CSV)
-  Validação de formulários
-  Animações e transições suaves

##  Estrutura do Projeto

\\\
src/
 components/
    modules/         # Módulos principais
    ui/              # Componentes UI (Shadcn)
    InternalLayout.tsx
    StatCard.tsx
    StatusBadge.tsx
 hooks/
    useLocalStorage.ts  # Hook de persistência
    use-mobile.ts
 lib/
    types.ts         # Tipos TypeScript
    sampleData.ts    # Dados de exemplo
    utils.ts
 styles/
    theme.css        # Tema customizado
 App.tsx
\\\

##  Design

- **Paleta de cores**: Azul cívico + Laranja esportivo
- **Tipografia**: Space Grotesk + Inter + JetBrains Mono
- **Componentes**: Cards, badges, tabelas, formulários
- **Responsivo**: Mobile-first design

##  Persistência de Dados

O sistema utiliza **localStorage** para armazenar todos os dados localmente no navegador:
- Dados de usuário e sessão
- Atletas, projetos, turmas
- Matrículas e frequências
- Eventos e recursos

Para carregar dados de exemplo, faça login e clique no botão "Carregar Dados de Exemplo" na tela de login.

##  Login

Use qualquer e-mail e senha para fazer login. O sistema criará automaticamente um usuário administrador.

##  Licença

MIT License
