// `MagicItem.charges` is free text ("3", "1/jour", "2/7"…). The leading integer
// is the current count; anything after it (max, recharge rate) is kept as-is.
const LEADING_COUNT = /^(\s*)(\d+)/;

/** Current charge count, or null when the text has no leading number. */
export const parseChargeCount = (charges: string | null | undefined): number | null => {
  const match = charges?.match(LEADING_COUNT);
  return match ? Number(match[2]) : null;
};

/** Same text with the leading count lowered by one (never below 0). */
export const spendOneCharge = (charges: string): string =>
  charges.replace(
    LEADING_COUNT,
    (_, space: string, count: string) => `${space}${Math.max(Number(count) - 1, 0)}`,
  );
