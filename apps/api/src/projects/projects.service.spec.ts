import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectsService } from './projects.service';

describe('ProjectsService', () => {
  let service: ProjectsService;
  let prisma: {
    project: {
      findMany: jest.Mock;
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      project: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [ProjectsService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get(ProjectsService);
  });

  it('findAll lists projects ordered by createdAt desc', async () => {
    prisma.project.findMany.mockResolvedValue([{ id: '1', name: 'Design Homepage' }]);

    const result = await service.findAll();

    expect(result).toEqual([{ id: '1', name: 'Design Homepage' }]);
    expect(prisma.project.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ orderBy: { createdAt: 'desc' } }),
    );
  });

  it('findOne throws NotFoundException when project does not exist', async () => {
    prisma.project.findUnique.mockResolvedValue(null);

    await expect(service.findOne('missing-id')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('findOne returns the project when found', async () => {
    prisma.project.findUnique.mockResolvedValue({ id: '1', name: 'Design Homepage' });

    await expect(service.findOne('1')).resolves.toEqual({ id: '1', name: 'Design Homepage' });
  });

  it('create passes DTO fields through to prisma with dueDate converted to a Date', async () => {
    prisma.project.create.mockResolvedValue({ id: '1' });

    await service.create({
      name: 'Design Homepage',
      priority: 'HIGH',
      dueDate: '2026-09-12',
    } as never);

    expect(prisma.project.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          name: 'Design Homepage',
          priority: 'HIGH',
          dueDate: new Date('2026-09-12'),
        }),
      }),
    );
  });

  it('update throws NotFoundException when project does not exist', async () => {
    prisma.project.findUnique.mockResolvedValue(null);

    await expect(service.update('missing-id', { name: 'New name' })).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(prisma.project.update).not.toHaveBeenCalled();
  });

  it('remove deletes the project after confirming it exists', async () => {
    prisma.project.findUnique.mockResolvedValue({ id: '1' });
    prisma.project.delete.mockResolvedValue({ id: '1' });

    await service.remove('1');

    expect(prisma.project.delete).toHaveBeenCalledWith({ where: { id: '1' } });
  });
});
