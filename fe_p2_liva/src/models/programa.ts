import type { NivelAcademico } from './nivelAcademico'

export interface Programa {
  id: number
  idnivelAcademico: number
  nombre: string
  descripcion: string
  version: number
  duracionMeses: number
  costo: number
  fechaInicio: Date
  estado: string
  areaConocimiento: string
  nivelAcademico: NivelAcademico
}
