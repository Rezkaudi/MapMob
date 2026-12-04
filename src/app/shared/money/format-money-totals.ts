import { formatMoney } from './format-money';
import { Money } from './money';

const NO_AMOUNT = '0';
const CURRENCY_SEPARATOR = ' · ';
// First-strong isolate marks keep "700 ل.س" and "988 $" from mixing when both sit in one RTL line.
const ISOLATE_START = '⁨';
const ISOLATE_END = '⁩';

export function formatMoneyTotals(totals: readonly Money[] | undefined): string {
  if (!totals?.length) {
    return NO_AMOUNT;
  }
  return totals
    .map(({ amount, currency }) => `${ISOLATE_START}${formatMoney(amount, currency)}${ISOLATE_END}`)
    .join(CURRENCY_SEPARATOR);
}
