import { isEmail, toSlug, toTitleCase, truncate } from 'src/utils/string';

describe('utils/string', () => {
  test('toTitleCase', () => {
    expect(toTitleCase('hello world')).toBe('Hello World');
  });

  test('toSlug', () => {
    expect(toSlug('Hello, World!  ')).toBe('hello-world');
  });

  test('truncate', () => {
    expect(truncate('abcdef', 4)).toBe('abc…');
    expect(truncate('abc', 10)).toBe('abc');
  });

  test('isEmail', () => {
    expect(isEmail('user@example.com')).toBe(true);
    expect(isEmail('invalid@')).toBe(false);
  });
});

