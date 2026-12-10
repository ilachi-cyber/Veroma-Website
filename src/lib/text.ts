// Turns *one word* into the page's italic accent. Everything else is escaped.
export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function accent(s: string): string {
  return escapeHtml(s).replace(/\*([^*]+)\*/, '<em>$1</em>');
}

export function plain(s: string): string {
  return s.replace(/\*/g, '');
}

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// 26 November 2026. Written out, no locale needed.
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
