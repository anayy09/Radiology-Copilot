import request from 'supertest';
import { app } from '../app.js';

describe('Health Routes', () => {
  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/api/health');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('services');
    });
  });
});

describe('Studies Routes', () => {
  describe('GET /api/studies', () => {
    it('should return paginated studies list', async () => {
      const response = await request(app)
        .get('/api/studies')
        .query({ page: 1, limit: 10 });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
    });

    it('should accept filter parameters', async () => {
      const response = await request(app)
        .get('/api/studies')
        .query({ 
          page: 1, 
          limit: 10, 
          status: 'COMPLETED' 
        });

      expect(response.status).toBe(200);
    });
  });

  describe('GET /api/studies/:id', () => {
    it('should return 404 for non-existent study', async () => {
      const response = await request(app)
        .get('/api/studies/non-existent-id');

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('POST /api/studies/upload', () => {
    it('should return 400 when no file is uploaded', async () => {
      const response = await request(app)
        .post('/api/studies/upload')
        .send({});

      expect(response.status).toBe(400);
    });
  });
});

describe('Metrics Routes', () => {
  describe('GET /api/metrics/overview', () => {
    it('should return overview metrics', async () => {
      const response = await request(app).get('/api/metrics/overview');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
    });
  });

  describe('GET /api/metrics/findings', () => {
    it('should return findings distribution', async () => {
      const response = await request(app).get('/api/metrics/findings');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
    });
  });
});
