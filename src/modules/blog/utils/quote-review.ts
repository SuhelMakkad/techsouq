type Draft = { units: number; price: number };
type Quote = Draft & { version: number };

export function draftTotal({ units, price }: Draft) {
  return units * price;
}

// Q17 uses simple version numbers. Only a successful write advances the saved version.
export function trySave(saved: Quote, form: Quote) {
  if (saved.version !== form.version) {
    return { accepted: false, saved, pending: form } as const;
  }
  return { accepted: true, saved: { ...form, version: saved.version + 1 } } as const;
}

const opened = { version: 7, units: 12, price: 50 };
const alex = { ...opened, units: 15 };
const sam = { ...opened, price: 45 };
const first = trySave(opened, alex);

// The hypothetical overwrite takes the whole form. It never enters the protected history.
const mistake = { units: sam.units, price: sam.price };
const blocked = trySave(first.saved, sam);
if (blocked.accepted) throw new Error('The rehearsal requires Sam to have an older copy.');

// Sam explicitly chooses to keep the saved quantity and apply the pending price.
const reviewed = { ...blocked.saved, price: blocked.pending.price };
const confirmed = trySave(blocked.saved, reviewed);
const attempts = [first, blocked, confirmed];

export const q17 = {
  opened,
  alex,
  sam,
  first,
  mistake,
  blocked,
  reviewed,
  confirmed,
  attempts,
  difference: draftTotal(confirmed.saved) - draftTotal(mistake),
};
