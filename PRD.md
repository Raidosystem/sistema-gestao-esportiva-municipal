# Planning Guide

A comprehensive SaaS platform for municipal sports coordination (CME) that manages athletes, projects, events, enrollments, resources, and provides both public access and internal administration with robust reporting capabilities.

**Experience Qualities**:
1. **Organized** - Complex information is presented in clearly separated cards and sections, making navigation intuitive and reducing cognitive load for administrators managing multiple projects simultaneously.
2. **Professional** - Clean, structured interface that communicates authority and reliability, appropriate for municipal government operations and public-facing services.
3. **Efficient** - Streamlined workflows for common tasks like enrollments, attendance tracking, and event management, minimizing clicks and time spent on administrative duties.

**Complexity Level**: Complex Application (advanced functionality, likely with multiple views)
This system requires multiple interconnected modules (athletes, projects, events, resources, reporting), role-based access control, data relationships between entities, and both public portal and internal administration interfaces.

## Essential Features

**Authentication & Authorization**
- Functionality: Multi-level authentication supporting public users (athletes), internal staff (professors, administrators), and system administrators with role-based permissions
- Purpose: Ensures data security and appropriate access levels for sensitive athlete information and administrative functions
- Trigger: User navigates to login page or attempts to access protected content
- Progression: User enters credentials → System validates and checks role → Redirects to appropriate dashboard (public area vs internal panel) → Session maintained with role-specific menu options
- Success criteria: Users can only access features appropriate to their role; first-time users are prompted to change password; password recovery works via email simulation

**Public Portal - Home & Information**
- Functionality: Public-facing website showcasing active projects, upcoming events, and enrollment opportunities without requiring login
- Purpose: Provides transparency to citizens and facilitates community engagement with municipal sports programs
- Trigger: User visits public URL or navigates from search engine
- Progression: Landing page with hero banner → Browse projects by modality/location → View event calendar → Access enrollment forms (if open) → Receive confirmation protocol
- Success criteria: Anonymous users can view all public information; enrollment forms capture complete data; confirmation numbers are generated

**Athlete Registration & Management**
- Functionality: Complete CRUD system for athlete profiles including personal data, guardian information (for minors), documents, and medical observations
- Purpose: Centralized database of all program participants with filterable search and complete history tracking
- Trigger: Staff member clicks "Cadastros" → "Atletas" → "Novo Atleta" or processes online enrollment
- Progression: Enter personal data → Add guardian (if minor) → Upload documents → Add medical notes → Save → Athlete appears in searchable list with status badge
- Success criteria: All required fields validated; documents stored securely; athlete can be enrolled in multiple projects; history is maintained

**Class & Enrollment Management**
- Functionality: Create and manage classes (turmas) linked to projects, assign professors, track capacity, and process enrollments with approval workflow
- Purpose: Organize participants into manageable groups with scheduling and capacity controls
- Trigger: Administrator creates class from project or processes enrollment request
- Progression: Define class (project + modality + location + schedule + capacity) → Assign professor → Enrollments added (approved/pending/rejected) → Capacity indicator updates → Attendance can be tracked
- Success criteria: Classes cannot exceed capacity; enrollments require approval; professors see their assigned classes; attendance history is recorded

**Event & Competition Management**
- Functionality: Plan and execute sporting events including registrations, bracket management, scheduling, and results tracking
- Purpose: Coordinate competitive events from planning through execution and results publication
- Trigger: Staff creates new event or public user browses event calendar
- Progression: Create event (name + modality + date + location + categories) → Open registrations → Manage teams/athletes → Generate brackets/schedules → Record results → Publish standings
- Success criteria: Events display on public calendar; registration windows are enforced; results are recorded and visible; classification tables generated

**Resource & Logistics Tracking**
- Functionality: Inventory management for sports materials and transportation coordination for events
- Purpose: Ensures adequate resources are available and tracks usage/condition across multiple projects
- Trigger: Staff accesses "Recursos & Logística" menu
- Progression: Register material (type + quantity + condition) → Allocate to project/class → Request transport for event (date + location + athletes) → Approve request → Mark complete
- Success criteria: Material quantities are tracked; conflicts in allocation are prevented; transport requests are logged with approval status

