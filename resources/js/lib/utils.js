import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function relativeTime(date, inverse = false) {
  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const dateObj = new Date(date);
  const localDateStr = dateObj.toLocaleString('en-US', {
    timeZone: userTimeZone,
  });
  const localDate = new Date(localDateStr);

  const rtf2 = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });

  const diffTime = Math.abs(new Date() - localDate);
  const diffMinutes = Math.floor(diffTime / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffMonths / 12);

  if (diffYears > 0) {
    return rtf2.format(inverse ? -diffYears : diffYears, 'year');
  } else if (diffMonths > 0) {
    return rtf2.format(inverse ? -diffMonths : diffMonths, 'month');
  } else if (diffDays > 0) {
    return rtf2.format(inverse ? -diffDays : diffDays, 'day');
  } else if (diffHours > 0) {
    return rtf2.format(inverse ? -diffHours : diffHours, 'hour');
  } else if (diffMinutes > 0) {
    return rtf2.format(inverse ? -diffMinutes : diffMinutes, 'minute');
  } else {
    return rtf2.format(
      inverse ? -Math.floor(diffTime / 1000) : Math.floor(diffTime / 1000),
      'second'
    );
  }
}

export function relativeTimeBetween(date1, date2, inverse = false) {
  const rtf2 = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });

  const diffTime = Math.abs(date1 - date2);
  const diffMinutes = Math.floor(diffTime / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffMonths / 12);

  let result = '';
  if (diffYears > 0) {
    result = rtf2.format(inverse ? -diffYears : diffYears, 'year');
  } else if (diffMonths > 0) {
    result = rtf2.format(inverse ? -diffMonths : diffMonths, 'month');
  } else if (diffDays > 0) {
    result = rtf2.format(inverse ? -diffDays : diffDays, 'day');
  } else if (diffHours > 0) {
    result = rtf2.format(inverse ? -diffHours : diffHours, 'hour');
  } else if (diffMinutes > 0) {
    result = rtf2.format(inverse ? -diffMinutes : diffMinutes, 'minute');
  } else {
    result = rtf2.format(
      inverse ? -Math.floor(diffTime / 1000) : Math.floor(diffTime / 1000),
      'second'
    );
  }

  return result.replace('hace ', '');
}

export function isDarkMode() {
  const appearance = document.cookie
    .split('; ')
    .find(row => row.startsWith('appearance='))
    .split('=')[1];

  return appearance === 'dark';
}

export function dateSqlToHuman(isoDateStr) {
  if (typeof isoDateStr !== 'string') return 'Fecha inválida';

  const date = new Date(isoDateStr);
  if (isNaN(date.getTime())) return 'Fecha inválida';

  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();

  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');

  return `${day}/${month}/${year} ${hours}:${minutes}`;
}
