import { branch } from '../lib/covers/branch.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Which deal decides it?',
  subtitle: 'In this fictional October group, search will finish at 60% to 70%.',

  body: branch({
    start: { title: 'Last referral', detail: '1 of 4 still open' },
    options: [
      { title: 'Open', detail: 'Ranking unsettled', tone: 'saffron' },
      { title: 'Lost', detail: 'Referrals at 50%. Search wins.' },
      { title: 'Signed', detail: 'Referrals win at 75%.' },
    ],
  }),
});
