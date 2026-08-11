import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSubtaskDto } from './dto/create-subtask.dto';
import { UpdateSubtaskDto } from './dto/update-subtask.dto';

const subtaskInclude = {
  assignee: { select: { id: true, displayName: true, avatarUrl: true } },
} as const;

@Injectable()
export class SubtasksService {
  constructor(private readonly prisma: PrismaService) {}

  private async ensureTaskExists(taskId: string) {
    const task = await this.prisma.task.findUnique({ where: { id: taskId } });
    if (!task) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
  }

  findAllForTask(taskId: string) {
    return this.prisma.subtask.findMany({
      where: { taskId },
      include: subtaskInclude,
      orderBy: { createdAt: 'asc' },
    });
  }

  async create(taskId: string, dto: CreateSubtaskDto) {
    await this.ensureTaskExists(taskId);
    return this.prisma.subtask.create({
      data: {
        taskId,
        title: dto.title,
        status: dto.status,
        priority: dto.priority,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        assigneeId: dto.assigneeId,
      },
      include: subtaskInclude,
    });
  }

  private async findOne(id: string) {
    const subtask = await this.prisma.subtask.findUnique({
      where: { id },
      include: subtaskInclude,
    });
    if (!subtask) {
      throw new NotFoundException(`Subtask ${id} not found`);
    }
    return subtask;
  }

  async update(id: string, dto: UpdateSubtaskDto) {
    await this.findOne(id);
    return this.prisma.subtask.update({
      where: { id },
      data: {
        title: dto.title,
        status: dto.status,
        priority: dto.priority,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        assigneeId: dto.assigneeId,
      },
      include: subtaskInclude,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.subtask.delete({ where: { id } });
  }
}
