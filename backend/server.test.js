const request = require('supertest');
const { app, ensureDatabase, pool } = require('./app');

beforeAll(async () => {
  await ensureDatabase();
});

afterAll(async () => {
  await pool.end();
});

describe('API health', () => {
  it('returns ok', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});

describe('Student API', () => {
  it('returns student details for ST001', async () => {
    const response = await request(app).get('/api/student/ST001');
    expect(response.status).toBe(200);
    expect(response.body.studentId).toBe('ST001');
    expect(response.body.name).toBe('Emmanuel Adedoyin');
  });

  it('returns 404 for unknown student', async () => {
    const response = await request(app).get('/api/student/UNKNOWN');
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: 'Student not found' });
  });
});
