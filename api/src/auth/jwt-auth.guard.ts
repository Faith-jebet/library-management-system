import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
<<<<<<< HEAD
export class JwtAuthGuard extends AuthGuard('jwt') {}
=======
export class JwtAuthGuard extends AuthGuard('jwt') {}
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
