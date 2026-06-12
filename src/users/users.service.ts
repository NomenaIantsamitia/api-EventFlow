// src/users/users.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // INSERT
  createUser(name: string, email: string) {
    return this.prisma.user.create({
      data: { name, email },
    });
  }

  // LIST
  getUsers() {
    return this.prisma.user.findMany();
  }
}