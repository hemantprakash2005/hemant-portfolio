const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
];

function pointValue(text, isEnd) {
  if (!text) return null;
  const s = String(text).toLowerCase();
  if (/present|current|now|ongoing/.test(s)) return Infinity;
  const yearMatch = s.match(/\b(19|20)\d{2}\b/);
  if (!yearMatch) return null;
  const year = Number(yearMatch[0]);
  let month = null;
  for (let i = 0; i < MONTHS.length; i += 1) {
    const name = MONTHS[i];
    if (s.includes(name) || s.includes(name.slice(0, 3))) {
      month = i;
      break;
    }
  }
  if (month === null) month = isEnd ? 11 : 0;
  return year * 12 + month;
}

/**
 * Turns a date or date range into a number for sorting.
 * Ranges like "May 2025 — June 2025" use the end date, so "Present" comes first.
 */
export function timeKey(value) {
  if (value === null || value === undefined) return -Infinity;
  const text = String(value).trim();
  if (!text) return -Infinity;
  let startText = text;
  let endText = '';
  const parts = text.split(/\s*[—–]\s*|\s+-\s+/);
  if (parts.length >= 2) {
    startText = parts[0];
    endText = parts[parts.length - 1];
  } else {
    const range = text.match(/^(\d{4})\s*[-—–]\s*(\d{4})$/);
    if (range) {
      startText = range[1];
      endText = range[2];
    }
  }
  const start = pointValue(startText, false);
  const end = pointValue(endText || startText, true);
  if (end === Infinity) return Infinity;
  return end ?? start ?? -Infinity;
}

/** Returns a new list sorted newest first, like LinkedIn. */
export function sortByTime(items, getTime = (item) => item.period ?? item.year) {
  return items
    .map((item, index) => ({ item, index, key: timeKey(getTime(item)) }))
    .sort((a, b) => b.key - a.key || a.index - b.index)
    .map((entry) => entry.item);
}
