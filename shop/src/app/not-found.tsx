import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-brand-cream px-6 text-center">
      {/* Decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brand-blush opacity-30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-brand-pale opacity-40 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-md">
        {/* Large decorative number */}
        <p className="font-display text-[10rem] leading-none font-light text-brand-blush select-none">
          404
        </p>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-brand-dark -mt-4 mb-4">
          Page Not Found
        </h1>

        <p className="font-sans text-brand-muted text-base leading-relaxed mb-8">
          The page you are looking for may have been moved, renamed, or simply
          doesn&apos;t exist. Let&apos;s get you back to something beautiful.
        </p>

        <Link
          href="/"
          className="
            inline-flex items-center gap-2
            px-8 py-3 rounded-full
            bg-brand-rose text-white
            font-sans font-medium text-sm tracking-wide
            transition-transform transition-opacity duration-200 ease-out
            hover:opacity-90 hover:scale-105
            active:scale-95
            focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose
          "
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
