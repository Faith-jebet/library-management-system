import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

function parseBookingDateTime(dateStr: string, timeStr: string): Date {
  if (timeStr.includes('T') || /^\d{4}-\d{2}-\d{2}/.test(timeStr)) {
    return new Date(timeStr);
  }
  const datePart = dateStr.split('T')[0];
  const normalizedTime = timeStr.length === 5 ? `${timeStr}:00` : timeStr;
  return new Date(`${datePart}T${normalizedTime}Z`);
}

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async findSpaces() {
    return this.prisma.space.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async create(userId: number, dto: CreateBookingDto) {
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException(`Space with ID ${dto.spaceId} not found`);
    }

    const startTime = parseBookingDateTime(dto.date, dto.startTime);
    const endTime = parseBookingDateTime(dto.date, dto.endTime);
    const bookingDate = new Date(`${dto.date.split('T')[0]}T00:00:00Z`);

    if (
      Number.isNaN(startTime.getTime()) ||
      Number.isNaN(endTime.getTime()) ||
      Number.isNaN(bookingDate.getTime())
    ) {
      throw new BadRequestException('Invalid date, startTime, or endTime format.');
    }

    if (startTime >= endTime) {
      throw new BadRequestException('End time must be after start time.');
    }

    const conflictingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        status: BookingStatus.CONFIRMED,
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked for the selected time slot.',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: bookingDate,
        startTime,
        endTime,
        purpose: dto.purpose?.trim() || 'General Study',
        status: BookingStatus.CONFIRMED,
      },
      include: {
        space: true,
        user: { select: { id: true, name: true, email: true, role: true } },
      },
    });
  }

  async findAll(status?: BookingStatus) {
    return this.prisma.booking.findMany({
      where: status ? { status } : undefined,
      include: {
        space: true,
        user: { select: { id: true, name: true, email: true, role: true } },
      },
      orderBy: { startTime: 'desc' },
    });
  }

  async findByUser(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { space: true },
      orderBy: { startTime: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBookingDto) {
    const existing = await this.prisma.booking.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    return this.prisma.booking.update({
      where: { id },
      data: { status: dto.status },
      include: {
        space: true,
        user: { select: { id: true, name: true, email: true, role: true } },
      },
    });
  }
}
