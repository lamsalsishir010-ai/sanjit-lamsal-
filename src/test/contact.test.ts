import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
import { safeExternalLink } from '@/lib/portfolio';
const valid = { name: 'Visitor', email: 'visitor@example.com', subject: 'Hello', message: 'I would like to connect.' };
describe('Contact validation', () => {
  it('requires a name, email, subject and message', () => { for (const key of ['name', 'email', 'subject', 'message']) expect(contactSchema.safeParse({ ...valid, [key]: ' ' }).success).toBe(false); });
  it('rejects an invalid email', () => { expect(contactSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false); });
  it('rejects oversized messages', () => { expect(contactSchema.safeParse({ ...valid, message: 'a'.repeat(5001) }).success).toBe(false); });
  it('accepts and trims valid messages', () => { expect(contactSchema.parse({ ...valid, name: ' Visitor ' }).name).toBe('Visitor'); });
});
describe('Editable external links', () => {
  it('only allows configured HTTPS destinations', () => { expect(safeExternalLink('')).toBeNull(); expect(safeExternalLink('javascript:alert(1)')).toBeNull(); expect(safeExternalLink('https://github.com/')).toBe('https://github.com/'); });
});
