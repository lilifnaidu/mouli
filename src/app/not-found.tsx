import Link from "next/link";
import { ArrowLeft, Sprout } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-cream px-5 pb-20 pt-32">
      <div className="max-w-lg text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest text-sage">
          <Sprout className="h-6 w-6" />
        </span>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-botanical">
          Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">
          This garden path leads nowhere.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          The page you are looking for may have moved or does not exist. Return
          home to explore our landscaping services and interactive 3D garden.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-forest-light"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
