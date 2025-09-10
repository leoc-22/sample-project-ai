import { authenticate, clearUsers, listUsers, registerUser } from 'src/services/userService';

describe('services/userService', () => {
  beforeEach(() => clearUsers());

  test('register and list users', () => {
    const u = registerUser({ email: 'a@ex.com', name: 'A', password: 'secret12' });
    expect(u).toHaveProperty('id');
    expect(u).toMatchObject({ email: 'a@ex.com', name: 'A' });
    const all = listUsers();
    expect(all).toHaveLength(1);
  });

  test('cannot register same email twice', () => {
    registerUser({ email: 'a@ex.com', name: 'A', password: 'secret12' });
    expect(() => registerUser({ email: 'a@ex.com', name: 'B', password: 'otherpwd' })).toThrow(
      /already registered/
    );
  });

  test('authenticate returns JWT', () => {
    registerUser({ email: 'a@ex.com', name: 'A', password: 'secret12' });
    const { token } = authenticate('a@ex.com', 'secret12');
    expect(typeof token).toBe('string');
    expect(token.split('.')).toHaveLength(3);
  });
});

