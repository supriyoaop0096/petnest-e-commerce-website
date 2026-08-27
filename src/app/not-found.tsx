import Link from "next/link";
import { PawPrint } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-peach text-orange animate-paw-float">
        <PawPrint size={36} />
      </span>
      <h1 className="mt-6 font-serif-display text-4xl text-forest">404</h1>
      <p className="mt-2 text-charcoal/60">Looks like this page ran off chasing a squirrel.</p>
      <Link href="/" className="btn-pop mt-6 rounded-full bg-orange px-8 py-3 text-sm font-semibold text-white">
        Back to Home
      </Link>
    </div>
  );
}
