import { PartialType } from '@nestjs/mapped-types';
import { CreateBookDto } from './create-book.dto';

<<<<<<< HEAD
export class UpdateBookDto extends PartialType(CreateBookDto) {}
=======
// Same rules as CreateBookDto, but every field is optional (for PATCH)
export class UpdateBookDto extends PartialType(CreateBookDto) {}
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
