// Absolute UTC dates: the dashboard is statically prerendered, so relative times
// would freeze at build time and vary with the build machine's time zone.
const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(isoDate: string) {
  return DATE_FORMATTER.format(new Date(isoDate));
}

export function formatCount(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}
