const formatter = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** '2025-09' → 'Sep 2025' */
export function formatMonth(value: string): string {
  const [year, month] = value.split('-').map(Number);
  return formatter.format(new Date(Date.UTC(year, month - 1, 1)));
}

/** ('2023-06', '2024-08') → 'Jun 2023 – Aug 2024'; no end → 'Jun 2023 – Present' */
export function formatPeriod(start: string, end?: string): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

/** True if `start` is after the current month (evaluated at build time). */
export function isUpcoming(start: string): boolean {
  return start > new Date().toISOString().slice(0, 7);
}
