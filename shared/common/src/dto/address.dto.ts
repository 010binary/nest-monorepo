import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class AddressDto {
  @ApiProperty({ example: 'Uni Lag Estate', required: true })
  @IsString()
  @IsNotEmpty()
  street!: string;

  @ApiProperty({ example: 'Magodo', required: true })
  @IsString()
  @IsNotEmpty()
  city!: string;

  @ApiProperty({ example: 'Lagos', required: true })
  @IsString()
  @IsNotEmpty()
  state!: string;

  @ApiProperty({ example: 'Nigeria', required: true })
  @IsString()
  @IsNotEmpty()
  country!: string;

  @ApiProperty({ example: '100248', required: false })
  @IsString()
  @IsOptional()
  postal_code?: string;
}
