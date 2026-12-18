/** A single view or action. All events in one request share a receipt time. */
export interface Event {
    name: string;
    path: string;
    props?: Readonly<Record<string, string>>;
}
/** Override fetch for a worker, test, or other Fetch-compatible runtime. */
export interface Options {
    fetch?: (endpoint: URL, init: RequestInit) => Promise<Response>;
    timeoutMs?: number;
}
/** Calling a tracker directly sends one event. Only HTTP 202 means accepted. */
export interface Tracker {
    (name: string, path: string, props?: Event["props"]): Promise<number>;
    pageview(path: string, props?: Event["props"]): Promise<number>;
    batch(events: readonly Event[]): Promise<number>;
}
/** Configure an HTTPS first-party endpoint and a public Watchdog site ID.
 * Sends only when called. No credentials, referrer, redirects or automatic retries.
 */
export declare function tracker(endpoint: string, site: string, options?: Options): Tracker;
