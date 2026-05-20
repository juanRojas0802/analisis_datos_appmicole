import { IsString, IsArray, IsOptional, IsInt, IsBoolean, ArrayMinSize, MinLength } from 'class-validator';

export class CreatePreguntaDto {
  @IsString()
  @MinLength(5)
  texto: string;

  @IsArray()
  @ArrayMinSize(2)
  @IsString({ each: true })
  opciones: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  opcionesRiesgo?: string[];

  @IsString()
  componenteId: string;

  @IsOptional()
  @IsInt()
  orden?: number;
}

export class UpdatePreguntaDto {
  @IsOptional()
  @IsString()
  texto?: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(2)
  @IsString({ each: true })
  opciones?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  opcionesRiesgo?: string[];

  @IsOptional()
  @IsInt()
  orden?: number;

  @IsOptional()
  @IsBoolean()
  activa?: boolean;
}
