<<<<<<< HEAD
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createGenreDto: CreateGenreDto) {
    const existing = await this.prisma.genre.findUnique({
      where: { name: createGenreDto.name },
    });
    if (existing) {
      throw new ConflictException(`Genre with name "${createGenreDto.name}" already exists`);
    }
    return this.prisma.genre.create({
      data: createGenreDto,
    });
  }

  async findAll() {
    return this.prisma.genre.findMany({
      include: {
        _count: {
          select: { books: true },
        },
      },
    });
  }

  async findOne(id: number) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      include: { books: true },
    });
    if (!genre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    return genre;
  }

  async update(id: number, updateGenreDto: UpdateGenreDto) {
    await this.findOne(id);
    return this.prisma.genre.update({
      where: { id },
      data: updateGenreDto,
    });
=======
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto, UpdateGenreDto } from './dto/genre.dto';

@Injectable()
export class GenresService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateGenreDto) {
    return this.prisma.genre.create({ data: dto });
  }

  findAll() {
    return this.prisma.genre.findMany();
  }

  async findOne(id: number) {
    const genre = await this.prisma.genre.findUnique({ where: { id } });
    if (!genre) throw new NotFoundException(`Genre ${id} not found`); // 404
    return genre;
  }

  async update(id: number, dto: UpdateGenreDto) {
    await this.findOne(id); // reuses the 404 check
    return this.prisma.genre.update({ where: { id }, data: dto });
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
  }

  async remove(id: number) {
    await this.findOne(id);
<<<<<<< HEAD
    return this.prisma.genre.delete({
      where: { id },
    });
  }
}
=======
    return this.prisma.genre.delete({ where: { id } });
  }
}
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
