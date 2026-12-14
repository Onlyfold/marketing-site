const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Parses a legal page date ("November 11, 2026") as UTC midnight, independent of the server's time zone. */
export function parseLegalDate(value: string): Date {
  const match = /^([A-Z][a-z]+) (\d{1,2}), (\d{4})$/.exec(value);
  const month = match
    ? MONTHS.indexOf(match[1] as (typeof MONTHS)[number])
    : -1;
  if (!match || month < 0) {
    throw new Error(`Unrecognised legal date: "${value}"`);
  }
  return new Date(Date.UTC(Number(match[3]), month, Number(match[2])));
}