**Dashboard & Reporting**
- Functionality: Visual analytics dashboard and exportable reports covering athletes, projects, attendance, and events
- Purpose: Provides data-driven insights for municipal decision-making and program evaluation
- Trigger: User logs into internal panel or clicks "Relatórios"
- Progression: Dashboard loads with key metrics (active athletes, ongoing projects, attendance rates) → Charts display distributions → Click report type → Apply filters → View data table → Export to Excel/PDF
- Success criteria: Metrics update in real-time; charts are interactive; filters work correctly; exports contain complete filtered data

**Attendance Tracking**
- Functionality: Digital attendance recording for classes with present/absent/justified marking and frequency reports
- Purpose: Monitor participant engagement and comply with program requirements
- Trigger: Professor/staff opens class and clicks "Registrar frequência"
- Progression: Select class + date → List of enrolled athletes displays → Mark each as present/absent/justified → Add notes → Save → Frequency percentage updates in athlete profile
- Success criteria: Attendance is date-stamped; individual and class averages calculate correctly; historical attendance is preserved; reports can be exported to CSV; calendar view shows attendance patterns

**Attendance Calendar & Reports**
- Functionality: Visual calendar display showing days with recorded attendance and comprehensive frequency reports with export capabilities
- Purpose: Provide historical view of attendance patterns and generate compliance reports for program evaluation
- Trigger: Navigate to "Controle de Frequência" → "Visualização Calendário" or "Relatórios"
- Progression: Select class → Calendar displays with marked attendance days → View monthly statistics (attendance rate, enrolled count, days recorded) → Generate detailed report → Filter by month → Export to CSV
- Success criteria: Calendar highlights days with attendance; statistics update dynamically; reports show individual athlete breakdown with present/absent/justified counts and percentages; CSV export includes all filtered data

## Edge Case Handling

- **Enrollment capacity conflicts**: System prevents enrollment when class is full; displays "Lista de espera" (waitlist) option
- **Minor without guardian**: Form validation requires guardian information for athletes under 18; age calculated from birth date
- **Duplicate athlete registration**: CPF/RA validation checks for existing records; prompts to update rather than create duplicate
- **Event date conflicts**: Warns when creating events that overlap with existing events at same location
- **Document upload failures**: Displays clear error message; allows retry; enrollment can be saved as "pending documentation"
- **Session expiration**: Displays warning before timeout; auto-saves form data to prevent loss
- **Role permission violations**: Gracefully denies access with message rather than error; logs attempt for audit
- **Missing data in reports**: Displays "Sem dados" (no data) rather than empty space; suggests adding records
- **Inactive athletes in class**: Filters show only active by default; includes toggle to view inactive/transferred athletes

## Design Direction

The design should evoke institutional reliability and organizational clarity - appropriate for a municipal government platform while remaining modern and approachable. The interface must communicate professionalism and competence, inspiring confidence in staff users who manage sensitive data and public users seeking legitimate government services. Visual hierarchy should be unmistakable, with clear information architecture that makes complex multi-module navigation feel straightforward.

## Color Selection

A professional yet approachable palette grounded in civic blue tones with energetic sport-inspired accents.

- **Primary Color**: Deep civic blue `oklch(0.45 0.12 250)` - Communicates government authority, trust, and professionalism appropriate for municipal services
- **Secondary Colors**: Soft slate `oklch(0.88 0.01 250)` for panels and cards - provides neutral structure; Rich navy `oklch(0.25 0.08 250)` for navigation - establishes hierarchy
- **Accent Color**: Vibrant sport orange `oklch(0.68 0.18 45)` - Energetic highlight for CTAs, success states, and active indicators that reflects athletic dynamism
- **Foreground/Background Pairings**: 
  - Background white `oklch(0.99 0 0)`: Dark text `oklch(0.25 0.02 250)` - Ratio 13.2:1 ✓
  - Primary blue `oklch(0.45 0.12 250)`: White text `oklch(0.99 0 0)` - Ratio 8.1:1 ✓
  - Accent orange `oklch(0.68 0.18 45)`: Dark text `oklch(0.25 0.02 250)` - Ratio 5.8:1 ✓
  - Card background `oklch(0.98 0.005 250)`: Dark text `oklch(0.25 0.02 250)` - Ratio 12.8:1 ✓

