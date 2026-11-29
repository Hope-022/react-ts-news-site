export function extractFrequency(name: string): string | undefined {
  if (!/\bfm\b|mhz/i.test(name)) return undefined;
  const match = name.match(/\b(\d{2,3}\.\d)\b/);
  if (!match) return undefined;
  const value = Number(match[1]);
  return value >= 87.5 && value <= 108 ? match[1] : undefined;
}