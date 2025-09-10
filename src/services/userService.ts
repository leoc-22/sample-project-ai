import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { env } from 'src/config/env';

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: Date;
}

const RegisterSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  password: z.string().min(6)
});

const users: Map<string, User> = new Map();

export function clearUsers() {
  users.clear();
}

export function registerUser(input: unknown): Omit<User, 'passwordHash'> {
  const data = RegisterSchema.parse(input);
  const existing = Array.from(users.values()).find((u) => u.email === data.email);
  if (existing) throw new Error('Email already registered');

  const id = uuidv4();
  const passwordHash = bcrypt.hashSync(data.password, 10);
  const user: User = {
    id,
    email: data.email,
    name: data.name,
    passwordHash,
    createdAt: new Date()
  };
  users.set(id, user);
  const { passwordHash: _ph, ...safe } = user;
  return safe;
}

export function authenticate(email: string, password: string): { token: string } {
  const user = Array.from(users.values()).find((u) => u.email === email);
  if (!user) throw new Error('Invalid credentials');
  if (!bcrypt.compareSync(password, user.passwordHash)) throw new Error('Invalid credentials');
  const token = jwt.sign({ sub: user.id, email: user.email }, env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: '1h'
  });
  return { token };
}

export function listUsers(): Array<Omit<User, 'passwordHash'>> {
  return Array.from(users.values()).map(({ passwordHash: _ph, ...safe }) => safe);
}

export function getUserById(id: string): Omit<User, 'passwordHash'> | undefined {
  const user = users.get(id);
  if (!user) return undefined;
  const { passwordHash: _ph, ...safe } = user;
  return safe;
}

