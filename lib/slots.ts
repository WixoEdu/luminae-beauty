// Time slots per day of week (0 = Sunday … 6 = Saturday)
// Based on La Clinique's published hours; sessions are 1h30.
export const SLOTS_BY_DAY: Record<number, string[]> = {
  0: [], // Domingo – cerrado
  1: ['10:00', '11:30', '13:00', '14:30', '16:00'], // Lunes 10:00–18:00
  2: ['10:00', '11:30', '13:00', '14:30', '16:00'], // Martes 10:00–18:00
  3: ['10:00', '11:30', '13:00', '14:30', '16:00'], // Miércoles 10:00–18:00
  4: ['10:00', '11:30', '13:00', '14:30', '16:00'], // Jueves 10:00–18:00
  5: ['10:00', '11:30', '13:00', '14:30', '16:00'], // Viernes 10:00–18:00
  6: ['07:00', '08:30', '10:00', '11:30', '13:00', '14:30'], // Sábado 07:00–16:00
}

export const SERVICES = [
  'Skin Expertise Individual ($249)',
  'Membresía Première ($209/mes)',
  'Toxina Botulínica',
  'Radiesse · Bioestimulación',
  'Fillers · Ácido Hialurónico',
  'Armonización Facial',
  'Primera Visita / Consulta',
]

export const MONTH_NAMES = [
  'Enero','Febrero','Marzo','Abril','Mayo','Junio',
  'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre',
]
