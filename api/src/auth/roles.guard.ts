<<<<<<< HEAD
import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
=======
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
<<<<<<< HEAD
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }
    const req = context.switchToHttp().getRequest();
    const user = req.user;
    if (!user || !user.role) {
      throw new ForbiddenException('Access denied: insufficient permissions');
    }
    const hasRole = requiredRoles.includes(user.role);
    if (!hasRole) {
      throw new ForbiddenException('Access denied: insufficient permissions');
    }
    return true;
=======
    const required = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required) return true; // route has no @Roles tag, so anyone passes
    const { user } = context.switchToHttp().getRequest();
    return required.includes(user.role); // false makes Nest respond 403 Forbidden
>>>>>>> 65f714f7f30a820a29e91926901a3afeaa67becf
  }
}
