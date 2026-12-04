import {
  ArrayNotEmpty,
  IsArray,
  IsDateString,
  IsInt,
  IsOptional,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateBorrowRequestDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  bookId?: number;

  @IsOptional()
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  @Min(1, { each: true })
  @Type(() => Number)
  bookIds?: number[];

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
