// If a page breaks, shows a way to start again instead of a blank screen.
import { Component, type ReactNode } from "react";
import { Button } from "./button";

export class SafetyNet extends Component<{ children: ReactNode }, { hasBroken: boolean }> {
  state = { hasBroken: false };

  static getDerivedStateFromError() {
    return { hasBroken: true };
  }

  /** Clears what was saved in this tab, in case that is what broke the page. */
  startFresh() {
    try {
      sessionStorage.clear();
    } catch {
      // Nothing was saved, so there is nothing to clear.
    }
    location.assign("/");
  }

  render() {
    if (!this.state.hasBroken) return this.props.children;
    return (
      <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[32px] leading-tight font-semibold tracking-[-.04em]">This page stopped working</h1>
        <p className="mt-2 mb-6 text-lg text-muted-foreground">Start fresh and it should be fine.</p>
        <Button onClick={this.startFresh}>Start fresh</Button>
      </main>
    );
  }
}