## Font Selection

Typography should balance institutional formality with modern clarity, ensuring excellent readability for data-heavy administrative interfaces while remaining accessible.

- **Typographic Hierarchy**:
  - H1 (Module Headers): Space Grotesk Bold/32px/tight (-0.02em) - Distinctive geometric sans with technical precision
  - H2 (Section Titles): Space Grotesk Semibold/24px/tight (-0.01em)
  - H3 (Card Titles): Space Grotesk Medium/18px/normal
  - Body Text: Inter Regular/15px/relaxed (1.6) - Maximum legibility for forms and tables
  - Labels/Captions: Inter Medium/13px/normal - Clear hierarchy in dense information
  - Data/Metrics: JetBrains Mono Regular/14px/normal - Monospace for numbers and IDs ensures alignment

## Animations

Animations should emphasize organizational flow and state transitions - cards slide in smoothly when loading sections, panels expand elegantly to reveal details, and success confirmations provide satisfying micro-interactions. Use purposeful motion to guide users through multi-step workflows (enrollment, event creation) with progress indicators that animate. Hover states on cards should lift slightly with subtle shadows. Avoid flashy effects; prioritize smooth 300ms transitions that communicate state changes professionally.

## Component Selection

- **Components**: 
  - Card (with CardHeader, CardContent, CardFooter) - Primary container for all module sections and data displays
  - Tabs - Navigate between major sections within modules (e.g., "Dados Pessoais" / "Documentos" / "Histórico")
  - Dialog - Modal forms for creating/editing records without losing context
  - Table - Display athletes, enrollments, events with sortable columns
  - Badge - Status indicators (Ativo, Pendente, Concluído, Cancelado)
  - Button (with variants: default, outline, ghost) - Primary actions, secondary actions, and icon buttons
  - Input, Textarea, Select - Form controls with consistent styling
  - Calendar - Date selection for events and attendance
  - Separator - Visual dividers between card sections
  - ScrollArea - Manage long lists within fixed-height containers
  - Avatar - User profile displays and athlete photos
  - Progress - Capacity indicators and loading states
  - Alert - Validation messages and system notifications
  - Checkbox - Attendance marking and multi-select
  - Switch - Toggle features on/off (enrollment open, public visibility)

- **Customizations**: 
  - StatCard component - Dashboard metric displays with icon, value, label, and trend indicator
  - ModuleSection component - Consistent header with title, description, and action button
  - StatusBadge component - Color-coded status with icon (active=green, pending=orange, inactive=gray)
  - EnrollmentStepper component - Multi-step form progress indicator
  - AttendanceGrid component - Optimized checklist for marking attendance
  - FilterBar component - Consistent filter controls across list views

- **States**: Buttons should have distinct hover (shadow lifts, brightness increases 5%), active (scale 98%), and disabled (50% opacity) states. Inputs show focus with primary blue ring. Cards elevate on hover with shadow transition. Status badges pulse subtly when in "pending" state.

- **Icon Selection**: Phosphor icons with 24px default size - User, UserCircle, Users for athlete management; Calendar, Trophy, Medal for events; BookOpen, ChalkboardTeacher for classes; Package, Truck for resources; ChartBar, FileText for reports; Gear for settings; House for home.

- **Spacing**: Base unit of 4px - Card padding of 6 units (24px), section gaps of 4 units (16px), form field spacing of 3 units (12px), tight inline spacing of 2 units (8px). Generous whitespace between module sections (8 units/32px).

- **Mobile**: Single-column card layout on mobile; side navigation collapses to hamburger menu; tables convert to stacked cards showing key fields; multi-column forms stack vertically; dashboard stat cards stack 1-per-row; filters collapse into expandable panel; tabs convert to vertical accordion when exceeding viewport.
