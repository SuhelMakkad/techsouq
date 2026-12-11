// The fixed, tracked recipe and Available snapshot in the Shopify Bundles article.
type Parts = { cups: number; sleeves: number };
const east = { cups: 5, sleeves: 3 };
const west = { cups: 4, sleeves: 2 };

function forKits(count: number): Parts {
  return { cups: 2 * count, sleeves: count };
}

export const order = forKits(3);
export const pooled = { cups: east.cups + west.cups, sleeves: east.sleeves + west.sleeves };

export function kitCount({ cups, sleeves }: Parts) {
  return Math.max(0, Math.min(Math.floor(cups / 2), sleeves));
}

export type Transfer = 'before' | 'incoming' | 'received';

// Only the missing cup can travel in this example. The donor's protected
// demand still appears in Available and must be covered after dispatch.
export function kitStock(keep: 1 | 2, stage: Transfer) {
  const protectedStock = forKits(keep);
  const missingCups = order.cups - east.cups;
  const spareCups = west.cups - protectedStock.cups;
  const allowed = spareCups >= missingCups && west.sleeves >= protectedStock.sleeves;
  const sent = allowed && stage !== 'before' ? missingCups : 0;
  const received = stage === 'received' ? sent : 0;

  return {
    east: { ...east, cups: east.cups + received },
    west: { ...west, cups: west.cups - sent },
    incoming: sent - received,
    protectedStock,
    spareCups,
    allowed,
  };
}
