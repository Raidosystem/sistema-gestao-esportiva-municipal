import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { Athlete, Project, Class, Event, Enrollment, Attendance } from '@/lib/types'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

// ============= EXPORTAÇÃO EXCEL =============

export function exportToExcel(data: any[], filename: string, sheetName: string = 'Dados') {
  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  
  // Definir largura das colunas
  const maxWidth = 50
  const colWidths = Object.keys(data[0] || {}).map(() => ({ wch: maxWidth }))
  worksheet['!cols'] = colWidths
  
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName)
  XLSX.writeFile(workbook, `${filename}.xlsx`)
}

export function exportAthletes(athletes: Athlete[]) {
  const data = athletes.map(a => ({
    Nome: a.name,
    CPF: a.cpf,
    RA: a.ra || '-',
    'Data Nascimento': format(new Date(a.birthDate), 'dd/MM/yyyy', { locale: ptBR }),
    Idade: new Date().getFullYear() - new Date(a.birthDate).getFullYear(),
    Gênero: a.gender === 'M' ? 'Masculino' : a.gender === 'F' ? 'Feminino' : 'Outro',
    Telefone: a.phone,
    Email: a.email || '-',
    Endereço: a.address,
    Bairro: a.neighborhood,
    Status: a.status,
    'Observações Médicas': a.medicalNotes || '-',
  }))

  exportToExcel(data, `atletas_${format(new Date(), 'yyyyMMdd_HHmmss')}`, 'Atletas')
}

export function exportProjects(projects: Project[], modalities: any[]) {
  const data = projects.map(p => {
    const modality = modalities.find(m => m.id === p.modalityId)
    return {
      Nome: p.name,
      Modalidade: modality?.name || '-',
      'Público-Alvo': p.targetAudience,
      'Idade Mín': p.ageMin,
      'Idade Máx': p.ageMax,
      Gênero: p.gender ? (p.gender === 'M' ? 'Masculino' : 'Feminino') : 'Todos',
      'Data Início': format(new Date(p.startDate), 'dd/MM/yyyy', { locale: ptBR }),
      'Data Fim': p.endDate ? format(new Date(p.endDate), 'dd/MM/yyyy', { locale: ptBR }) : '-',
      Status: p.status,
      'Inscrição Aberta': p.allowPublicEnrollment ? 'Sim' : 'Não',
    }
  })

  exportToExcel(data, `projetos_${format(new Date(), 'yyyyMMdd_HHmmss')}`, 'Projetos')
}

export function exportClasses(classes: Class[], projects: Project[], locations: any[], professors: any[]) {
  const data = classes.map(c => {
    const project = projects.find(p => p.id === c.projectId)
    const location = locations.find(l => l.id === c.locationId)
    const professor = professors.find(p => p.id === c.professorId)
    
    return {
      Nome: c.name,
      Projeto: project?.name || '-',
      Local: location?.name || '-',
      Professor: professor?.name || '-',
      Capacidade: c.capacity,
      Matriculados: c.enrolled,
      'Vagas Disponíveis': c.capacity - c.enrolled,
      Horários: c.schedule.map(s => `${s.dayOfWeek}: ${s.startTime}-${s.endTime}`).join('; '),
      Status: c.status,
    }
  })

  exportToExcel(data, `turmas_${format(new Date(), 'yyyyMMdd_HHmmss')}`, 'Turmas')
}

export function exportEvents(events: Event[], modalities: any[]) {
  const data = events.map(e => {
    const modality = modalities.find(m => m.id === e.modalityId)
    return {
      Nome: e.name,
      Modalidade: modality?.name || '-',
      'Locais': e.locationIds.length,
      'Data Início': format(new Date(e.startDate), 'dd/MM/yyyy', { locale: ptBR }),
      'Data Fim': format(new Date(e.endDate), 'dd/MM/yyyy', { locale: ptBR }),
      Capacidade: e.capacity,
      Inscritos: e.enrolled,
      Categorias: e.categories.join(', '),
      Status: e.status,
    }
  })

  exportToExcel(data, `eventos_${format(new Date(), 'yyyyMMdd_HHmmss')}`, 'Eventos')
}

export function exportEnrollments(enrollments: Enrollment[], athletes: Athlete[], classes: Class[]) {
  const data = enrollments.map(e => {
    const athlete = athletes.find(a => a.id === e.athleteId)
    const classData = classes.find(c => c.id === e.classId)
    
    return {
      Atleta: athlete?.name || '-',
      Turma: classData?.name || '-',
      'Data Matrícula': format(new Date(e.enrollmentDate), 'dd/MM/yyyy', { locale: ptBR }),
      Status: e.status,
    }
  })

  exportToExcel(data, `matriculas_${format(new Date(), 'yyyyMMdd_HHmmss')}`, 'Matrículas')
}

