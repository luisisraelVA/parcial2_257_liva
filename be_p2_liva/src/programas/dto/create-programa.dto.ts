import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsDateString,
  IsDecimal,
  IsDefined,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';
export enum ProgramaEstado {
  PLANIFICACION = 'En Planificación',
  CURSO = 'En curso',
  FINALIZADO = 'Finalizado',
}

export enum ProgramaArea {
  DERECHO = 'Derecho',
  INGENIERIA = 'Ingenieria',
  ECONOMIA = 'Economia',
  SALUD = 'Salud',
}
export class CreateProgramaDto {
  @ApiProperty()
  @IsDefined({ message: 'El campo id de nivel academico debe estar definido' })
  @IsInt({ message: 'El campo id de nivel academico debe ser numérico' })
  idnivelAcademico: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nombre no debe estar vacío' })
  @IsString({ message: 'El campo nombre debe ser de tip cadena' })
  @MaxLength(100, {
    message: 'El campo nombre no debe exceder los 100 caracteres',
  })
  @Transform(({ value }): string | undefined =>
    typeof value === 'string' ? value.trim() : value,
  )
  nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo descripcion es obligatorio' })
  @IsString({ message: 'El campo descripcion debe ser de tipo cadena' })
  @MaxLength(2000, {
    message: 'El campo descripcion no debe ser mayor a 2000 caracteres',
  })
  @Transform(({ value }): string | undefined =>
    typeof value === 'string' ? value.trim() : value,
  )
  readonly descripcion: string;

  @ApiProperty()
  @IsDefined({ message: 'El campo version del programa debe estar definido' })
  @IsInt({ message: 'El campo version del programa debe ser numérico' })
  version: number;

  @ApiProperty()
  @IsDefined({
    message: 'El campo duracion meses del programa debe estar definido',
  })
  @IsInt({ message: 'El campo duracion meses del programa debe ser numérico' })
  duracionMeses: number;

  @ApiProperty()
  @IsDefined({
    message: 'El campo costo del programa debe estar definido',
  })
  costo: number;

  @ApiProperty()
  @IsDefined({ message: 'El campo fecha de inico debe estar definido' })
  @IsDateString(
    {},
    { message: 'El campo fecha de inico debe ser una fecha válida' },
  )
  fechaInicio: Date;

  @ApiProperty({ enum: ProgramaEstado })
  @IsNotEmpty({ message: 'El campo estado no debe estar vacío' })
  @IsEnum(ProgramaEstado, {
    message: `El campo estado debe ser uno de los siguientes valores: ${Object.values(
      ProgramaEstado,
    ).join(', ')}`,
  })
  estado: ProgramaEstado;

  @ApiProperty({ enum: ProgramaArea })
  @IsNotEmpty({ message: 'El campo area Programa es obligatorio' })
  @IsEnum(ProgramaArea, {
    message: `El campo estado debe ser uno de los siguientes valores: ${Object.values(
      ProgramaArea,
    ).join(', ')}`,
  })
   areaConocimiento: ProgramaArea;
}
