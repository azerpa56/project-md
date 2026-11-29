'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createApp } from '@/lib/api';

/** The link does not exist: offer to create the app (stage 2) or go back to enter another domain. */
export default function CreateAppPrompt({ domain }) {
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await createApp({ title: title.trim(), domain });
      router.refresh(); // reloads the page: the app now exists with a blank template
    } catch (e) {
      setError(e.message);
      setSaving(false);
    }
  };

  return (
    <div className="flow-card">
      <h1>No existe ninguna app en «{domain}»</h1>
      {!creating ? (
        <>
          <p>¿Desea crear una nueva app?</p>
          <div className="flow-row">
            <button onClick={() => setCreating(true)}>Sí, crearla</button>
            <button className="secondary" onClick={() => router.push('/')}>
              No, ingresar otro dominio
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={submit} className="flow-form">
          <label htmlFor="title">Nombre de la app</label>
          <div className="flow-row">
            <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus required />
            <button type="submit" disabled={saving}>
              {saving ? 'Guardando…' : 'Crear'}
            </button>
          </div>
          {error && <p className="flow-error">{error}</p>}
        </form>
      )}
    </div>
  );
}
