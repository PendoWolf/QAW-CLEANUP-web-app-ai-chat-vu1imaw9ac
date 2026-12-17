// Sends Pendo Track Events through the Pendo agent loaded on the page.
// The agent attaches the current visitor and account to every event, so callers
// pass only event-specific properties.
export type TrackEventProperties = Record<string, string | number | boolean>;

interface PendoAgent {
  track: (eventName: string, properties?: TrackEventProperties) => void;
}

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(eventName: string, properties: TrackEventProperties = {}): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch {
    // Tracking must never break the app.
  }
}
