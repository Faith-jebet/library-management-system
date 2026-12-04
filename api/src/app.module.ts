import { Module } from '@nestjs/common';
<<<<<<< HEAD
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres/genres.module';
import { UsersModule } from './users/users.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';
import { BookingsModule } from './bookings/bookings.module';

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    PrismaModule,
    AuthModule,
    BooksModule,
    GenresModule,
    UsersModule,
    BorrowRequestsModule,
    BookingsModule,
  ],
})
export class AppModule {}
=======
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { GenresModule } from './genres/genres.module';
import { BooksModule } from './books/books.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // makes .env values available everywhere
    PrismaModule,
    AuthModule,
    GenresModule,
    BooksModule,
  ],
})
export class AppModule {}
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
