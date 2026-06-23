import { Pool } from 'pg';

export interface BackendQueryResult {
  columns: string[];
  values: (string | number | null)[][];
}

export interface BackendQueryResponse {
  ready: boolean;
  provider: 'postgres' | 'sqlite';
  results: BackendQueryResult[];
  error: string | null;
  rowsAffected: number;
  notices: string[];
}

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.NEON_DATABASE_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  '';

let pool: Pool | null = null;
let bootstrapPromise: Promise<void> | null = null;

const schemaSql = `
  CREATE TABLE IF NOT EXISTS meeting_rooms (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    capacity INTEGER NOT NULL,
    location TEXT
  );

  CREATE TABLE IF NOT EXISTS reservations (
    id SERIAL PRIMARY KEY,
    room_id INTEGER REFERENCES meeting_rooms(id),
    time_slot_start TEXT,
    time_slot_end TEXT,
    reserved_by TEXT NOT NULL,
    purpose TEXT
  );

  CREATE TABLE IF NOT EXISTS departments (
    id INTEGER PRIMARY KEY,
    name TEXT,
    location TEXT,
    budget NUMERIC
  );

  CREATE TABLE IF NOT EXISTS employees (
    eid SERIAL PRIMARY KEY,
    name TEXT,
    dob TEXT,
    dept INTEGER REFERENCES departments(id),
    salary NUMERIC,
    performance_rating TEXT
  );

  CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name TEXT,
    cgpa NUMERIC(4,2)
  );

  CREATE TABLE IF NOT EXISTS citizen (
    cid SERIAL PRIMARY KEY,
    name TEXT,
    income NUMERIC
  );

  CREATE TABLE IF NOT EXISTS accounts (
    acc_no SERIAL PRIMARY KEY,
    name TEXT,
    balance NUMERIC(10,2)
  );

  CREATE TABLE IF NOT EXISTS members (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE,
    joined_at TIMESTAMPTZ DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS iftest (id NUMERIC);

  CREATE TABLE IF NOT EXISTS networking_sample (
    ip_text TEXT,
    cidr_text TEXT,
    mac_text TEXT
  );

  INSERT INTO meeting_rooms (id, name, capacity, location) VALUES
    (1, 'Auditorium', 300, 'Floor 1'),
    (2, 'Board Room', 20, 'Floor 2'),
    (3, 'DLT Room Library', 50, 'Floor 2')
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO reservations (id, room_id, time_slot_start, time_slot_end, reserved_by, purpose) VALUES
    (1, 1, '2026-01-30 09:00:00', '2026-01-30 10:30:00', 'cse@iut.com', 'DBMS2 Project'),
    (2, 1, '2026-01-30 14:00:00', '2026-01-30 15:00:00', 'swe@iut.com', 'Arabic Training')
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO departments VALUES
    (4,'CSE','AB2',3.1),
    (2,'EEE','AB1',2.5),
    (3,'MPE','AB1',1.2)
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO employees (name, dob, dept, salary, performance_rating) VALUES
    ('ABDUL KARIM',    to_char(CURRENT_DATE - INTERVAL '30 years', 'YYYY-MM-DD'), 4, 65000, 'Excellent'),
    ('ABDUL RAZZAK',   to_char(CURRENT_DATE - INTERVAL '51 years', 'YYYY-MM-DD'), 4, 72000, 'Good'),
    ('AKHTAR HOSSAIN', to_char(CURRENT_DATE - INTERVAL '41 years', 'YYYY-MM-DD'), 2, 58000, 'Excellent'),
    ('ABDUL HALIM',    to_char(CURRENT_DATE - INTERVAL '23 years', 'YYYY-MM-DD'), 3, 49000, 'Average')
  ON CONFLICT DO NOTHING;

  INSERT INTO students (name, cgpa) VALUES
    ('Alice',3.2),('Bob',3.62),('Charlie',3.85),
    ('David',3.92),('Eve',3.42),('Frank',3.83)
  ON CONFLICT DO NOTHING;

  INSERT INTO citizen (name, income) VALUES
    ('a',30000),('b',10000),('c',43000),('d',70000),
    ('e',96000),('f',32000),('g',78000),('h',80000)
  ON CONFLICT DO NOTHING;

  INSERT INTO accounts (name, balance) VALUES
    ('Mr. Abdul Karim', 4000),
    ('Mr. Bob', 9000)
  ON CONFLICT DO NOTHING;

  INSERT INTO members (email) VALUES ('b@iut.com')
  ON CONFLICT DO NOTHING;

  INSERT INTO networking_sample VALUES
    ('10.20.30.101','10.20.30.101/24','00:0c:29:8f:ca:0a'),
    ('192.168.1.50','192.168.1.0/24','08:00:27:01:23:45'),
    ('8.8.8.8','8.8.8.0/24','44:33:44:33:44:33')
  ON CONFLICT DO NOTHING;
`;

function getPool(): Pool | null {
  if (!connectionString) return null;

  if (!pool) {
    pool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 1,
    });
  }

  return pool;
}

export function isPostgresConfigured(): boolean {
  return Boolean(connectionString);
}

export async function bootstrapPostgres(): Promise<void> {
  const currentPool = getPool();
  if (!currentPool) {
    throw new Error('DATABASE_URL is not configured');
  }

  if (!bootstrapPromise) {
    bootstrapPromise = currentPool.query(schemaSql).then(() => undefined);
  }

  await bootstrapPromise;
}

export async function runPostgresQuery(sql: string): Promise<BackendQueryResponse> {
  const currentPool = getPool();
  if (!currentPool) {
    return {
      ready: false,
      provider: 'sqlite',
      results: [],
      error: 'DATABASE_URL is not configured',
      rowsAffected: 0,
      notices: [],
    };
  }

  await bootstrapPostgres();

  const notices: string[] = [];
  const client = await currentPool.connect();

  try {
    client.on('notice', (notice) => {
      notices.push(notice.message ?? String(notice));
    });

    const result = await client.query(sql);
    const rows = result.rows as Record<string, unknown>[];
    const columns = result.fields.map((field) => field.name);
    const values = rows.map((row) => columns.map((column) => normalizeCell(row[column])));

    return {
      ready: true,
      provider: 'postgres',
      results: columns.length > 0 ? [{ columns, values }] : [],
      error: null,
      rowsAffected: typeof result.rowCount === 'number' ? result.rowCount : 0,
      notices,
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      ready: true,
      provider: 'postgres',
      results: [],
      error: message,
      rowsAffected: 0,
      notices,
    };
  } finally {
    client.release();
  }
}

export async function resetPostgresSchema(): Promise<BackendQueryResponse> {
  const currentPool = getPool();
  if (!currentPool) {
    return {
      ready: false,
      provider: 'sqlite',
      results: [],
      error: 'DATABASE_URL is not configured',
      rowsAffected: 0,
      notices: [],
    };
  }

  bootstrapPromise = null;

  await currentPool.query(`
    DROP SCHEMA public CASCADE;
    CREATE SCHEMA public;
  `);

  await bootstrapPostgres();

  return {
    ready: true,
    provider: 'postgres',
    results: [],
    error: null,
    rowsAffected: 0,
    notices: ['PostgreSQL schema reset'],
  };
}

function normalizeCell(value: unknown): string | number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string' || typeof value === 'number') {
    return value;
  }
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  return String(value);
}