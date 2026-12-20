import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../app.module.js';

import request from 'supertest';

import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll
} from 'vitest';

describe('Authentication E2E', () => {

  let app: INestApplication;

  beforeAll(async () => {

    // Use dedicated test secrets, not production secrets
    process.env.JWT_SECRET =
      'test-access-secret-only-for-e2e-testing-123456';

    process.env.JWT_REFRESH_SECRET =
      'test-refresh-secret-only-for-e2e-testing-654321';

    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        imports: [AppModule]
      }).compile();

    app = moduleFixture.createNestApplication();

    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  // TEST 1: SUCCESSFUL LOGIN
  it('should login with valid credentials', async () => {

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'sunny@gmail.com',
        password: '12345'
      })
      .expect(200);

    expect(response.body.access_Token).toBeDefined();
    expect(response.body.refreshToken).toBeDefined();

  });

  // TEST 2: INVALID PASSWORD
  it('should reject an incorrect password', async () => {

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'sunny@gmail.com',
        password: 'wrong123'
      })
      .expect(401);

    expect(response.body.message).toBe('Invalid credentials');

  });

  // TEST 3: UNKNOWN EMAIL
  it('should reject an unknown email', async () => {

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'unknown@gmail.com',
        password: '12345'
      })
      .expect(401);

    expect(response.body.message).toBe('Invalid credentials');

  });

  // TEST 4: MISSING JWT
  it('should reject requests without JWT', async () => {

    const response = await request(app.getHttpServer())
      .get('/user1/profile')
      .expect(401);

    expect(response.body.message).toBe('Token missing');

  });

  // TEST 5: VALID JWT
  it('should allow access with valid JWT', async () => {

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'sunny@gmail.com',
        password: '12345'
      })
      .expect(200);

    const accessToken = loginResponse.body.access_Token;

    expect(accessToken).toBeDefined();

    const response = await request(app.getHttpServer())
      .get('/user1/profile')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(response.status).toBe(200);

  });

  // TEST 6: INVALID JWT
  it('should reject an invalid JWT', async () => {

    const response = await request(app.getHttpServer())
      .get('/user1/profile')
      .set('Authorization', 'Bearer invalid-token')
      .expect(401);

    expect(response.body.message).toBe(
      'Token is expired or Invalid'
    );

  });

  it('should generate new tokens using a valid refresh token',async()=>{
    const loginResponse = await request(app.getHttpServer())
    .post('/auth/login')
    .send({
        email:'sunny@gmail.com',
        password:'12345'
    }).expect(200)
    const refreshToken = loginResponse.body.refreshToken
    expect(refreshToken).toBeDefined()
    const refreshResponse= await request(app.getHttpServer())
    .post('/auth/refresh').send({refresh_token: refreshToken}).expect(200)
    expect(refreshResponse.body).toHaveProperty('access_Token')
    expect(refreshResponse.body).toHaveProperty('refreshToken')
    expect(refreshResponse.body.refreshToken).not.toBe('refreshToken')
  })
  it('',async()=>{
      const response = await request(app.getHttpServer())
      .post('/auth/login').send({email:'sunny@gmail.com',password:'12345'}).expect(200)
      const refreshToken = response.body.refreshToken
      expect(refreshToken).toBeDefined()
      const refreshResponse = await request(app.getHttpServer())
      .post('/auth/refresh').send({refresh_token:request}).expect(401)
      expect(refreshResponse.body.message).toBe('Invalid or expried token')
  })
  it('should invalidate refresh token after logout', async () => {

  // Step 1: Login
  const loginResponse = await request(app.getHttpServer())
    .post('/auth/login')
    .send({
      email: 'sunny@gmail.com',
      password: '12345'
    })
    .expect(200);

  // Step 2: Get refresh token
  const refreshToken = loginResponse.body.refreshToken;

  expect(refreshToken).toBeDefined();

  // Step 3: Logout
  const logoutResponse = await request(app.getHttpServer())
    .post('/auth/logout')
    .send({
      refresh_token: refreshToken
    })
    .expect(200);

  // Step 4: Verify logout response
  expect(logoutResponse.body.message).toBe(
    'Logout Sucessfully'
  );

  // Step 5: Try to reuse refresh token
  const refreshResponse = await request(app.getHttpServer())
    .post('/auth/refresh')
    .send({
      refresh_token: refreshToken
    })
    .expect(401);

  // Step 6: Verify error
  expect(refreshResponse.body.message).toBe(
    'Invalid refresh session'
  );

});
});