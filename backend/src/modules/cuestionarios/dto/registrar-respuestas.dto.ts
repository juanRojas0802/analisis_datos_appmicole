import { IsString, IsArray, ArrayMinSize, IsOptional } from 'class-validator';

export class RegistroRespuestaItemDto {
  @IsString()
  preguntaId: string;

  @IsString()
  respuesta: string;
}

export class RegistrarRespuestasDto {
  @IsString()
  estudianteId: string;

  @IsString()
  anioLectivoId: string;

  @IsArray()
  @ArrayMinSize(1)
  respuestas: RegistroRespuestaItemDto[];
}
