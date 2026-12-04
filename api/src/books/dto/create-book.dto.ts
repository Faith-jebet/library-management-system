<<<<<<< HEAD
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
=======
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  author: string;

  @IsString()
  @IsNotEmpty()
  isbn: string;

  @IsInt()
<<<<<<< HEAD
  @Min(1)
  @Type(() => Number)
  totalCopies: number;

  @IsInt()
  @Type(() => Number)
  genreId: number;

  @IsOptional()
  @IsInt()
  @Type(() => Number)
  publishedAt?: number;
}
=======
  @Min(1) // a book must have at least one copy
  totalCopies: number;

  @IsInt()
  genreId: number;
}
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
