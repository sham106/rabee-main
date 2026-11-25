export function sanitizeBarcode(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, '');
}

export function isValidBarcode(barcode: string): boolean {
  const cleaned = sanitizeBarcode(barcode);
  // Accept standard alphanumeric courier barcodes (4 to 40 chars, letters, digits, hyphens, underscores)
  return /^[A-Z0-9_-]{4,40}$/.test(cleaned);
}

export function formatTimestamp(isoString: string | null | undefined): string | null {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat('en-MU', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}
