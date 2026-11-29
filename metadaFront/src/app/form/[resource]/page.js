import { cache } from 'react';
import Link from 'next/link';
import { fetchPage } from '@/lib/api';
import PageRenderer from '@/components/PageRenderer';
import CreateAppPrompt from '@/components/CreateAppPrompt';

// One backend call per request, shared by generateMetadata and the page
const loadPage = cache(fetchPage);

export async function generateMetadata({ params }) {
  const { resource } = await params;
  const result = await loadPage(decodeURIComponent(resource));
  return { title: result.status === 'ok' ? result.page.app_name || resource : resource };
}

/** URL /form/<domain>: locate the app and render its page (flow diagram). */
export default async function AppPage({ params }) {
  const { resource } = await params;
  const domain = decodeURIComponent(resource);
  const result = await loadPage(domain);

  if (result.status === 'not-found') {
    return (
      <main className="flow">
        <CreateAppPrompt domain={domain} />
      </main>
    );
  }

  if (result.status === 'error') {
    return (
      <main className="flow">
        <div className="flow-card">
          <h1>Error</h1>
          <p className="flow-error">{result.message}</p>
          <Link href="/">Volver</Link>
        </div>
      </main>
    );
  }

  if (result.page.sections.length === 0) {
    return (
      <main className="flow">
        <div className="flow-card">
          <h1>{result.page.app_name || domain}</h1>
          <p>Plantilla en blanco: esta app todavía no tiene elementos.</p>
          <p className="flow-hint">
            Para diseñarla, guarda su página con <code>PUT /api/pages/{domain}</code> (mismo formato JSON que
            devuelve <code>GET</code>).
          </p>
        </div>
      </main>
    );
  }

  return <PageRenderer page={result.page} />;
}
