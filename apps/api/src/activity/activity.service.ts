import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateActivityDto } from './dto/create-activity.dto';

const activityInclude = {
  actor: { select: { id: true, displayName: true, avatarUrl: true } },
} as const;

@Injectable()
export class ActivityService {
  constructor(private readonly prisma: PrismaService) {}

  private async ensureTaskExists(taskId: string) {
    const task = await this.prisma.task.findUnique({ where: { id: taskId } });
    if (!task) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
  }

  findAllForTask(taskId: string) {
    return this.prisma.activity.findMany({
      where: { taskId },
      include: activityInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(taskId: string, dto: CreateActivityDto) {
    await this.ensureTaskExists(taskId);
    return this.prisma.activity.create({
      data: { taskId, message: dto.message, actorId: dto.actorId },
      include: activityInclude,
    });
  }
}
