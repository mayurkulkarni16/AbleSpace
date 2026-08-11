import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { FindTasksQueryDto } from './dto/find-tasks-query.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

const userSummarySelect = {
  select: { id: true, displayName: true, avatarUrl: true },
} satisfies { select: Prisma.UserSelect };

const taskInclude = {
  project: { select: { id: true, name: true } },
  assignees: { include: { user: userSummarySelect } },
  labels: { include: { label: true } },
  _count: { select: { subtasks: true, comments: true } },
} satisfies Prisma.TaskInclude;

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(query: FindTasksQueryDto) {
    return this.prisma.task.findMany({
      where: {
        projectId: query.projectId,
        status: query.status,
        priority: query.priority,
      },
      include: taskInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: taskInclude,
    });
    if (!task) {
      throw new NotFoundException(`Task ${id} not found`);
    }
    return task;
  }

  create(dto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        status: dto.status,
        priority: dto.priority,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        team: dto.team,
        projectId: dto.projectId,
        reporterId: dto.reporterId,
        assignees: dto.assigneeIds
          ? { create: dto.assigneeIds.map((userId) => ({ userId })) }
          : undefined,
        labels: dto.labelIds ? { create: dto.labelIds.map((labelId) => ({ labelId })) } : undefined,
      },
      include: taskInclude,
    });
  }

  async update(id: string, dto: UpdateTaskDto) {
    await this.findOne(id);

    return this.prisma.$transaction(async (tx) => {
      if (dto.assigneeIds) {
        await tx.taskAssignee.deleteMany({ where: { taskId: id } });
      }
      if (dto.labelIds) {
        await tx.taskLabel.deleteMany({ where: { taskId: id } });
      }

      return tx.task.update({
        where: { id },
        data: {
          title: dto.title,
          description: dto.description,
          status: dto.status,
          priority: dto.priority,
          dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
          team: dto.team,
          projectId: dto.projectId,
          reporterId: dto.reporterId,
          assignees: dto.assigneeIds
            ? { create: dto.assigneeIds.map((userId) => ({ userId })) }
            : undefined,
          labels: dto.labelIds
            ? { create: dto.labelIds.map((labelId) => ({ labelId })) }
            : undefined,
        },
        include: taskInclude,
      });
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.task.delete({ where: { id } });
  }
}
