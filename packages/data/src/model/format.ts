const currencyFormat = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 0,
});
const compactCurrencyFormat = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  notation: 'compact',
  maximumFractionDigits: 1,
});
const integerFormat = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });
const percentFormat = new Intl.NumberFormat('tr-TR', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const dateFormat = new Intl.DateTimeFormat('tr-TR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatCurrency = (value: number) => currencyFormat.format(value);
export const formatCompactCurrency = (value: number) => compactCurrencyFormat.format(value);
export const formatInteger = (value: number) => integerFormat.format(value);
export const formatPercent = (value: number) => percentFormat.format(value);
export const formatDate = (timestamp: number) => dateFormat.format(timestamp);
