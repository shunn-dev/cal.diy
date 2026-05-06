import Link from "next/link";

export default function Footer(): JSX.Element {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="mt-auto w-full border-t bg-background py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <ul className="flex flex-wrap justify-center gap-6 text-sm">
            <li>
              <Link href="/terms" className="transition hover:opacity-75">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="transition hover:opacity-75">
                Privacy Policy
              </Link>
            </li>
          </ul>
          <p className="text-center text-muted-foreground text-sm">
            &copy; {currentYear} Dibs Technology, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
