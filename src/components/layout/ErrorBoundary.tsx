import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("A page crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl uppercase">Something went wrong</h1>
        <p className="mt-3 text-bottle/75">
          We hit a problem showing this page. Reloading usually fixes it.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-bottle px-5 py-2 text-sm font-bold text-bone"
          >
            Reload page
          </button>
          <a href="/" className="rounded-full border border-bottle px-5 py-2 text-sm font-bold">
            Go to homepage
          </a>
        </div>
      </main>
    );
  }
}