import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
  let service: TasksService;
  let prisma: {
    task: {
      findMany: jest.Mock;
      findUnique: jest.Mock;
      create: jest.Mock;
      delete: jest.Mock;
    };
    taskAssignee: { deleteMany: jest.Mock };
    taskLabel: { deleteMany: jest.Mock };
    $transaction: jest.Mock;
  };

  beforeEach(async () => {
    prisma = {
      task: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        delete: jest.fn(),
      },
      taskAssignee: { deleteMany: jest.fn() },
      taskLabel: { deleteMany: jest.fn() },
      $transaction: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [TasksService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get(TasksService);
  });

  it('findAll filters by projectId, status and priority', async () => {
    prisma.task.findMany.mockResolvedValue([]);

    await service.findAll({ projectId: 'p1', status: 'TODO', priority: 'HIGH' } as never);

    expect(prisma.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { projectId: 'p1', status: 'TODO', priority: 'HIGH' },
      }),
    );
  });

  it('findOne throws NotFoundException when task does not exist', async () => {
    prisma.task.findUnique.mockResolvedValue(null);

    await expect(service.findOne('missing-id')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('create nests assignee/label ids as join-table creates', async () => {
    prisma.task.create.mockResolvedValue({ id: '1' });

    await service.create({
      title: 'Write API Documentation',
      assigneeIds: ['u1', 'u2'],
      labelIds: ['l1'],
    });

    expect(prisma.task.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          title: 'Write API Documentation',
          assignees: { create: [{ userId: 'u1' }, { userId: 'u2' }] },
          labels: { create: [{ labelId: 'l1' }] },
        }),
      }),
    );
  });

  it('update replaces assignees/labels within a transaction when provided', async () => {
    prisma.task.findUnique.mockResolvedValue({ id: '1' });
    const tx = {
      taskAssignee: { deleteMany: jest.fn() },
      taskLabel: { deleteMany: jest.fn() },
      task: { update: jest.fn().mockResolvedValue({ id: '1' }) },
    };
    prisma.$transaction.mockImplementation((fn: (transaction: typeof tx) => unknown) => fn(tx));

    await service.update('1', { assigneeIds: ['u1'], labelIds: ['l1'] });

    expect(tx.taskAssignee.deleteMany).toHaveBeenCalledWith({ where: { taskId: '1' } });
    expect(tx.taskLabel.deleteMany).toHaveBeenCalledWith({ where: { taskId: '1' } });
    expect(tx.task.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: '1' },
        data: expect.objectContaining({
          assignees: { create: [{ userId: 'u1' }] },
          labels: { create: [{ labelId: 'l1' }] },
        }),
      }),
    );
  });

  it('remove deletes the task after confirming it exists', async () => {
    prisma.task.findUnique.mockResolvedValue({ id: '1' });
    prisma.task.delete.mockResolvedValue({ id: '1' });

    await service.remove('1');

    expect(prisma.task.delete).toHaveBeenCalledWith({ where: { id: '1' } });
  });
});
