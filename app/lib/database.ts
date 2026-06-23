import type { Database as SqlJsDatabase, SqlJsStatic } from 'sql.js';

let SQL: SqlJsStatic | null = null;
let db: SqlJsDatabase | null = null;

export async function getDb(): Promise<SqlJsDatabase> {
  if (db) return db;

  if (!SQL) {
    const initSqlJs = (await import('sql.js')).default;
    SQL = await initSqlJs({
      locateFile: (file: string) => {
        if (file.endsWith('.wasm')) return `/${file}`;
        return file;
      },
    });
  }

  db = new SQL.Database();
  await initSchema(db);
  return db;
}

export function resetDb(): void {
  if (db) {
    db.close();
    db = null;
  }
}

export interface QueryResult {
  columns: string[];
  values: (string | number | null)[][];
}

export function executeQuery(
  database: SqlJsDatabase,
  sql: string
): { results: QueryResult[]; error: string | null; rowsAffected: number } {
  try {
    const results: QueryResult[] = [];
    const stmts = database.exec(sql);
    for (const stmt of stmts) {
      results.push({ columns: stmt.columns, values: stmt.values as (string | number | null)[][] });
    }
    return { results, error: null, rowsAffected: database.getRowsModified() };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return { results: [], error: msg, rowsAffected: 0 };
  }
}

async function initSchema(database: SqlJsDatabase) {
  const schema = `
    -- Meeting rooms
    CREATE TABLE IF NOT EXISTS meeting_rooms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      capacity INTEGER NOT NULL,
      location TEXT
    );

    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      room_id INTEGER,
      time_slot_start TEXT,
      time_slot_end TEXT,
      reserved_by TEXT NOT NULL,
      purpose TEXT,
      FOREIGN KEY(room_id) REFERENCES meeting_rooms(id)
    );

    -- Departments & Employees
    CREATE TABLE IF NOT EXISTS departments (
      id INTEGER PRIMARY KEY,
      name TEXT,
      location TEXT,
      budget NUMERIC
    );

    CREATE TABLE IF NOT EXISTS employees (
      eid INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      dob TEXT,
      dept INTEGER,
      salary NUMERIC,
      performance_rating TEXT,
      FOREIGN KEY(dept) REFERENCES departments(id)
    );

    -- Students (for cursors)
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      cgpa NUMERIC(4,2)
    );

    -- Citizen (for scrollable cursors)
    CREATE TABLE IF NOT EXISTS citizen (
      cid INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      income NUMERIC
    );

    -- Accounts (for exception handling)
    CREATE TABLE IF NOT EXISTS accounts (
      acc_no INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      balance NUMERIC(10,2)
    );

    -- Members (for unique constraints)
    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      joined_at TEXT DEFAULT (datetime('now'))
    );

    -- IFTest (for control structures)
    CREATE TABLE IF NOT EXISTS iftest (id NUMERIC);

    -- Networking sample
    CREATE TABLE IF NOT EXISTS networking_sample (
      ip_text TEXT,
      cidr_text TEXT,
      mac_text TEXT
    );

    -- Sample data
    INSERT OR IGNORE INTO meeting_rooms (id, name, capacity, location) VALUES
      (1, 'Auditorium', 300, 'Floor 1'),
      (2, 'Board Room', 20, 'Floor 2'),
      (3, 'DLT Room Library', 50, 'Floor 2');

    INSERT OR IGNORE INTO reservations (id, room_id, time_slot_start, time_slot_end, reserved_by, purpose) VALUES
      (1, 1, '2026-01-30 09:00:00', '2026-01-30 10:30:00', 'cse@iut.com', 'DBMS2 Project'),
      (2, 1, '2026-01-30 14:00:00', '2026-01-30 15:00:00', 'swe@iut.com', 'Arabic Training');

    INSERT OR IGNORE INTO departments VALUES
      (4,'CSE','AB2',3.1),(2,'EEE','AB1',2.5),(3,'MPE','AB1',1.2);

    INSERT OR IGNORE INTO employees (name, dob, dept, salary, performance_rating) VALUES
      ('ABDUL KARIM',    date('now','-30 years'), 4, 65000, 'Excellent'),
      ('ABDUL RAZZAK',   date('now','-51 years'), 4, 72000, 'Good'),
      ('AKHTAR HOSSAIN', date('now','-41 years'), 2, 58000, 'Excellent'),
      ('ABDUL HALIM',    date('now','-23 years'), 3, 49000, 'Average');

    INSERT OR IGNORE INTO students (name, cgpa) VALUES
      ('Alice',3.2),('Bob',3.62),('Charlie',3.85),
      ('David',3.92),('Eve',3.42),('Frank',3.83);

    INSERT OR IGNORE INTO citizen (name, income) VALUES
      ('a',30000),('b',10000),('c',43000),('d',70000),
      ('e',96000),('f',32000),('g',78000),('h',80000);

    INSERT OR IGNORE INTO accounts (name, balance) VALUES
      ('Mr. Abdul Karim', 4000),
      ('Mr. Bob', 9000);

    INSERT OR IGNORE INTO members (email) VALUES ('b@iut.com');

    INSERT OR IGNORE INTO networking_sample VALUES
      ('10.20.30.101','10.20.30.101/24','00:0c:29:8f:ca:0a'),
      ('192.168.1.50','192.168.1.0/24','08:00:27:01:23:45'),
      ('8.8.8.8','8.8.8.0/24','44:33:44:33:44:33');
  `;

  database.exec(schema);
}
