import { Compass, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 pt-20">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-50 text-primary-600">
          <Compass className="h-8 w-8" aria-hidden />
        </div>
        <h1 className="mt-6 text-4xl font-extrabold text-navy-900">This page wandered off</h1>
        <p className="mt-3 text-sm leading-relaxed text-navy-600">
          We couldn't find the page you're looking for. It may have moved — or the office you're hunting for might be
          on a different route.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">Back to Home</Link>
          <Link href="/offices" className="btn-secondary">
            <Search className="h-4 w-4" aria-hidden /> Find Offices
          </Link>
        </div>
      </div>
    </div>
  );
}
