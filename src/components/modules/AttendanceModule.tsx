import { useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { CalendarBlank, ChartBar, CheckCircle, XCircle, Warning, UserList, Download } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, isSameDay, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Class, Athlete, Enrollment, Attendance, Project, Location, Professor, Modality } from '@/lib/types'
import { ModuleSection } from '@/components/ModuleSection'

interface AttendanceModuleProps {
  classes: Class[]
  athletes: Athlete[]
  enrollments: Enrollment[]
  projects: Project[]
  locations: Location[]
  professors: Professor[]
  modalities: Modality[]
}

interface AttendanceRecord {
  athleteId: string
  status: 'presente' | 'ausente' | 'justificado'
  notes: string
}

export function AttendanceModule({
  classes,
  athletes,
  enrollments,
  projects,
  locations,
  professors,
  modalities,
}: AttendanceModuleProps) {
  const [attendances, setAttendances] = useLocalStorage<Attendance[]>('attendances', [])
  const [selectedClass, setSelectedClass] = useState<string>('')
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, AttendanceRecord>>({})
  const [generalNotes, setGeneralNotes] = useState('')
  const [currentUser] = useLocalStorage<any>('currentUser', null)
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar')
  const [reportClassId, setReportClassId] = useState<string>('')
  const [reportMonth, setReportMonth] = useState<Date>(new Date())

  const selectedClassData = classes.find((c) => c.id === selectedClass)
  const enrolledAthletes = enrollments.filter(
    (e) => e.classId === selectedClass && e.status === 'aprovado'
  )

  const initializeAttendanceRecords = () => {
    const records: Record<string, AttendanceRecord> = {}
    enrolledAthletes.forEach((enrollment) => {
      const existingAttendance = (attendances || []).find(
        (a) =>
          a.classId === selectedClass &&
          a.athleteId === enrollment.athleteId &&
          a.date === format(selectedDate, 'yyyy-MM-dd')
      )

      records[enrollment.athleteId] = {
        athleteId: enrollment.athleteId,
        status: existingAttendance?.status || 'ausente',
        notes: existingAttendance?.notes || '',
      }
    })
    setAttendanceRecords(records)
  }

  const handleClassChange = (classId: string) => {
    setSelectedClass(classId)
    setAttendanceRecords({})
  }

  const handleLoadAttendance = () => {
    if (!selectedClass) {
      toast.error('Selecione uma turma')
      return
    }
    initializeAttendanceRecords()
  }

  const updateAttendanceStatus = (athleteId: string, status: 'presente' | 'ausente' | 'justificado') => {
    setAttendanceRecords((prev) => ({
      ...prev,
      [athleteId]: {
        ...prev[athleteId],
        athleteId,
        status,
      },
    }))
  }

  const handleSaveAttendance = () => {
    if (!selectedClass || Object.keys(attendanceRecords).length === 0) {
      toast.error('Nenhuma presença para registrar')
      return
    }

    const dateStr = format(selectedDate, 'yyyy-MM-dd')
    const timestamp = new Date().toISOString()

    setAttendances((current) => {
      const filtered = (current || []).filter(
        (a) => !(a.classId === selectedClass && a.date === dateStr)
      )

      const newAttendances = Object.values(attendanceRecords).map((record) => ({
        id: `attendance-${selectedClass}-${record.athleteId}-${dateStr}`,
        classId: selectedClass,
        athleteId: record.athleteId,
        date: dateStr,
        status: record.status,
        notes: record.notes || generalNotes,
        recordedBy: currentUser?.id || 'system',
        recordedAt: timestamp,
      }))

      return [...filtered, ...newAttendances]
    })

    toast.success('Frequência registrada com sucesso!')
    setAttendanceRecords({})
    setGeneralNotes('')
  }

  const getAttendanceForDate = (date: Date, classId: string) => {
    const dateStr = format(date, 'yyyy-MM-dd')
    return (attendances || []).filter((a) => a.classId === classId && a.date === dateStr)
  }

  const calculateAttendanceRate = (classId: string, startDate: Date, endDate: Date) => {
    const enrolledCount = enrollments.filter((e) => e.classId === classId && e.status === 'aprovado').length
    if (enrolledCount === 0) return 0

    const dateRange = eachDayOfInterval({ start: startDate, end: endDate })
    let totalPresent = 0
    let totalPossible = 0

    dateRange.forEach((date) => {
      const dayAttendances = getAttendanceForDate(date, classId)
      if (dayAttendances.length > 0) {
        totalPresent += dayAttendances.filter((a) => a.status === 'presente').length
        totalPossible += enrolledCount
      }
    })

    return totalPossible > 0 ? Math.round((totalPresent / totalPossible) * 100) : 0
  }

  const calculateAthleteAttendanceRate = (athleteId: string, classId: string, startDate: Date, endDate: Date) => {
    const dateRange = eachDayOfInterval({ start: startDate, end: endDate })
    let totalPresent = 0
    let totalDays = 0

    dateRange.forEach((date) => {
      const dateStr = format(date, 'yyyy-MM-dd')
      const attendance = (attendances || []).find(
        (a) => a.classId === classId && a.athleteId === athleteId && a.date === dateStr
      )
      if (attendance) {
        totalDays++
        if (attendance.status === 'presente') {
          totalPresent++
        }
      }
    })

    return totalDays > 0 ? Math.round((totalPresent / totalDays) * 100) : 0
  }

  const exportAttendanceReport = () => {
    if (!reportClassId) {
      toast.error('Selecione uma turma para gerar o relatório')
      return
    }

    const startDate = startOfMonth(reportMonth)
    const endDate = endOfMonth(reportMonth)
    const classData = classes.find((c) => c.id === reportClassId)
    const enrolledInClass = enrollments.filter((e) => e.classId === reportClassId && e.status === 'aprovado')

    let csvContent = `Relatório de Frequência - ${classData?.name}\n`
    csvContent += `Período: ${format(startDate, 'dd/MM/yyyy', { locale: ptBR })} a ${format(endDate, 'dd/MM/yyyy', { locale: ptBR })}\n\n`
    csvContent += `Atleta,Presenças,Faltas,Justificadas,Taxa de Presença\n`

    enrolledInClass.forEach((enrollment) => {
      const athlete = athletes.find((a) => a.id === enrollment.athleteId)
      if (!athlete) return

      const dateRange = eachDayOfInterval({ start: startDate, end: endDate })
      let presente = 0
      let ausente = 0
      let justificado = 0

      dateRange.forEach((date) => {
        const dateStr = format(date, 'yyyy-MM-dd')
        const attendance = (attendances || []).find(
          (a) => a.classId === reportClassId && a.athleteId === athlete.id && a.date === dateStr
        )
        if (attendance) {
          if (attendance.status === 'presente') presente++
          else if (attendance.status === 'ausente') ausente++
          else if (attendance.status === 'justificado') justificado++
        }
      })

      const total = presente + ausente + justificado
      const rate = total > 0 ? Math.round((presente / total) * 100) : 0

      csvContent += `${athlete.name},${presente},${ausente},${justificado},${rate}%\n`
    })

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `frequencia-${classData?.name}-${format(reportMonth, 'MM-yyyy')}.csv`
    link.click()

    toast.success('Relatório exportado com sucesso!')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <UserList size={24} weight="duotone" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Controle de Frequência</h2>
          <p className="text-sm text-muted-foreground">Registre presenças e acompanhe a frequência dos atletas</p>
        </div>
      </div>

      <Tabs defaultValue="register" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="register">Registrar Frequência</TabsTrigger>
          <TabsTrigger value="calendar">Visualização Calendário</TabsTrigger>
          <TabsTrigger value="reports">Relatórios</TabsTrigger>
        </TabsList>

        <TabsContent value="register" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Registro de Presença</CardTitle>
              <CardDescription>Selecione a turma e a data para registrar a frequência</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Turma</Label>
                  <Select value={selectedClass} onValueChange={handleClassChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma turma" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((cls) => {
                        const project = projects.find((p) => p.id === cls.projectId)
                        const location = locations.find((l) => l.id === cls.locationId)
                        return (
                          <SelectItem key={cls.id} value={cls.id}>
                            {cls.name} - {project?.name} ({location?.name})
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Data</Label>
                  <div className="flex gap-2">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => date && setSelectedDate(date)}
                      className="rounded-md border"
                      locale={ptBR}
                    />
                  </div>
                </div>
              </div>

              {selectedClass && (
                <Button onClick={handleLoadAttendance} className="w-full">
                  <CalendarBlank className="mr-2" size={20} />
                  Carregar Lista de Presença
                </Button>
              )}

              {Object.keys(attendanceRecords).length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">
                        Lista de Presença - {format(selectedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                      </h3>
                      <div className="flex gap-2 text-sm">
                        <Badge variant="outline">
                          <CheckCircle className="mr-1" size={16} weight="fill" />
                          {Object.values(attendanceRecords).filter((r) => r.status === 'presente').length} Presentes
                        </Badge>
                        <Badge variant="outline">
                          <XCircle className="mr-1" size={16} weight="fill" />
                          {Object.values(attendanceRecords).filter((r) => r.status === 'ausente').length} Ausentes
                        </Badge>
                        <Badge variant="outline">
                          <Warning className="mr-1" size={16} weight="fill" />
                          {Object.values(attendanceRecords).filter((r) => r.status === 'justificado').length}{' '}
                          Justificados
                        </Badge>
                      </div>
                    </div>

                    <ScrollArea className="h-[400px] rounded-md border p-4">
                      <div className="space-y-3">
                        {enrolledAthletes.map((enrollment) => {
                          const athlete = athletes.find((a) => a.id === enrollment.athleteId)
                          if (!athlete) return null

                          const record = attendanceRecords[athlete.id]
                          if (!record) return null

                          return (
                            <div key={athlete.id} className="flex items-center justify-between rounded-lg border p-3">
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  <AvatarImage src={athlete.photo} />
                                  <AvatarFallback>{athlete.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{athlete.name}</p>
                                  <p className="text-sm text-muted-foreground">{athlete.cpf}</p>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant={record.status === 'presente' ? 'default' : 'outline'}
                                  onClick={() => updateAttendanceStatus(athlete.id, 'presente')}
                                  className={
                                    record.status === 'presente'
                                      ? 'bg-success text-success-foreground hover:bg-success/90'
                                      : ''
                                  }
                                >
                                  <CheckCircle className="mr-1" size={16} weight="fill" />
                                  Presente
                                </Button>
                                <Button
                                  size="sm"
                                  variant={record.status === 'ausente' ? 'default' : 'outline'}
                                  onClick={() => updateAttendanceStatus(athlete.id, 'ausente')}
                                  className={
                                    record.status === 'ausente'
                                      ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                                      : ''
                                  }
                                >
                                  <XCircle className="mr-1" size={16} weight="fill" />
                                  Ausente
                                </Button>
                                <Button
                                  size="sm"
                                  variant={record.status === 'justificado' ? 'default' : 'outline'}
                                  onClick={() => updateAttendanceStatus(athlete.id, 'justificado')}
                                  className={
                                    record.status === 'justificado'
                                      ? 'bg-warning text-warning-foreground hover:bg-warning/90'
                                      : ''
                                  }
                                >
                                  <Warning className="mr-1" size={16} weight="fill" />
                                  Justificado
                                </Button>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </ScrollArea>

                    <div className="space-y-2">
                      <Label>Observações Gerais (Opcional)</Label>
                      <Textarea
                        placeholder="Adicione observações sobre a aula de hoje..."
                        value={generalNotes}
                        onChange={(e) => setGeneralNotes(e.target.value)}
                        rows={3}
                      />
                    </div>

                    <Button onClick={handleSaveAttendance} className="w-full" size="lg">
                      <CheckCircle className="mr-2" size={20} weight="fill" />
                      Salvar Frequência
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Visualização de Frequência</CardTitle>
                  <CardDescription>Acompanhe a frequência das turmas por calendário</CardDescription>
                </div>
                <Select value={reportClassId} onValueChange={setReportClassId}>
                  <SelectTrigger className="w-[300px]">
                    <SelectValue placeholder="Selecione uma turma" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => {
                      const project = projects.find((p) => p.id === cls.projectId)
                      return (
                        <SelectItem key={cls.id} value={cls.id}>
                          {cls.name} - {project?.name}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              {reportClassId ? (
                <div className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Taxa de Frequência (Mês Atual)</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-success">
                          {calculateAttendanceRate(reportClassId, startOfMonth(new Date()), endOfMonth(new Date()))}%
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Atletas Matriculados</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold">
                          {enrollments.filter((e) => e.classId === reportClassId && e.status === 'aprovado').length}
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Dias com Registro</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold">
                          {
                            new Set(
                              (attendances || []).filter((a) => a.classId === reportClassId).map((a) => a.date)
                            ).size
                          }
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="rounded-lg border p-4">
                    <Calendar
                      mode="single"
                      selected={reportMonth}
                      onSelect={(date) => date && setReportMonth(date)}
                      className="mx-auto"
                      locale={ptBR}
                      modifiers={{
                        hasAttendance: (date) => {
                          const dateStr = format(date, 'yyyy-MM-dd')
                          return (attendances || []).some((a) => a.classId === reportClassId && a.date === dateStr)
                        },
                      }}
                      modifiersStyles={{
                        hasAttendance: {
                          fontWeight: 'bold',
                          backgroundColor: 'var(--color-success)',
                          color: 'var(--color-success-foreground)',
                        },
                      }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex h-64 items-center justify-center text-muted-foreground">
                  <p>Selecione uma turma para visualizar o calendário de frequência</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Relatórios de Frequência</CardTitle>
              <CardDescription>Gere relatórios detalhados de frequência por turma e período</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Turma</Label>
                  <Select value={reportClassId} onValueChange={setReportClassId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma turma" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((cls) => {
                        const project = projects.find((p) => p.id === cls.projectId)
                        const location = locations.find((l) => l.id === cls.locationId)
                        return (
                          <SelectItem key={cls.id} value={cls.id}>
                            {cls.name} - {project?.name} ({location?.name})
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Mês de Referência</Label>
                  <Calendar
                    mode="single"
                    selected={reportMonth}
                    onSelect={(date) => date && setReportMonth(date)}
                    className="rounded-md border"
                    locale={ptBR}
                  />
                </div>
              </div>

              {reportClassId && (
                <>
                  <Separator />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">
                        Frequência - {format(reportMonth, 'MMMM/yyyy', { locale: ptBR })}
                      </h3>
                      <Button onClick={exportAttendanceReport}>
                        <Download className="mr-2" size={20} />
                        Exportar CSV
                      </Button>
                    </div>

                    <ScrollArea className="h-[500px] rounded-md border">
                      <div className="p-4">
                        <table className="w-full">
                          <thead className="border-b">
                            <tr className="text-left">
                              <th className="pb-3 font-semibold">Atleta</th>
                              <th className="pb-3 text-center font-semibold">Presenças</th>
                              <th className="pb-3 text-center font-semibold">Faltas</th>
                              <th className="pb-3 text-center font-semibold">Justificadas</th>
                              <th className="pb-3 text-center font-semibold">Taxa de Presença</th>
                            </tr>
                          </thead>
                          <tbody>
                            {enrollments
                              .filter((e) => e.classId === reportClassId && e.status === 'aprovado')
                              .map((enrollment) => {
                                const athlete = athletes.find((a) => a.id === enrollment.athleteId)
                                if (!athlete) return null

                                const startDate = startOfMonth(reportMonth)
                                const endDate = endOfMonth(reportMonth)
                                const dateRange = eachDayOfInterval({ start: startDate, end: endDate })

                                let presente = 0
                                let ausente = 0
                                let justificado = 0

                                dateRange.forEach((date) => {
                                  const dateStr = format(date, 'yyyy-MM-dd')
                                  const attendance = (attendances || []).find(
                                    (a) =>
                                      a.classId === reportClassId &&
                                      a.athleteId === athlete.id &&
                                      a.date === dateStr
                                  )
                                  if (attendance) {
                                    if (attendance.status === 'presente') presente++
                                    else if (attendance.status === 'ausente') ausente++
                                    else if (attendance.status === 'justificado') justificado++
                                  }
                                })

                                const total = presente + ausente + justificado
                                const rate = total > 0 ? Math.round((presente / total) * 100) : 0

                                return (
                                  <tr key={athlete.id} className="border-b">
                                    <td className="py-3">
                                      <div className="flex items-center gap-2">
                                        <Avatar className="h-8 w-8">
                                          <AvatarImage src={athlete.photo} />
                                          <AvatarFallback>
                                            {athlete.name.substring(0, 2).toUpperCase()}
                                          </AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{athlete.name}</span>
                                      </div>
                                    </td>
                                    <td className="text-center">
                                      <Badge variant="outline" className="bg-success/10 text-success">
                                        {presente}
                                      </Badge>
                                    </td>
                                    <td className="text-center">
                                      <Badge variant="outline" className="bg-destructive/10 text-destructive">
                                        {ausente}
                                      </Badge>
                                    </td>
                                    <td className="text-center">
                                      <Badge variant="outline" className="bg-warning/10 text-warning">
                                        {justificado}
                                      </Badge>
                                    </td>
                                    <td className="text-center">
                                      <span className="font-mono text-lg font-bold">{rate}%</span>
                                    </td>
                                  </tr>
                                )
                              })}
                          </tbody>
                        </table>
                      </div>
                    </ScrollArea>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
