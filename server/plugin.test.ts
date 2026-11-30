import type { IncomingMessage, ServerResponse } from 'node:http';
import { describe, expect, it } from 'vitest';
import { blockCrossSite } from './plugin';

function run(url: string, site?: string) {
  const req = { url, headers: site ? { 'sec-fetch-site': site } : {} } as unknown as IncomingMessage;
  let status = 0;
  const res = { writeHead: (s: number) => (status = s), end: () => undefined } as unknown as ServerResponse;
  let passed = false;
  blockCrossSite(req, res, () => (passed = true));
  return { status, passed };
}

describe('blockCrossSite', () => {
  it("refuses API requests from another website's page", () => {
    expect(run('/api/saved/1/book', 'cross-site')).toEqual({ status: 403, passed: false });
    expect(run('/api/live-fares/search?origin=SIN', 'cross-site')).toEqual({ status: 403, passed: false });
  });

  it('lets the app, scripts without the header, and non-API files through', () => {
    expect(run('/api/saved', 'same-origin').passed).toBe(true);
    expect(run('/api/library').passed).toBe(true); // scripts/import-era5-cds.py
    expect(run('/assets/index.js', 'cross-site').passed).toBe(true);
  });
});
