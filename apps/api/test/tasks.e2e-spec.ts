import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Tasks (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let accessToken: string;
  let projectId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );
    await app.init();

    prisma = app.get(PrismaService);
    await prisma.task.deleteMany();
    await prisma.project.deleteMany();

    const login = await request(app.getHttpServer())
      .post('/auth/guest')
      .send({ displayName: 'E2E Tester' })
      .expect(200);
    accessToken = login.body.accessToken;

    const project = await request(app.getHttpServer())
      .post('/projects')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'Design Homepage' })
      .expect(201);
    projectId = project.body.id;
  });

  afterAll(async () => {
    await prisma.task.deleteMany();
    await prisma.project.deleteMany();
    await app.close();
  });

  it('rejects requests without a bearer token', () => {
    return request(app.getHttpServer()).get('/tasks').expect(401);
  });

  it('creates a task under a project, filters, updates status and deletes it', async () => {
    const created = await request(app.getHttpServer())
      .post('/tasks')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ title: 'Write API Documentation', projectId, priority: 'HIGH', status: 'TODO' })
      .expect(201);
    expect(created.body).toMatchObject({ title: 'Write API Documentation', status: 'TODO' });

    const filtered = await request(app.getHttpServer())
      .get('/tasks')
      .query({ projectId, status: 'TODO' })
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
    expect(filtered.body).toHaveLength(1);
    expect(filtered.body[0].id).toBe(created.body.id);

    const updated = await request(app.getHttpServer())
      .patch(`/tasks/${created.body.id}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ status: 'DOING' })
      .expect(200);
    expect(updated.body.status).toBe('DOING');

    await request(app.getHttpServer())
      .delete(`/tasks/${created.body.id}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(204);

    await request(app.getHttpServer())
      .get(`/tasks/${created.body.id}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(404);
  });
});
