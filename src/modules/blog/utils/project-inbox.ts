// Fictional project P41. Each request is for one supported file, with room in the project quota.
export const MB = 1_000_000;
export const fileLimit = 10 * MB;

export const projectFiles = [
  { name: 'artwork.pdf', bytes: 8 * MB, result: 'passed' },
  { name: 'brief.pdf', bytes: 2 * MB, result: 'timeout', reference: 'F2' },
  { name: 'logo.jpg', bytes: 12 * MB, result: 'unchecked' },
] as const;

type Check = (typeof projectFiles)[number]['result'] | 'checking';

// A finished transfer stays locked until this copy passes. Access here is for authorized staff.
export function fileAccess(bytes: number, check: Check) {
  if (bytes <= 0 || bytes > fileLimit) return 'rejected';
  if (check === 'passed') return 'available';
  if (check === 'timeout') return 'held';
  return 'locked';
}
