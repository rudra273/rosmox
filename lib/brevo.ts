export function parseSender(raw: string, fallbackName: string): { name: string; email: string } {
  const match = raw.match(/^(.*)<([^>]+)>$/);
  if (match) {
    return { name: match[1].trim().replace(/^"|"$/g, "") || fallbackName, email: match[2].trim() };
  }
  return { name: fallbackName, email: raw.trim() };
}
