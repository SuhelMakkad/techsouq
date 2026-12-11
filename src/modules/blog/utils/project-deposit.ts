// The fictional desk uses whole currency units. The invoice number on a job
// is the one billing saved before sending it, never a payer-entered reference.
type Deposit = {
  id: string;
  customer: string;
  date: string;
  amount: number;
  currency: string;
  invoice?: string;
};

export type DepositJob = Deposit & { active: boolean };
export type DepositPayment = Deposit & { succeeded: boolean };

export function matchDeposit(jobs: DepositJob[], payment: DepositPayment) {
  if (!payment.invoice || !payment.succeeded) return;
  const matches = jobs.filter((job) => job.invoice === payment.invoice);
  const [job] = matches;
  if (
    matches.length === 1 &&
    job.customer === payment.customer &&
    job.amount === payment.amount &&
    job.currency === payment.currency
  ) {
    return { job, canStart: job.active };
  }
}
