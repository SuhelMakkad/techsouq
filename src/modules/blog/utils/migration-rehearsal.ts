// One fixed snapshot, an empty destination and disjoint sets of removed rows.
export function reconcileCustomers(snapshot: number, excluded: number, absorbed: number) {
  return snapshot - excluded - absorbed;
}

// The article accounts for all other projects separately. A valid destination ID
// still has to be the one in the approved mapping for this particular project.
export function countCorrectLinks(otherCorrect: number, expected: string, observed: string) {
  return otherCorrect + Number(expected === observed);
}