export function exportAttendance(attendances: Attendance[], athletes: Athlete[], classes: Class[]) {
  const data = attendances.map(a => {
    const athlete = athletes.find(at => at.id === a.athleteId)
    const classData = classes.find(c => c.id === a.classId)
    
    return {
      Data: format(new Date(a.date), 'dd/MM/yyyy', { locale: ptBR }),
      Turma: classData?.name || '-',
      Atleta: athlete?.name || '-',
      Presença: a.status === 'presente' ? 'Presente' : a.status === 'ausente' ? 'Ausente' : 'Justificado',
      Observações: a.notes || '-',
    }
  })

  exportToExcel(data, `frequencia_${format(new Date(), 'yyyyMMdd_HHmmss')}`, 'Frequência')
}

// ============= EXPORTAÇÃO PDF =============

export function exportToPDF(
  title: string,
  headers: string[],
  data: any[][],
  filename: string,
  orientation: 'portrait' | 'landscape' = 'portrait'
) {
  const doc = new jsPDF(orientation)
  
  // Título
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text(title, 14, 20)
  
  // Data de geração
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(`Gerado em: ${format(new Date(), 'dd/MM/yyyy HH:mm', { locale: ptBR })}`, 14, 28)

  // Tabela
  autoTable(doc, {
    head: [headers],
    body: data,
    startY: 35,
    theme: 'grid',
    styles: { 
      fontSize: 8, 
      cellPadding: 3,
      overflow: 'linebreak',
    },
    headStyles: { 
      fillColor: [59, 130, 246],
      textColor: 255,
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [245, 247, 250],
    },
    margin: { left: 14, right: 14 },
  })

  doc.save(`${filename}.pdf`)
}

export function exportAthletesPDF(athletes: Athlete[]) {
  const headers = ['Nome', 'CPF', 'Idade', 'Gênero', 'Telefone', 'Bairro', 'Status']
  const data = athletes.map(a => [
    a.name,
    a.cpf,
    `${new Date().getFullYear() - new Date(a.birthDate).getFullYear()}`,
    a.gender,
    a.phone,
    a.neighborhood,
    a.status,
  ])

  exportToPDF(
    'Relatório de Atletas',
    headers,
    data,
    `atletas_${format(new Date(), 'yyyyMMdd_HHmmss')}`,
    'landscape'
  )
}

export function exportProjectsPDF(projects: Project[], modalities: any[]) {
  const headers = ['Nome', 'Modalidade', 'Público-Alvo', 'Idade', 'Período', 'Status']
  const data = projects.map(p => {
    const modality = modalities.find(m => m.id === p.modalityId)
    return [
      p.name,
      modality?.name || '-',
      p.targetAudience,
      `${p.ageMin}-${p.ageMax}`,
      `${format(new Date(p.startDate), 'dd/MM/yy')} - ${p.endDate ? format(new Date(p.endDate), 'dd/MM/yy') : 'Indeterminado'}`,
      p.status,
    ]
  })

  exportToPDF(
    'Relatório de Projetos',
    headers,
    data,
    `projetos_${format(new Date(), 'yyyyMMdd_HHmmss')}`,
    'landscape'
  )
}

export function exportClassesPDF(classes: Class[], projects: Project[], professors: any[]) {
  const headers = ['Turma', 'Projeto', 'Professor', 'Capacidade', 'Matriculados', 'Status']
  const data = classes.map(c => {
    const project = projects.find(p => p.id === c.projectId)
    const professor = professors.find(p => p.id === c.professorId)
    
    return [
      c.name,
      project?.name || '-',
      professor?.name || '-',
      `${c.capacity}`,
      `${c.enrolled}`,
      c.status,
    ]
  })

  exportToPDF(
    'Relatório de Turmas',
    headers,
    data,
    `turmas_${format(new Date(), 'yyyyMMdd_HHmmss')}`,
    'landscape'
  )
}

export function exportAttendancePDF(attendances: Attendance[], athletes: Athlete[], classes: Class[]) {
  const headers = ['Data', 'Turma', 'Atleta', 'Presença']
  const data = attendances.map(a => {
    const athlete = athletes.find(at => at.id === a.athleteId)
    const classData = classes.find(c => c.id === a.classId)
    
    return [
      format(new Date(a.date), 'dd/MM/yyyy'),
      classData?.name || '-',
      athlete?.name || '-',
      a.status === 'presente' ? 'Presente' : a.status === 'ausente' ? 'Ausente' : 'Justificado',
    ]
  })

  exportToPDF(
    'Relatório de Frequência',
    headers,
    data,
    `frequencia_${format(new Date(), 'yyyyMMdd_HHmmss')}`,
    'landscape'
  )
}
