export const waitlistFields = [
  {
    key: 'groups',
    label: 'Group sizes in joining order',
    hint: 'Enter 1 to 8 groups, each with 1 to 99 people. The first is A, the second B and so on.',
    value: '3, 2, 2',
  },
  {
    key: 'totals',
    label: 'Possible seat totals at review',
    hint: 'Start with seats available now. Include every possible larger total in ascending order. Use 1 to 10 totals from 0 to 99.',
    value: '2, 3, 4',
  },
] as const;

type Key = (typeof waitlistFields)[number]['key'];
type Choice = { used: number; groups: string[] };

function parseList(text: string) {
  const parts = text.split(',').map((part) => part.trim());

  if (parts.some((part) => !/^[0-9]{1,2}$/.test(part))) return [];

  return parts.map(Number);
}

function combinations(sizes: number[]) {
  let choices: Choice[] = [{ used: 0, groups: [] }];

  for (const [index, size] of sizes.entries()) {
    const name = String.fromCharCode(65 + index);

    // Visit the option containing this party first within each tied prefix.
    choices = choices.flatMap(({ used, groups }) => [
      { used: used + size, groups: [...groups, name] },
      { used, groups },
    ]);
  }

  return choices;
}

export function planWaitlist(input: Record<Key, string>) {
  const sizes = parseList(input.groups);
  const totals = parseList(input.totals);

  if (!sizes.length || sizes.length > 8 || sizes.includes(0)) {
    return {
      field: 'groups',
      error: 'Enter 1 to 8 group sizes from 1 to 99, separated by commas.',
    } as const;
  }

  if (!totals.length || totals.length > 10 || totals.some((n, i) => i > 0 && n <= totals[i - 1])) {
    return {
      field: 'totals',
      error:
        'Enter 1 to 10 increasing totals from 0 to 99, separated by commas. Start with seats available now.',
    } as const;
  }

  const choices = combinations(sizes);
  const cases = totals.map((total) => {
    let best: Choice = { used: 0, groups: [] };

    for (const choice of choices) {
      if (choice.used <= total && choice.used > best.used) best = choice;
    }

    return { total, ...best };
  });

  const common = cases[0].groups.filter((name) => cases.every((row) => row.groups.includes(name)));

  const verdict = common.length
    ? 'To keep the fullest offer, you can offer seats now to ' + common.join(' + ') + '.'
    : 'Wait for review. No group fits every winning plan.';

  const lines = cases.map(({ total, groups, used }) =>
    [total + ' available', groups.join(' + ') || 'No group fits', used + ' offered'].join(' · '),
  );

  const detail =
    'Most seats offered, then joining order. Fixed groups and protected seats. Include every possible total. Leave out prior commitments and their seats. Assume every offer is taken.';
  const report = [
    'Group sizes from A onwards — ' + sizes.join(', '),
    'Seats now — ' + totals[0],
    verdict,
    ...lines,
    detail,
  ].join('\n');

  return { cases, common, verdict, lines, detail, report };
}
