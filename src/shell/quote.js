export const IS_WIN = process.platform === 'win32';

export function quoteWinArg(arg) {
  const str = String(arg);
  if (str.length === 0) return '""';
  if (!/[\s"&<>|^()]/.test(str)) return str;
  return `"${str.replace(/"/g, '""')}"`;
}