import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PhoneNumberDto {
  @ApiProperty({ example: '+234', required: true })
  @IsString()
  @IsNotEmpty()
  code!: string;

  @ApiProperty({ example: '1234567890', required: true })
  @IsString()
  @IsNotEmpty()
  number!: string;
}
