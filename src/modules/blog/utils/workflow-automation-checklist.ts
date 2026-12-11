// Fictional records from section 7 of the acceptance worksheet. The project system
// has the timed-out result even while the work ledger has no link to it.
export const booking = { id: 'B-112', customer: 'Mira Co.' };
export const existingProject = { id: 'P-812', booking: booking.id, customer: booking.customer };
export const heldBooking = 'B-111';
const straightforward = Array.from({ length: 10 }, (_, i) => `B-${101 + i}`);
export const deliveries = [...straightforward, heldBooking, booking.id, 'B-101', 'B-105', 'B-109'];
export const bookings = [...new Set(deliveries)];
export const repeats = deliveries.filter((id, index) => deliveries.indexOf(id) !== index);

export function findLink(results: (typeof existingProject)[]) {
  const [match, ...others] = results.filter((result) => result.booking === booking.id);
  if (others.length || !match?.id || match.customer !== booking.customer) return null;
  return match.id;
}

// Each snapshot is rebuilt from distinct jobs. The close-up and the batch
// replay use the same lookup, never two increments to a running total.
export function ledger(
  results: (typeof existingProject)[],
  checks?: { corrected: boolean; eligible: boolean; noExistingWork: boolean },
) {
  const existing = findLink(results);
  const create = checks?.corrected && checks.eligible && checks.noExistingWork;
  return bookings.map((id) => {
    if (id === booking.id)
      return { id, project: existing, state: existing ? 'existing' : 'unknown' };
    if (id === heldBooking) {
      return { id, project: create ? 'P-811' : null, state: create ? 'new' : 'held' };
    }
    return { id, project: id.replace('B-1', 'P-8'), state: 'verified' };
  });
}
