export const getFormattedPersianDate = (
  date: Date = new Date(),
  options: {
    separator?: string;
    numbers?: 'fa' | 'en';
  } = { separator: '، ', numbers: 'fa' }
): string => {
  const { separator, numbers } = options;
  const dayName = date.toLocaleDateString('fa-IR', { weekday: 'long' });
  const day = numbers === 'fa' 
    ? date.getDate().toLocaleString('fa-IR') 
    : date.getDate().toString();
  const month = date.toLocaleDateString('fa-IR', { month: 'long' });
  const year = date.toLocaleDateString('fa-IR', { year: 'numeric' });
  return `${dayName}${separator}${day} ${month} ${year}`;
};

export const getTodayPersianDate = (): string => {
  return getFormattedPersianDate();
};