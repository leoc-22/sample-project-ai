import _ from 'lodash';
import slugify from 'slugify';

export function toTitleCase(input: string): string {
  return _.startCase(_.toLower(input));
}

export function toSlug(input: string): string {
  return slugify(input, { lower: true, strict: true, trim: true });
}

export function truncate(input: string, length = 50, suffix = '…'): string {
  if (input.length <= length) return input;
  return input.slice(0, Math.max(0, length - suffix.length)) + suffix;
}

export function isEmail(input: string): boolean {
  // Simple email check; in real life use a validator
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
}

