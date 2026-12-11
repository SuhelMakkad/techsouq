// The article's fictional busy month. Every account is eligible for User Pass.
export const busyMonth = { intake: 90, status: 40, other: 10, pool: 120 } as const;

export const separatePasses = busyMonth.intake + busyMonth.status + busyMonth.other;

export function combinedPasses(shared: number) {
  if (
    !Number.isInteger(shared) ||
    shared < 0 ||
    shared > Math.min(busyMonth.intake, busyMonth.status)
  ) {
    throw new RangeError('Shared accounts must fit both monthly lists.');
  }

  return separatePasses - shared;
}
