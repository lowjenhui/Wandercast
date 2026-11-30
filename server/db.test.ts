import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { describe, expect, it } from 'vitest';
import { openDb, tx } from './db';

describe('tx', () => {
  it('rolls back when a write fails because another writer holds the lock', () => {
    const file = join(mkdtempSync(join(tmpdir(), 'wc-db-')), 'w.db');
    const db = openDb(file);
    db.exec('PRAGMA busy_timeout = 50');
    // Another writer (e.g. the Copernicus import) holds the write lock.
    const other = new DatabaseSync(file);
    other.exec('BEGIN IMMEDIATE');
    expect(() => tx(db, () => db.prepare("INSERT INTO seed_state (key, value) VALUES ('a', '1')").run())).toThrow(/locked/);
    other.exec('ROLLBACK');

    // Later writes are committed, so other connections (and a restarted server) see them.
    tx(db, () => db.prepare("INSERT INTO seed_state (key, value) VALUES ('b', '2')").run());
    db.prepare("INSERT INTO seed_state (key, value) VALUES ('c', '3')").run();
    expect(other.prepare('SELECT key FROM seed_state ORDER BY key').all().map((r) => r.key)).toEqual(['b', 'c']);
  });
});
