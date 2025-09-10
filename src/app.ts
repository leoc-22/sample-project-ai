import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import { env } from 'src/config/env';
import { registerUser, listUsers, authenticate } from 'src/services/userService';
import { createOrder, listOrdersByUser } from 'src/services/orderService';
import { getJson } from 'src/utils/http';

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(compression());
  app.use(express.json());
  app.use(morgan('dev'));

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', env: env.NODE_ENV });
  });

  app.get('/users', (_req, res) => {
    res.json(listUsers());
  });

  app.post('/users', (req, res) => {
    try {
      const user = registerUser(req.body);
      res.status(201).json(user);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      res.status(400).json({ error: message });
    }
  });

  app.post('/auth/login', (req, res) => {
    const { email, password } = req.body || {};
    try {
      const token = authenticate(email, password);
      res.json(token);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      res.status(401).json({ error: message });
    }
  });

  app.post('/orders', (req, res) => {
    try {
      const order = createOrder(req.body);
      res.status(201).json(order);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      res.status(400).json({ error: message });
    }
  });

  app.get('/users/:userId/orders', (req, res) => {
    const { userId } = req.params;
    const orders = listOrdersByUser(userId);
    res.json(orders);
  });

  app.get('/external/ping', async (_req, res) => {
    try {
      const data = await getJson<unknown>('/ping');
      res.json({ ok: true, data });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      res.status(502).json({ ok: false, error: message });
    }
  });

  return app;
}
