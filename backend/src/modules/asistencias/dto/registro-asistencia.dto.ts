import { IsString, IsDateString, IsArray, IsBoolean, IsOptional, ValidateNested, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class AsistenciaEstudianteDto {
  @IsString()
  @IsNotEmpty()
  estudianteId: string;

  @IsBoolean()
  presente: boolean;

  @IsOptional()
  @IsString()
  observaciones?: string;
}

export class RegistroAsistenciaDto {
  @IsString()
  @IsNotEmpty()
  cursoId: string;

  @IsDateString()
  fecha: string;

  @IsString()
  @IsNotEmpty()
  anioLectivoId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AsistenciaEstudianteDto)
  registros: AsistenciaEstudianteDto[];
}
