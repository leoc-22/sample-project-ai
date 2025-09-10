import currency from 'currency.js';
import _ from 'lodash';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';

export interface OrderItem {
  sku: string;
  name: string;
  qty: number;
  price: number; // unit price in cents
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number; // cents
  tax: number; // cents
  total: number; // cents
  createdAt: Date;
}

const OrderItemSchema = z.object({
  sku: z.string().min(1),
  name: z.string().min(1),
  qty: z.number().int().positive(),
  price: z.number().int().nonnegative()
});

const CreateOrderSchema = z.object({
  userId: z.string().uuid(),
  items: z.array(OrderItemSchema).min(1),
  taxRate: z.number().nonnegative().max(1).default(0.07),
  discount: z.number().nonnegative().max(1).default(0)
});

const orders: Map<string, Order> = new Map();

export function clearOrders() {
  orders.clear();
}

export function createOrder(input: unknown): Order {
  const data = CreateOrderSchema.parse(input);
  const id = uuidv4();
  const subtotal = _.sumBy(data.items, (it) => it.qty * it.price);
  const discounted = Math.round(
    currency(subtotal, { precision: 0 }).multiply(1 - data.discount).value
  );
  const tax = Math.floor(discounted * data.taxRate);
  const total = discounted + tax;
  const order: Order = {
    id,
    userId: data.userId,
    items: data.items,
    subtotal: discounted,
    tax,
    total,
    createdAt: new Date()
  };
  orders.set(id, order);
  return order;
}

export function getOrder(id: string): Order | undefined {
  return orders.get(id);
}

export function listOrdersByUser(userId: string): Order[] {
  return Array.from(orders.values()).filter((o) => o.userId === userId);
}
