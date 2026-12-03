/**
 * Copies text, resolving `true` on success. Never throws: the Clipboard API can be
 * missing (insecure origin) or rejected (permissions, iframes), and callers decide
 * the fallback.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (!navigator.clipboard) return false;
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
