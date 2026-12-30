"use client";

import Link from "next/link";
import { unstable_rethrow, usePathname } from "next/navigation";
import { Component, type ReactNode } from "react";

type Props = { pathname: string; children: ReactNode };
type State = { failed: boolean; pathname: string };

class Boundary extends Component<Props, State> {
  state: State = { failed: false, pathname: this.props.pathname };
  static getDerivedStateFromError(error: unknown) {
    unstable_rethrow(error); // Redirects and not-found pages belong to Next.
    return { failed: true };
  }
  static getDerivedStateFromProps(props: Props, state: State) {
    return props.pathname === state.pathname ? null : { failed: false, pathname: props.pathname };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section className="portfolio-empty portfolio-not-found"><h1>This page hit a snag.</h1><p>Try loading it again, or head back to the portfolio.</p><button type="button" onClick={() => this.setState({ failed: false })}>Try again</button><Link href="/">Back home</Link></section>;
  }
}

// Replaces app/error.tsx. Next loads that file as its own script, and when it arrived after the
// others, React 19.2 lost its place while hydrating and redrew the page (error 418). This one ships
// with the layout, so there is nothing extra to wait for.
export default function PageErrorBoundary({ children }: { children: ReactNode }) {
  return <Boundary pathname={usePathname()}>{children}</Boundary>;
}
