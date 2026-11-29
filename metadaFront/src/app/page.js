import DomainForm from '@/components/DomainForm';

export default function Home() {
  return (
    <main className="flow">
      <div className="flow-card">
        <h1>Metadata Project</h1>
        <p>Las páginas se construyen desde la base de datos (modelo EAV).</p>
        <DomainForm />
      </div>
    </main>
  );
}
