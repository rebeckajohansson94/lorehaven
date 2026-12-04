// shown instead of a page when something unexpected goes wrong while it loads, for example if the database is down. it must be a client component, since it reacts to clicks.
"use client";

import { useEffect } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function ErrorPage({ error, unstable_retry }: ErrorPageProps) {
  // writes the error to the browser console, so it can be found when debugging.
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex flex-col items-center text-center gap-6 py-32">
      <p className="text-sm italic text-gold">Something went wrong</p>
      <h1 className="text-5xl">The archive could not be opened</h1>
      <p className="text-beige max-w-md">
        Something unexpected happened while loading this page. Please try again,
        or go back to the home page.
      </p>

      <div className="flex gap-4 mt-2">
        {/* tries to load the page again, since the problem may only be temporary */}
        <Button variant="filled" onClick={() => unstable_retry()}>
          Try again
        </Button>
        <Link href="/">
          <Button variant="outline">Back to home</Button>
        </Link>
      </div>
    </section>
  );
}
