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

    -- Categories (for JOIN / aggregate practice)
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL
    );

    -- Products (for window functions, aggregates, multi-table JOINs)
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category_id INTEGER REFERENCES categories(id),
      price NUMERIC(10,2) NOT NULL,
      stock INTEGER DEFAULT 0
    );

    -- Orders (for multi-table JOIN practice)
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      order_date TEXT NOT NULL,
      status TEXT DEFAULT 'pending'
    );

    -- Order items (bridge table: orders <-> products)
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER REFERENCES orders(id),
      product_id INTEGER REFERENCES products(id),
      quantity INTEGER NOT NULL,
      unit_price NUMERIC(10,2) NOT NULL
    );

    INSERT OR IGNORE INTO categories (id, name) VALUES
      (1, 'Electronics'), (2, 'Clothing'), (3, 'Food'), (4, 'Books');

    INSERT OR IGNORE INTO products (id, name, category_id, price, stock) VALUES
      (1, 'Laptop',           1, 999.99, 10),
      (2, 'Smartphone',       1, 699.99, 25),
      (3, 'Headphones',       1, 149.99, 50),
      (4, 'T-Shirt',          2,  29.99, 100),
      (5, 'Jeans',            2,  59.99,  75),
      (6, 'Rice (5kg)',        3,   8.99, 200),
      (7, 'SQL Fundamentals', 4,  39.99,  30),
      (8, 'Database Design',  4,  44.99,  20);

    INSERT OR IGNORE INTO orders (id, customer_name, order_date, status) VALUES
      (1, 'Alice Smith',   '2026-01-05', 'delivered'),
      (2, 'Bob Johnson',   '2026-01-07', 'delivered'),
      (3, 'Charlie Brown', '2026-01-10', 'shipped'),
      (4, 'Alice Smith',   '2026-01-15', 'pending'),
      (5, 'David Lee',     '2026-01-18', 'pending');

    INSERT OR IGNORE INTO order_items (id, order_id, product_id, quantity, unit_price) VALUES
      (1,  1, 1, 1, 999.99),
      (2,  1, 7, 2,  39.99),
      (3,  2, 3, 1, 149.99),
      (4,  2, 4, 3,  29.99),
      (5,  3, 2, 1, 699.99),
      (6,  3, 6, 5,   8.99),
      (7,  4, 8, 1,  44.99),
      (8,  4, 5, 2,  59.99),
      (9,  5, 1, 1, 999.99),
      (10, 5, 7, 1,  39.99);
  `;

  database.exec(schema);
}
