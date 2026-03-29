import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-cream">
      <p className="text-[0.65rem] tracking-[5px] uppercase font-body text-gold mb-4">404</p>
      <h1 className="font-heading text-6xl md:text-8xl text-primary mb-4">Page Not Found</h1>
      <div className="gold-divider my-6" />
      <p className="font-body text-muted text-sm tracking-wide mb-10">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn-gold inline-block">
        Return Home
      </Link>
    </div>
  );
}
