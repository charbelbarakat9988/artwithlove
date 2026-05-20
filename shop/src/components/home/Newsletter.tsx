'use client';

import { useState, FormEvent } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus('success');
        setMessage('Thank you for subscribing! You\'ll hear from us soon.');
        setEmail('');
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus('error');
        setMessage(data.message ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  }

  return (
    <section className="bg-brand-blush/25 py-20 px-6">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-[0.6rem] font-sans font-semibold uppercase tracking-[0.2em] text-brand-rose mb-3">
          Stay Connected
        </p>
        <h2 className="font-display text-4xl font-light tracking-tight text-brand-dark mb-3">
          Join Our Community
        </h2>
        <p className="font-sans text-sm font-light leading-relaxed text-brand-muted mb-8">
          Be the first to know about new collections, behind-the-scenes peeks, and exclusive offers — straight to your inbox.
        </p>

        {status === 'success' ? (
          <div className="rounded-sm bg-brand-sage/15 border border-brand-sage/30 px-6 py-4">
            <p className="font-sans text-sm font-light text-brand-dark">{message}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                disabled={status === 'loading'}
                className="flex-1 border border-brand-blush rounded-sm bg-white px-4 py-3 text-sm font-light text-brand-dark placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-rose transition-colors duration-200 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex-shrink-0 inline-flex items-center justify-center rounded-sm font-sans text-xs uppercase tracking-wider font-medium px-7 py-3 bg-brand-rose text-white hover:opacity-90 transition-opacity duration-200 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose active:scale-95 disabled:opacity-60 disabled:pointer-events-none"
              >
                {status === 'loading' ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    Subscribing…
                  </span>
                ) : (
                  'Subscribe'
                )}
              </button>
            </div>
            {status === 'error' && (
              <p className="mt-3 font-sans text-xs text-brand-rose">{message}</p>
            )}
          </form>
        )}

        <p className="mt-5 font-sans text-[0.6rem] text-brand-muted/60 tracking-wide">
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
