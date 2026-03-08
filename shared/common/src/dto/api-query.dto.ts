import { IsOptional, IsString, IsInt, Min, IsEnum, IsObject } from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

function parseJsonOrReturn<T>(value: unknown): T | undefined {
  if (typeof value === 'object' && value !== null) {
    return value as T;
  }
  if (typeof value === 'string') {
    try {
      return JSON.parse(value) as T;
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export class ApiQueryDto {
  @ApiPropertyOptional({ description: 'Search term', example: 'john' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filters object for specific field filtering',
    example: { module: 'user', status: 'active' },
  })
  @IsOptional()
  @IsObject()
  @Transform(({ value }: { value: unknown }) => parseJsonOrReturn<Record<string, unknown>>(value))
  filters?: Record<string, unknown>;

  @ApiPropertyOptional({
    description: 'Date range filters',
    example: { createdAt: { startDate: '2024-01-01', endDate: '2024-12-31' } },
  })
  @IsOptional()
  @IsObject()
  @Transform(({ value }: { value: unknown }) =>
    parseJsonOrReturn<Record<string, { startDate?: string; endDate?: string }>>(value),
  )
  dateRanges?: Record<string, { startDate?: string; endDate?: string }>;

  @ApiPropertyOptional({
    description: 'Number range filters',
    example: { age: { min: 18, max: 65 } },
  })
  @IsOptional()
  @IsObject()
  @Transform(({ value }: { value: unknown }) =>
    parseJsonOrReturn<Record<string, { min?: number; max?: number }>>(value),
  )
  numberRanges?: Record<string, { min?: number; max?: number }>;

  @ApiPropertyOptional({ description: 'Field to sort by', example: 'createdAt' })
  @IsOptional()
  @IsString()
  sortField?: string;

  @ApiPropertyOptional({ description: 'Sort order', enum: SortOrder, example: 'DESC' })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder;

  @ApiPropertyOptional({ description: 'Page number (1-indexed)', example: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Items per page', example: 10, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pageSize?: number = 10;

  @ApiPropertyOptional({ description: 'Enable pagination', example: true })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return Boolean(value);
  })
  paginate?: boolean = true;
}
