const AZ_MONTHS = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr",
];

const pad = (n: number) => String(n).padStart(2, "0");

const getParts = (date: string | Date) => {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return null;
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth(), // 0-11
    day: d.getUTCDate(),
  };
};

//! 28 oktyabr 2026
export const formatDate = (date: string | Date): string => {
  const p = getParts(date);
  if (!p) return "";
  return `${pad(p.day)} ${AZ_MONTHS[p.month]} ${p.year}`;
};

//! 28.10.2026
export const formatDateDots = (date: string | Date): string => {
  const p = getParts(date);
  if (!p) return "";
  return `${pad(p.day)}.${pad(p.month + 1)}.${p.year}`;
};