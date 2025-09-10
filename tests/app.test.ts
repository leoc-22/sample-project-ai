import request from 'supertest';
import { createApp } from 'src/app';
import { clearUsers, registerUser } from 'src/services/userService';
import { clearOrders } from 'src/services/orderService';

const maybeDescribe = process.env.NO_LISTEN ? describe.skip : describe;

maybeDescribe('app routes', () => {
  const app = createApp();

  beforeEach(() => {
    clearUsers();
    clearOrders();
  });

  test('GET /health', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
  });

  test('POST /users then login', async () => {
    const res = await request(app).post('/users').send({
      email: 'user@example.com',
      name: 'User',
      password: 'password123'
    });
    expect(res.status).toBe(201);
    const user = res.body;
    expect(user).toHaveProperty('id');

    const login = await request(app)
      .post('/auth/login')
      .send({ email: 'user@example.com', password: 'password123' });
    expect(login.status).toBe(200);
    expect(login.body).toHaveProperty('token');
  });

  test('POST /orders and list by user', async () => {
    const u = registerUser({ email: 'a@ex.com', name: 'A', password: 'secret12' });
    const orderRes = await request(app).post('/orders').send({
      userId: u.id,
      items: [
        { sku: 'A', name: 'Item A', qty: 1, price: 200 },
        { sku: 'B', name: 'Item B', qty: 2, price: 300 }
      ]
    });
    expect(orderRes.status).toBe(201);
    const listRes = await request(app).get(`/users/${u.id}/orders`);
    expect(listRes.status).toBe(200);
    expect(Array.isArray(listRes.body)).toBe(true);
    expect(listRes.body.length).toBe(1);
  });
});
