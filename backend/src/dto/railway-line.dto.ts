import { IsNotEmpty, IsString, IsOptional, IsArray, ArrayMinSize, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class CoordinateDto {
  @IsNotEmpty()
  lat: number;

  @IsNotEmpty()
  lng: number;
}

export class CreateRailwayLineDto {
  @IsArray()
  @ArrayMinSize(2)
  @ValidateNested({ each: true })
  @Type(() => CoordinateDto)
  coordinates: CoordinateDto[];

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  line_type?: string;

  @IsOptional()
  @IsString()
  description?: string;
}

export class UpdateRailwayLineDto {
  @IsOptional()
  @IsArray()
  @ArrayMinSize(2)
  @ValidateNested({ each: true })
  @Type(() => CoordinateDto)
  coordinates?: CoordinateDto[];

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  line_type?: string;

  @IsOptional()
  @IsString()
  description?: string;
}
