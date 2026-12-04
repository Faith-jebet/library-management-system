import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const DEFAULT_LOAN_DAYS = 14;
const DEFAULT_FINE_RATE_PER_DAY = 0.5;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const requestedIds = dto.bookIds?.length
      ? Array.from(new Set(dto.bookIds))
      : dto.bookId
        ? [dto.bookId]
        : [];

    if (requestedIds.length === 0) {
      throw new BadRequestException('Provide either bookId or bookIds.');
    }

    const books = await this.prisma.book.findMany({
      where: { id: { in: requestedIds } },
    });

    if (books.length !== requestedIds.length) {
      const foundIds = new Set(books.map((b) => b.id));
      const missing = requestedIds.filter((id) => !foundIds.has(id));
      throw new NotFoundException(`Books not found: ${missing.join(', ')}`);
    }

    const defaultDueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : new Date(Date.now() + DEFAULT_LOAN_DAYS * 24 * 60 * 60 * 1000);

    const created = await this.prisma.$transaction(
      requestedIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
            status: BorrowStatus.PENDING,
            dueDate: defaultDueDate,
          },
          include: {
            book: { include: { genre: true } },
            user: { select: { id: true, name: true, email: true, role: true } },
          },
        }),
      ),
    );

    return dto.bookIds?.length ? created : created[0];
  }

  async findAll(status?: BorrowStatus) {
    return this.prisma.borrowRequest.findMany({
      where: status ? { status } : undefined,
      include: {
        book: { include: { genre: true } },
        user: { select: { id: true, name: true, email: true, role: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: {
        book: { include: { genre: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const existing = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`BorrowRequest with ID ${id} not found`);
    }

    let dueDate = dto.dueDate ? new Date(dto.dueDate) : existing.dueDate;
    let returnDate = dto.returnDate ? new Date(dto.returnDate) : existing.returnDate;
    let fineAmount = existing.fineAmount;

    if (dto.status === BorrowStatus.APPROVED && !dueDate) {
      dueDate = new Date(Date.now() + DEFAULT_LOAN_DAYS * 24 * 60 * 60 * 1000);
    }

    if (dto.status === BorrowStatus.RETURNED) {
      returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
      const effectiveDueDate = dueDate ?? existing.requestDate;
      const rate = dto.ratePerDay ?? DEFAULT_FINE_RATE_PER_DAY;
      fineAmount = calculateFine(effectiveDueDate, returnDate, rate);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        dueDate,
        returnDate,
        fineAmount,
      },
      include: {
        book: { include: { genre: true } },
        user: { select: { id: true, name: true, email: true, role: true } },
      },
    });
  }
}
