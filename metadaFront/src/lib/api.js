// Base URL of the Spring Boot backend.
// API_URL is used on the server (rendering); NEXT_PUBLIC_API_URL in the browser.
export const API_URL =
  (typeof window === 'undefined' ? process.env.API_URL : undefined) ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:8080';

/**
 * Stage 1 of the flow: ask the backend to build the page of the app with this domain.
 * Returns { status: 'ok', page } | { status: 'not-found' } | { status: 'error', message }.
 */
export async function fetchPage(domain) {
  try {
    const res = await fetch(`${API_URL}/api/pages/${encodeURIComponent(domain)}`, { cache: 'no-store' });
    if (res.status === 404) return { status: 'not-found' };
    if (!res.ok) return { status: 'error', message: `El backend respondió ${res.status}` };
    return { status: 'ok', page: await res.json() };
  } catch {
    return { status: 'error', message: `No se pudo conectar con el backend en ${API_URL}` };
  }
}

/** Stage 2 of the flow: save title and domain in the app table (blank template). */
export async function createApp({ title, domain }) {
  const res = await fetch(`${API_URL}/api/apps`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, domain, status: true }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `El backend respondió ${res.status}`);
  }
  return res.json();
}
