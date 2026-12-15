import Link from 'next/link';

export function DatabaseAccessNotice({ status }: { status: 'connecting' | 'permission_denied' | 'offline' }) {
  const connecting = status === 'connecting';
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
      <section className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-sky-800">Ceeyem Marine Foods</p>
        <h1 role="status" className="text-xl font-bold text-slate-900">
          {connecting ? 'Checking access…' : status === 'offline' ? 'Connection unavailable' : 'Staff access required'}
        </h1>
        {!connecting && (
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {status === 'offline'
              ? 'Check your connection and reload this page before entering records.'
              : 'This device cannot open or save business records. Contact your administrator to set up access.'}
          </p>
        )}
        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-sky-800">Back to store</Link>
      </section>
    </main>
  );
}
