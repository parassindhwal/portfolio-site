import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">That page doesn&apos;t exist, or it moved.</p>
      <Link href="/" className="mt-8 inline-block text-accent hover:underline">
        Back home
      </Link>
    </div>
  );
}
