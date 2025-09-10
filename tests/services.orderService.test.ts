import { clearOrders, createOrder, listOrdersByUser } from 'src/services/orderService';
import { v4 as uuidv4 } from 'uuid';

describe('services/orderService', () => {
  beforeEach(() => clearOrders());

  test('create order with discount and tax', () => {
    const userId = uuidv4();
    const order = createOrder({
      userId,
      items: [
        { sku: 'A', name: 'Item A', qty: 2, price: 1000 },
        { sku: 'B', name: 'Item B', qty: 1, price: 500 }
      ],
      discount: 0.1, // 10%
      taxRate: 0.07 // 7%
    });

    // subtotal = 2*1000 + 1*500 = 2500; discounted = 2250; tax=157.5 -> 157; total=2250+157=2407 (currency.js rounds down with precision:0)
    expect(order.subtotal).toBe(2250);
    expect(order.tax).toBe(157);
    expect(order.total).toBe(2407);

    const list = listOrdersByUser(userId);
    expect(list).toHaveLength(1);
  });
});

