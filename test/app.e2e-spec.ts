import { Test, TestingModule } from '@nestjs/testing'
import { INestApplication } from '@nestjs/common'
import * as request from 'supertest'
import { AppModule } from '../src/app.module'

describe('AppController (e2e)', () => {
  let app: INestApplication

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile()

    app = moduleFixture.createNestApplication()
    await app.init()
  })

  afterEach(async () => {
    await app.close()
  })

  describe('/api/users (POST)', () => {
    it('should create a new user', () => {
      const userData = {
        nome: 'Test User',
        email: 'test@example.com',
        rua: 'Test Street',
        numero: '123',
        bairro: 'Test Neighborhood',
        complemento: '',
        cidade: 'Test City',
        estado: 'TS',
        cep: '12345-678',
        status: 'ativo'
      }

      return request(app.getHttpServer())
        .post('/api/users')
        .send(userData)
        .expect(201)
    })

    it('should return 400 for invalid user data', () => {
      const invalidUserData = {
        nome: 'Test User'
      }

      return request(app.getHttpServer())
        .post('/api/users')
        .send(invalidUserData)
        .expect(400)
    })
  })

  describe('/api/users (GET)', () => {
    it('should return list of users', () => {
      return request(app.getHttpServer())
        .get('/api/users')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true)
        })
    })
  })

  describe('/api/finance (POST)', () => {
    it('should create a new finance entry', () => {
      const financeData = {
        user_id: 'test-user-id',
        valor: 1500.00,
        descricao: 'Test finance entry'
      }

      return request(app.getHttpServer())
        .post('/api/finance')
        .send(financeData)
        .expect(201)
    })
  })

  describe('/api/finance (GET)', () => {
    it('should return list of finance entries', () => {
      return request(app.getHttpServer())
        .get('/api/finance')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true)
        })
    })
  })
})