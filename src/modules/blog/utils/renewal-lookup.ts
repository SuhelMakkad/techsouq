export type Renewal = { renewal: string; customer: string; stored: string; approved: string };
export type RenewalRows = [primary: Renewal, duplicate: Renewal, unaffected: Renewal];

type Scenario = 'new' | 'primary' | 'verified' | 'wrong';

// Replay the article's two exports and two maps without dropping unmatched renewals.
export function lookupRenewals(rows: RenewalRows, scenario: Scenario) {
  const [first, second, unaffected] = rows;
  const current = scenario === 'primary' ? first.stored : first.approved;

  const harbor = { id: current, customer: first.customer };
  const canal = { id: unaffected.approved, customer: unaffected.customer };

  const substitutions = new Map<string, string>();
  if (scenario === 'verified' || scenario === 'wrong') {
    substitutions.set(first.stored, current);
    substitutions.set(second.stored, scenario === 'wrong' ? canal.id : current);
  }

  const results = rows.map((row) => {
    const lookup = substitutions.get(row.stored) ?? row.stored;
    const company = [harbor, canal].find(({ id }) => id === lookup);

    return { ...row, lookup, company };
  });

  const count = results.filter((row) => row.company).length;

  return { results, harbor, canal, count };
}
