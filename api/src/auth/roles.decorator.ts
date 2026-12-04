import { SetMetadata } from '@nestjs/common';
<<<<<<< HEAD
import { Role } from '@prisma/client';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: (Role | string)[]) => SetMetadata(ROLES_KEY, roles);
=======

export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
