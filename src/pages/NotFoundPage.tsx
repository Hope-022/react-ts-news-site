import { Link } from "react-router";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Page not found");

  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      <p className="font-display text-6xl text-vermilion">404</p>
      <h1 className="mt-2 text-2xl font-bold">We couldn't find that page</h1>
      <p className="mt-3 text-bottle/75">
        The link may be broken, or the page may have moved. Try the homepage,
        search for a story, or listen to the radio.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/" className="rounded-full bg-bottle px-5 py-2 text-sm font-bold text-bone">
          Go to homepage
        </Link>
        <Link to="/search" className="rounded-full border border-bottle px-5 py-2 text-sm font-bold">
          Search stories
        </Link>
        <Link to="/radio" className="rounded-full border border-bottle px-5 py-2 text-sm font-bold">
          Open the radio
        </Link>
      </div>
    </main>
  );
}