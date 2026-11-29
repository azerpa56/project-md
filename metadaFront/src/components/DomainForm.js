'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

/** Start of the flow: the user enters the domain of the app to open. */
export default function DomainForm({ initial = '' }) {
  const router = useRouter();
  const [domain, setDomain] = useState(initial);

  const submit = (event) => {
    event.preventDefault();
    const value = domain.trim();
    if (value) router.push(`/form/${encodeURIComponent(value)}`);
  };

  return (
    <form onSubmit={submit} className="flow-form">
      <label htmlFor="domain">Dominio de la aplicación</label>
      <div className="flow-row">
        <input
          id="domain"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="doctor"
          autoFocus
          required
        />
        <button type="submit">Abrir</button>
      </div>
    </form>
  );
}
