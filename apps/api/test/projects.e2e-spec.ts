import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Projects (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let accessToken: string;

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
    await prisma.project.deleteMany();

    const login = await request(app.getHttpServer())
      .post('/auth/guest')
      .send({ displayName: 'E2E Tester' })
      .expect(200);
    accessToken = login.body.accessToken;
  });

  afterAll(async () => {
    await prisma.project.deleteMany();
    await app.close();
  });

  it('rejects requests without a bearer token', () => {
    return request(app.getHttpServer()).get('/projects').expect(401);
  });

  it('rejects an invalid payload', () => {
    return request(app.getHttpServer())
      .post('/projects')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ priority: 'NOT_A_REAL_PRIORITY' })
      .expect(400);
  });

  it('creates, lists, updates and deletes a project', async () => {
    const created = await request(app.getHttpServer())
      .post('/projects')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'Design Homepage', priority: 'HIGH' })
      .expect(201);
    expect(created.body).toMatchObject({ name: 'Design Homepage', priority: 'HIGH' });

    const list = await request(app.getHttpServer())
      .get('/projects')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
    expect(list.body).toHaveLength(1);

    const updated = await request(app.getHttpServer())
      .patch(`/projects/${created.body.id}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ priority: 'URGENT' })
      .expect(200);
    expect(updated.body.priority).toBe('URGENT');

    await request(app.getHttpServer())
      .delete(`/projects/${created.body.id}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(204);

    await request(app.getHttpServer())
      .get(`/projects/${created.body.id}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(404);
  });
});
