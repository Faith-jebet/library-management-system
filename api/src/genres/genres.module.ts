import { Module } from '@nestjs/common';
<<<<<<< HEAD
import { GenresService } from './genres.service';
import { GenresController } from './genres.controller';

@Module({
  controllers: [GenresController],
  providers: [GenresService],
  exports: [GenresService],
})
export class GenresModule {}
=======
import { PrismaModule } from '../prisma/prisma.module';
import { GenresController } from './genres.controller';
import { GenresService } from './genres.service';

@Module({
  imports: [PrismaModule],
  controllers: [GenresController],
  providers: [GenresService],
})
export class GenresModule {}
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
