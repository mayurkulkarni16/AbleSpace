import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLabelDto } from './dto/create-label.dto';
import { UpdateLabelDto } from './dto/update-label.dto';

@Injectable()
export class LabelsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.label.findMany({ orderBy: { name: 'asc' } });
  }

  async create(dto: CreateLabelDto) {
    try {
      return await this.prisma.label.create({ data: dto });
    } catch (error) {
      throw this.mapUniqueNameError(error);
    }
  }

  private async findOne(id: string) {
    const label = await this.prisma.label.findUnique({ where: { id } });
    if (!label) {
      throw new NotFoundException(`Label ${id} not found`);
    }
    return label;
  }

  async update(id: string, dto: UpdateLabelDto) {
    await this.findOne(id);
    try {
      return await this.prisma.label.update({ where: { id }, data: dto });
    } catch (error) {
      throw this.mapUniqueNameError(error);
    }
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.label.delete({ where: { id } });
  }

  private mapUniqueNameError(error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return new ConflictException('A label with that name already exists');
    }
    return error;
  }
}
