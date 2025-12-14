export type Dateish = Date | number | string;

export const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1e3;

/**
 * Returns the start moment (0:00:00.000) of a given {@link Date}.
 */
export function dateOf(date: Dateish = new Date()) {
  const currentDate = date instanceof Date ? date : new Date(date);
  currentDate.setHours(0);
  currentDate.setMinutes(0);
  currentDate.setSeconds(0);
  currentDate.setMilliseconds(0);
  return currentDate;
}

/**
 * Returns the start moment (0:00:00.000) of today.
 */
export function today() {
  return dateOf(undefined);
}

/**
 * Retrieves a {@link Date} before the given date a given number of days.
 * @param days the number of days.
 * @param date the given date (default: {@link today}).
 */
export function dateBefore(days = 0, date?: Dateish) {
  const d = dateOf(date);
  if (Number.isNaN(days)) return d;
  return new Date(d.getTime() - days * MILLISECONDS_PER_DAY);
}

/**
 * Retrieves a {@link Date} after the given date a given number of days.
 * @param days the number of days.
 * @param date the given date (default: {@link today}).
 */
export function dateAfter(days = 0, date?: Dateish) {
  const d = dateOf(date);
  if (Number.isNaN(days)) return d;
  return new Date(d.getTime() + days * MILLISECONDS_PER_DAY);
}

/**
 * Returns the number of days from the first {@link Date} to the second {@link Date}.
 * @param date1 the first date.
 * @param date2 the second date.
 */
export function daysBetween(date1: Dateish, date2: Dateish) {
  const d1 = dateOf(date1);
  const d2 = dateOf(date2);
  return (d2.getTime() - d1.getTime()) / MILLISECONDS_PER_DAY;
}

/**
 * Checks if two given {@link Date}s are the same date.
 */
export function isSameDate(date1: Dateish, date2: Dateish) {
  return daysBetween(date1, date2) === 0;
}
