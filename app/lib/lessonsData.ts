export type BlockType =
  | 'text'
  | 'heading2'
  | 'heading3'
  | 'code'
  | 'note'
  | 'list'
  | 'table'
  | 'output';

export interface ContentBlock {
  type: BlockType;
  content?: string;
  items?: string[];
  language?: string;
  runnable?: boolean;
  title?: string;
  headers?: string[];
  rows?: string[][];
  variant?: 'info' | 'warning' | 'success';
}

export interface Lesson {
  id: string;
  title: string;
  chapterId: string;
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface LessonContent {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export const chapters: Chapter[] = [
  {
    id: 'intro',
    title: 'PL/pgSQL Basics',
    lessons: [
      { id: 'what-is-plpgsql', title: 'What is PL/pgSQL?', chapterId: 'intro' },
      { id: 'blocks', title: 'PL/pgSQL Blocks', chapterId: 'intro' },
      { id: 'hello-world', title: 'Hello World Examples', chapterId: 'intro' },
    ],
  },
  {
    id: 'datatypes',
    title: 'Data Types',
    lessons: [
      { id: 'numbers', title: 'Number Types', chapterId: 'datatypes' },
      { id: 'characters', title: 'Character Types', chapterId: 'datatypes' },
      { id: 'arrays', title: 'Arrays', chapterId: 'datatypes' },
      { id: 'datetime', title: 'Date / Time Types', chapterId: 'datatypes' },
      { id: 'network', title: 'Network Address Types', chapterId: 'datatypes' },
      { id: 'range', title: 'Range Types', chapterId: 'datatypes' },
      { id: 'composite', title: 'Composite Data Types', chapterId: 'datatypes' },
      { id: 'domain', title: 'Domain Types', chapterId: 'datatypes' },
    ],
  },
  {
    id: 'control',
    title: 'Control Structures',
    lessons: [
      { id: 'if-else', title: 'IF / ELSE Statement', chapterId: 'control' },
      { id: 'case', title: 'CASE Statement', chapterId: 'control' },
      { id: 'loop', title: 'LOOP Statement', chapterId: 'control' },
      { id: 'for', title: 'FOR Statement', chapterId: 'control' },
    ],
  },
  {
    id: 'functions',
    title: 'Functions & Procedures',
    lessons: [
      { id: 'functions-basics', title: 'Creating Functions', chapterId: 'functions' },
      { id: 'type-rowtype', title: '%TYPE, %ROWTYPE & RECORD', chapterId: 'functions' },
      { id: 'return-rows', title: 'Returning Multiple Rows', chapterId: 'functions' },
    ],
  },
  {
    id: 'exceptions',
    title: 'Exception Handling',
    lessons: [
      { id: 'builtin-exceptions', title: 'Built-in Exceptions', chapterId: 'exceptions' },
      { id: 'user-exceptions', title: 'User-defined Exceptions', chapterId: 'exceptions' },
    ],
  },
  {
    id: 'cursors',
    title: 'Cursors',
    lessons: [
      { id: 'implicit-cursor', title: 'Implicit Cursor', chapterId: 'cursors' },
      { id: 'explicit-cursor', title: 'Explicit Cursor', chapterId: 'cursors' },
      { id: 'scroll-cursor', title: 'Scrollable Cursor', chapterId: 'cursors' },
    ],
  },
  {
    id: 'practice',
    title: 'SQL Practice',
    lessons: [
      { id: 'practice-explore', title: 'Level 1 — Explore the Data', chapterId: 'practice' },
      { id: 'practice-filter', title: 'Level 2 — Filtering & Sorting', chapterId: 'practice' },
      { id: 'practice-aggregates', title: 'Level 3 — Aggregates & Grouping', chapterId: 'practice' },
      { id: 'practice-joins', title: 'Level 4 — Mastering JOINs', chapterId: 'practice' },
      { id: 'practice-subqueries', title: 'Level 5 — Subqueries & CTEs', chapterId: 'practice' },
      { id: 'practice-window', title: 'Level 6 — Window Functions', chapterId: 'practice' },
    ],
  },
];

export const lessonContents: Record<string, LessonContent> = {
  'what-is-plpgsql': {
    id: 'what-is-plpgsql',
    title: 'What is PL/pgSQL?',
    blocks: [
      {
        type: 'text',
        content:
          'PostgreSQL uses SQL (Structured Query Language) as its default query language. In addition to SQL, PostgreSQL supports many procedural languages like PL/pgSQL, PL/Java, PLV8, PL/Python, PL/Perl, etc.',
      },
      {
        type: 'text',
        content:
          'PL/pgSQL is a procedural extension for PostgreSQL. It allows developers to combine SQL with procedural logic such as loops, conditions, variables, and control structures. This language is used to create:',
      },
      {
        type: 'list',
        items: ['User-defined functions', 'Stored procedures', 'Triggers'],
      },
      { type: 'heading2', content: 'Benefits of PL/pgSQL' },
      {
        type: 'list',
        items: [
          'Integration with SQL: Execute SQL commands seamlessly within procedural blocks.',
          'Flexibility: Supports custom logic for complex operations.',
          'Re-usability: Functions and triggers can be reused across multiple systems/users.',
          'Easy Code Migration: PL/pgSQL is portable across different operating systems and platforms.',
          'Performance: Improves speed by using precompiled code through stored procedures. Extra round trips between client and server are eliminated.',
          'Server-side execution: PL/pgSQL code is executed on the server side, giving it direct access to the database.',
          'Centralizing the business logic: At the database layer for consistency.',
        ],
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'PL/pgSQL is already included in PostgreSQL — no separate installation needed. You can verify by running \\dx in psql to see the list of installed extensions.',
      },
    ],
  },

  blocks: {
    id: 'blocks',
    title: 'PL/pgSQL Blocks',
    blocks: [
      {
        type: 'text',
        content:
          'PL/pgSQL is a block-structured language. The basic unit in any PL/pgSQL code is a block. All PL/pgSQL code is composed of a single block or blocks that occur either sequentially or nested within another block.',
      },
      { type: 'heading2', content: 'Types of Blocks' },
      {
        type: 'list',
        items: ['Anonymous or unnamed blocks (DO)', 'Named blocks (functions)'],
      },
      { type: 'heading2', content: '4.2.1 Anonymous Blocks' },
      {
        type: 'text',
        content:
          'Anonymous blocks are generally constructed dynamically and executed only once. They are used for testing different sub-programs at development time.',
      },
      {
        type: 'code',
        title: 'General Structure of Anonymous Blocks',
        language: 'sql',
        content: `DO $$
[ <<label>> ]
[ DECLARE
  -- Variable declaration here
]
BEGIN
  -- Execute statements here
END [ label ];
$$;`,
      },
      {
        type: 'heading2',
        content: '4.2.2 Named Blocks',
      },
      {
        type: 'text',
        content:
          'Named blocks have a name associated with them, are stored in the database, can be executed repeatedly, and can take in parameters.',
      },
      {
        type: 'code',
        title: 'Named Block (Function) Example',
        language: 'sql',
        content: `CREATE OR REPLACE FUNCTION factorial(num INTEGER)
RETURNS INTEGER AS $$
DECLARE
  result INTEGER := 1;
BEGIN
  <<factorial_loop>>
  FOR i IN 1..num LOOP
    result := result * i;
  END LOOP factorial_loop;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Call the function:
SELECT factorial(7);`,
      },
    ],
  },

  'hello-world': {
    id: 'hello-world',
    title: 'Hello World Examples',
    blocks: [
      {
        type: 'text',
        content:
          'The simplest PL/pgSQL block raises a notice message. RAISE NOTICE is used to output messages without returning a value.',
      },
      {
        type: 'code',
        title: 'Hello World',
        language: 'sql',
        runnable: false,
        content: `DO $$
BEGIN
  RAISE NOTICE 'Hello World From Postgre Database';
END;
$$;`,
      },
      {
        type: 'output',
        content: 'NOTICE:  Hello World From Postgre Database',
      },
      {
        type: 'code',
        title: 'Variables and Arithmetic',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  X NUMERIC := 102.32;
  Y NUMERIC := 23.43;
BEGIN
  RAISE NOTICE 'Hello World: THE VALUE OF X IS % AND Y IS %', X, Y;
  RAISE NOTICE 'Hello World: Their sum is %', X + Y;
END;
$$;`,
      },
      {
        type: 'output',
        content: `NOTICE:  Hello World: THE VALUE OF X IS 102.32 AND Y IS 23.43
NOTICE:  Hello World: Their sum is 125.75`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'The % placeholder in RAISE NOTICE is replaced by the subsequent values (similar to printf in C). PL/pgSQL blocks are not runnable in the SQLite console below — use a real PostgreSQL instance for these.',
      },
    ],
  },

  numbers: {
    id: 'numbers',
    title: 'Number Types',
    blocks: [
      {
        type: 'text',
        content:
          'Numeric types consist of two-, four-, and eight-byte integers, four- and eight-byte floating-point numbers, and selectable-precision decimals.',
      },
      {
        type: 'table',
        headers: ['Name', 'Storage', 'Description', 'Range'],
        rows: [
          ['smallint', '2 bytes', 'small-range integer', '-32768 to +32767'],
          ['integer', '4 bytes', 'typical choice for integer', '-2147483648 to +2147483647'],
          ['bigint', '8 bytes', 'large-range integer', '-9223372036854775808 to +9223372036854775807'],
          ['decimal / numeric', 'variable', 'user-specified precision, exact', 'up to 131072 digits before decimal'],
          ['real', '4 bytes', 'variable-precision, inexact', '6 decimal digits precision'],
          ['smallserial', '2 bytes', 'small autoincrementing integer', '1 to 32767'],
          ['serial', '4 bytes', 'autoincrementing integer', '1 to 2147483647'],
        ],
      },
      {
        type: 'code',
        title: 'Try It: Numeric Queries (SQLite compatible)',
        language: 'sql',
        runnable: true,
        content: `SELECT 102.32 + 23.43 AS sum_result;
SELECT 10 / 3 AS integer_division;
SELECT 10.0 / 3 AS float_division;
SELECT ROUND(3.14159, 2) AS rounded;`,
      },
    ],
  },

  characters: {
    id: 'characters',
    title: 'Character Types',
    blocks: [
      {
        type: 'text',
        content:
          'varchar(n) or text can be used for character storage. The text type is not in the SQL standard, but several other database systems have it as well. text is PostgreSQL\'s native string data type.',
      },
      {
        type: 'code',
        title: 'Character Type Examples',
        language: 'sql',
        runnable: true,
        content: `-- String concatenation
SELECT 'Hello' || ' ' || 'World' AS greeting;

-- String functions
SELECT LENGTH('PostgreSQL') AS len;
SELECT UPPER('hello') AS uppercased;
SELECT LOWER('WORLD') AS lowercased;
SELECT SUBSTR('Database', 1, 4) AS sub;
SELECT TRIM('  hello  ') AS trimmed;`,
      },
      {
        type: 'note',
        variant: 'info',
        content: 'In PostgreSQL, || is used for string concatenation. SQLite also supports || for concatenation.',
      },
    ],
  },

  arrays: {
    id: 'arrays',
    title: 'Arrays',
    blocks: [
      {
        type: 'text',
        content:
          'Arrays are a complex data type in PL/pgSQL, but they can be incredibly useful for working with lists of data. To declare an array variable, you use the ARRAY data type.',
      },
      {
        type: 'code',
        title: 'Array Declaration in PL/pgSQL',
        language: 'sql',
        runnable: false,
        content: `-- Declare an array
DECLARE
  my_array INTEGER[];

-- Initialize with values using curly braces
DECLARE
  my_array INTEGER[] := '{1, 2, 3}';`,
      },
      {
        type: 'code',
        title: 'Accessing Array Elements',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  my_array INTEGER[] := '{1, 2, 3}';
  second_element INTEGER;
BEGIN
  second_element := my_array[2];
  RAISE NOTICE 'second element from my array is: %', second_element;
END;
$$;`,
      },
      {
        type: 'output',
        content: 'NOTICE:  second element from my array is: 2',
      },
      {
        type: 'code',
        title: 'Looping Over an Array',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  my_array INTEGER[] := '{1, 2, 3}';
  total INTEGER := 0;
BEGIN
  FOR i IN 1..array_length(my_array, 1) LOOP
    total := total + my_array[i];
  END LOOP;
  RAISE NOTICE 'total of the elements in my array is: %', total;
END;
$$;`,
      },
      {
        type: 'output',
        content: 'NOTICE:  total of the elements in my array is: 6',
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'array_length() requires Two Arguments because PostgreSQL supports multidimensional arrays. Dimension 1 is the number of rows (or elements in a standard list). Dimension 2 is the number of columns.',
      },
    ],
  },

  datetime: {
    id: 'datetime',
    title: 'Date / Time Types',
    blocks: [
      {
        type: 'text',
        content: 'You can use timestamp, date, or time with timezone options or without it.',
      },
      { type: 'heading2', content: 'PostgreSQL DATE Arithmetic' },
      {
        type: 'text',
        content:
          'PostgreSQL\'s date arithmetic functions allow you to perform calculations with date and time values, such as adding or subtracting intervals from dates.',
      },
      {
        type: 'code',
        title: '1. Adding Days / Months to a Date',
        language: 'sql',
        runnable: true,
        content: `-- SQLite date arithmetic (equivalent to PostgreSQL)
SELECT date('now', '+5 days') AS five_days_later;
SELECT date('now', '+2 months') AS two_months_later;
SELECT date('now', '+1 year', '+3 months', '+10 days') AS complex_date;`,
      },
      {
        type: 'code',
        title: 'PostgreSQL Syntax (for reference)',
        language: 'sql',
        runnable: false,
        content: `-- PostgreSQL syntax (does not run in SQLite console)
SELECT '2023-10-15'::date + interval '5 days';
SELECT CURRENT_DATE + interval '2 months';
SELECT TO_CHAR(CURRENT_TIMESTAMP + interval '1 year 8 months 14 days', 'Month DD YYYY');`,
      },
      {
        type: 'code',
        title: '2. Extracting Parts of a Date (SQLite)',
        language: 'sql',
        runnable: true,
        content: `-- For current time
SELECT strftime('%Y', 'now') AS current_year;
SELECT strftime('%m', 'now') AS current_month;
SELECT strftime('%d', 'now') AS current_day;

-- For a given date
SELECT strftime('%Y', '2026-04-20') AS year;   -- Result: 2026
SELECT strftime('%m', '2026-04-20') AS month;  -- Result: 04`,
      },
      {
        type: 'code',
        title: 'PostgreSQL EXTRACT Syntax (reference)',
        language: 'sql',
        runnable: false,
        content: `SELECT EXTRACT(YEAR FROM CURRENT_DATE);
SELECT EXTRACT(MONTH FROM TIMESTAMP '2026-04-20');  -- Result: 4`,
      },
      {
        type: 'heading2',
        content: '3. AGE() Function',
      },
      {
        type: 'text',
        content:
          'There are two primary ways to use the AGE() function:\n(a) AGE(timestamp): Subtracts the given timestamp from the current date.\n(b) AGE(timestamp1, timestamp2): Subtracts the second timestamp from the first.',
      },
      {
        type: 'code',
        title: 'AGE Function (PostgreSQL syntax)',
        language: 'sql',
        runnable: false,
        content: `-- easy syntax for given date to now
SELECT AGE('1977-11-01'::date);

-- Calculates age based on current date
SELECT AGE(timestamp '2000-01-01');
SELECT AGE('2024-01-01', '1990-05-15');
SELECT AGE('2026-01-01', '2023-10-21');

-- Use in a WHERE clause
SELECT name FROM users
WHERE AGE(birth_date) >= interval '18 years';`,
      },
      {
        type: 'code',
        title: 'Date in WHERE Clause (SQLite)',
        language: 'sql',
        runnable: true,
        content: `-- Records from the last 7 days (SQLite)
SELECT date('now', '-7 days') AS week_ago;

-- Date comparison
SELECT CASE
  WHEN date('now') > '2026-01-01' THEN 'After 2026'
  ELSE 'Before 2026'
END AS date_check;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Type Casting: In PostgreSQL, SELECT TIMESTAMP \'2026-01-01\' is similar to SELECT \'2026-01-01\'::TIMESTAMP. The :: operator is PostgreSQL\'s cast syntax.',
      },
    ],
  },

  network: {
    id: 'network',
    title: 'Network Address Types',
    blocks: [
      { type: 'heading2', content: 'Background on Network Address' },
      { type: 'heading3', content: '1. INET (The "Where")' },
      {
        type: 'text',
        content:
          'INET represents the Interface Address — the specific identity of your machine on the network. Format: A standard IP address (e.g., 192.168.1.15). It tells the network exactly where to send data packets destined for your computer.',
      },
      { type: 'heading3', content: '2. CIDR (The "How Big")' },
      {
        type: 'text',
        content:
          'CIDR is a notation used to describe a block of IP addresses and their associated routing prefix. Format: An IP followed by a slash and a number (e.g., /24). A /24 means the first 24 bits are the network ID, leaving 8 bits for host addresses (256 addresses). A /32 means a single, specific IP address.',
      },
      {
        type: 'list',
        items: [
          'cidr — for IPv4 and IPv6 networks',
          'inet — for IPv4 and IPv6 hosts and networks',
          'macaddr — for MAC addresses',
        ],
      },
      {
        type: 'code',
        title: 'PostgreSQL Network Types Example',
        language: 'sql',
        runnable: false,
        content: `-- PostgreSQL-specific types (not available in SQLite)
CREATE TABLE networking_sample (
  ip_cidr  cidr,
  ip_inet  inet,
  mac_macaddr macaddr
);

INSERT INTO networking_sample VALUES
  ('10.20.30.101',    '10.20.30.101/24',  '00-0c-29-8f-ca-0a'),
  ('192.168.1.0/24',  '192.168.1.0/24',   '08:00:27:01:23:45'),
  ('2001:db8:85a3::/64', '2001:db8:85a3::8a2e:370:7334', '00:15:5d:01:ca:b2');

-- Classify IPv4 or IPv6
SELECT ip_inet, family(ip_cidr) FROM networking_sample;

-- Subnet containment query (PostgreSQL-specific operator)
SELECT * FROM access_logs
WHERE client_ip << '172.16.0.0/12';`,
      },
      {
        type: 'code',
        title: 'SQLite simulation with TEXT type',
        language: 'sql',
        runnable: true,
        content: `CREATE TABLE IF NOT EXISTS networking_sample (
  ip_text TEXT,
  cidr_text TEXT,
  mac_text TEXT
);

INSERT OR IGNORE INTO networking_sample VALUES
  ('10.20.30.101', '10.20.30.101/24', '00:0c:29:8f:ca:0a'),
  ('192.168.1.50', '192.168.1.0/24',  '08:00:27:01:23:45'),
  ('8.8.8.8',      '8.8.8.0/24',      '44:33:44:33:44:33');

SELECT * FROM networking_sample;`,
      },
      {
        type: 'note',
        variant: 'warning',
        content:
          'Why use Network types instead of TEXT? (1) Built-in Validation — rejects garbage data like "192.168.1.300". (2) Specialized Operators — << means "Is Contained By". (3) Binary Storage & Logical Sorting — numerically correct sorting. SQLite does not natively support these types.',
      },
    ],
  },

  range: {
    id: 'range',
    title: 'Range Types',
    blocks: [
      {
        type: 'text',
        content:
          'Range types represent a span of values (e.g., dates, timestamps, or numbers) in a single database column. They are useful for scheduling, session tracking, and scientific measurements because they allow for efficient "overlap" and "containment/membership" queries.',
      },
      {
        type: 'heading2',
        content: 'Syntax',
      },
      {
        type: 'list',
        items: [
          '[a, b]: a <= x <= b  (inclusive of both ends)',
          '[a, b): a <= x < b  (Standard/canonical form)',
          '(a, b): a < x < b  (exclusive of both ends)',
        ],
      },
      {
        type: 'table',
        title: 'Built-in Range Types',
        headers: ['Type', 'Description', 'Example'],
        rows: [
          ['int4range', 'Range of integer', '[1, 100)'],
          ['int8range', 'Range of big integer', '[1, 1000000000)'],
          ['numrange', 'Range of numeric', '[1.5, 9.9]'],
          ['tsrange', 'Range of timestamp (microsecond level)', '[2026-05-04 10:00, 2026-05-04 11:00]'],
          ['daterange', 'Range of date (day level)', '[2026-05-04, 2026-05-10]'],
        ],
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Canonical Form: PostgreSQL maintains canonical form for range datatypes. The canonical form is lower bound inclusive, upper bound exclusive i.e. [ ). So SELECT \'[1, 10]\'::int4range returns [1,11) because [1,10] = {1,2,...,10} and [1,11) = {1,2,...,10} for integers.',
      },
      {
        type: 'heading2',
        content: 'Range Operators',
      },
      {
        type: 'list',
        items: [
          '= : Equality comparison',
          '< : Less than comparison',
          '&& : Overlap — do two ranges share any values?',
          '@> : Contains element or range',
          '<@ : Is contained by',
          '-|- : Adjacency (no overlap, no gap)',
          'lower() / upper() : Extract bounds',
        ],
      },
      {
        type: 'code',
        title: 'Range Operator Examples (PostgreSQL)',
        language: 'sql',
        runnable: false,
        content: `-- Equality
SELECT '[1, 10)'::int4range = '[1, 10)'::int4range;  -- true
SELECT '[1, 10)'::int4range = '(1, 10)'::int4range;  -- false

-- Overlap
SELECT '[1, 10)'::int4range && '[10, 15)'::int4range; -- false (no shared value at 10)
SELECT '[1, 10]'::int4range && '[10, 15]'::int4range; -- true

-- Contains element
SELECT '[1, 10)'::int4range @> 5;  -- true

-- Contains range
SELECT '[1, 20]'::int4range @> '[5, 12]'::int4range; -- true

-- Bound extraction
SELECT lower('[4, 50)'::int4range);  -- 4
SELECT upper('[1, 10]'::int4range);  -- 11 (canonical form)`,
      },
      {
        type: 'heading2',
        content: 'Meeting Room Booking Example',
      },
      {
        type: 'code',
        title: 'Schema: Meeting Rooms',
        language: 'sql',
        runnable: false,
        content: `-- PostgreSQL-specific schema with tsrange
CREATE TABLE meeting_rooms (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  capacity INTEGER NOT NULL,
  location VARCHAR(200)
);

CREATE TABLE reservations (
  id SERIAL PRIMARY KEY,
  room_id INTEGER REFERENCES meeting_rooms(id),
  time_slot tsrange NOT NULL,
  reserved_by VARCHAR(100) NOT NULL,
  purpose TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);`,
      },
      {
        type: 'code',
        title: 'SQLite Simulation of Meeting Rooms',
        language: 'sql',
        runnable: true,
        content: `-- SQLite-adapted version (time_slot stored as TEXT)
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

INSERT OR IGNORE INTO meeting_rooms (name, capacity, location)
VALUES ('Auditorium', 300, 'Floor 1'),
       ('Board Room', 20, 'Floor 2'),
       ('DLT Room Library', 50, 'Floor 2');

INSERT OR IGNORE INTO reservations (room_id, time_slot_start, time_slot_end, reserved_by, purpose)
VALUES (1, '2026-01-30 09:00:00', '2026-01-30 10:30:00', 'cse@iut.com', 'DBMS2 Project'),
       (1, '2026-01-30 14:00:00', '2026-01-30 15:00:00', 'swe@iut.com', 'Arabic Training');

SELECT * FROM meeting_rooms;`,
      },
      {
        type: 'code',
        title: 'Query: Find All Bookings',
        language: 'sql',
        runnable: true,
        content: `SELECT r.id, m.name AS room_name, r.time_slot_start, r.time_slot_end, r.reserved_by, r.purpose
FROM reservations r
JOIN meeting_rooms m ON r.room_id = m.id
ORDER BY r.time_slot_start;`,
      },
      {
        type: 'code',
        title: 'Query: Rooms Available at a Specific Time (SQLite simulation)',
        language: 'sql',
        runnable: true,
        content: `-- Find rooms with NO overlapping bookings for 11:00-12:00
SELECT m.*
FROM meeting_rooms m
WHERE NOT EXISTS (
  SELECT 1 FROM reservations r
  WHERE r.room_id = m.id
    AND r.time_slot_start < '2026-01-30 12:00:00'
    AND r.time_slot_end   > '2026-01-30 11:00:00'
);`,
      },
      {
        type: 'code',
        title: 'PostgreSQL: Exclusion Constraint (no double-booking)',
        language: 'sql',
        runnable: false,
        content: `-- Add exclusion constraint to prevent overlapping bookings for same room
ALTER TABLE reservations
ADD CONSTRAINT no_overlapping_reservations
  EXCLUDE USING GIST (
    room_id WITH =,
    time_slot WITH &&
  );

-- This will FAIL (room 1 already booked at that time):
INSERT INTO reservations (room_id, time_slot, reserved_by, purpose)
VALUES (1, '[2026-01-30 10:00:00, 2026-01-30 11:30:00)', 'cse@iut.com', 'DBMS2 Project');
-- ERROR: conflicting key value violates exclusion constraint`,
      },
    ],
  },

  composite: {
    id: 'composite',
    title: 'Composite Data Types',
    blocks: [
      {
        type: 'text',
        content:
          'A composite type represents the structure of a row or record; it is essentially just a list of field names and their data types. PostgreSQL allows composite types to be used in many of the same ways that simple types can be used.',
      },
      {
        type: 'list',
        items: [
          'A column of a table can be declared to be of a composite type.',
          'It can be used inside any PL/pgSQL block just like any other variable.',
          'ROW constructor is used for data insertion.',
          'Use VALUE to access the assigned value for imposing constraints on it.',
          'To access individual element use (compAttributeName).elementName for Table Records.',
          'Omit the brackets ( ) for PL/pgSQL block.',
        ],
      },
      {
        type: 'code',
        title: 'Example A: Composite Type as Table Attribute',
        language: 'sql',
        runnable: false,
        content: `-- Create composite type
CREATE TYPE person_name AS (
  first_name TEXT,
  middle_name TEXT,
  family_name TEXT
);

-- Use as a table column
CREATE TABLE customers (
  user_id SERIAL PRIMARY KEY,
  full_name person_name,
  email TEXT
);

-- Insert using ROW constructor (recommended)
INSERT INTO customers (full_name, email)
VALUES (ROW('Alice', 'Marie', 'Smith'), 'alice@example.com');

-- Select whole object
SELECT full_name FROM customers;

-- Select specific sub-fields
SELECT (full_name).first_name, (full_name).family_name FROM customers;`,
      },
      {
        type: 'code',
        title: 'Example B: Composite Type in PL/pgSQL Block',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  -- Declare variable using the composite type
  v_user_name person_name;
  v_full_text TEXT;
BEGIN
  -- Assign values using ROW constructor
  v_user_name := ROW('Leonardo', 'da', 'Vinci');

  -- Access fields using dot notation (no brackets needed in PL/pgSQL)
  v_full_text := v_user_name.first_name || ' ' || v_user_name.family_name;
  RAISE NOTICE 'Full Name: %', v_full_text;
  RAISE NOTICE 'Middle Name: %', v_user_name.middle_name;

  -- Update just one part
  v_user_name.first_name := 'Leo';
  RAISE NOTICE 'Updated First Name: %', v_user_name.first_name;
END $$;`,
      },
      {
        type: 'output',
        content: `NOTICE:  Full Name: Leonardo Vinci
NOTICE:  Middle Name: da
NOTICE:  Updated First Name: Leo`,
      },
    ],
  },

  domain: {
    id: 'domain',
    title: 'Domain Types',
    blocks: [
      {
        type: 'text',
        content:
          'Domain types are used when a particular set of constraints need to be enforced on a base type. They are essentially a user-defined type that is based on an existing type.',
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Why Used? In business applications it is very common to have similar type of constraint for a number of entities. For instance, program values must be either of {B.Sc., M.Sc.}. Instead of repeating the CHECK constraint in every table, you define it once as a DOMAIN.',
      },
      {
        type: 'code',
        title: 'Domain Type Example',
        language: 'sql',
        runnable: false,
        content: `-- Create domain with constraint
CREATE DOMAIN dept TEXT CONSTRAINT dept_check
  CHECK (VALUE IN ('CSE', 'EEE', 'MPE'));

-- Use it in tables — constraint is reused automatically
CREATE TABLE DEPTS (
  name dept,
  location TEXT,
  budget NUMERIC
);

INSERT INTO depts VALUES('CSE', 'AB2', 2.1);
INSERT INTO depts VALUES('CS', 'AB2', 2.1); -- NOT OK, violates constraint

CREATE TABLE dept_achievements (
  deptname dept,
  description TEXT,
  event_when DATE
);

INSERT INTO dept_achievements VALUES('MPE', 'The event A', now());
INSERT INTO dept_achievements VALUES('ME', 'The event A', now()); -- wrong data, rejected`,
      },
      {
        type: 'code',
        title: 'Multiple Conditions in Domain',
        language: 'sql',
        runnable: false,
        content: `CREATE DOMAIN valid_product_code AS TEXT
CHECK (
  (VALUE LIKE 'PROD-%' AND LENGTH(VALUE) = 10)  -- Condition Group A
  OR
  (VALUE = 'INTERNAL-USE')                        -- Condition Group B
);

CREATE TABLE inventory (
  item_id SERIAL PRIMARY KEY,
  item_name TEXT NOT NULL,
  product_code valid_product_code NOT NULL  -- Using our custom domain
);

-- This works (Matches 'PROD-%' AND length is 10)
INSERT INTO inventory (item_name, product_code) VALUES ('Laptop', 'PROD-12345');

-- This works (Matches 'INTERNAL-USE')
INSERT INTO inventory (item_name, product_code) VALUES ('Test Bench', 'INTERNAL-USE');

-- This FAILS (Starts with PROD- but length is not 10)
INSERT INTO inventory (item_name, product_code) VALUES ('Mouse', 'PROD-99');

-- This FAILS (Does not match either side of the OR)
INSERT INTO inventory (item_name, product_code) VALUES ('Keyboard', 'GUEST-CODE');`,
      },
    ],
  },

  'if-else': {
    id: 'if-else',
    title: 'IF / ELSE Statement',
    blocks: [
      {
        type: 'text',
        content: 'The IF statement is used to execute a block of code if a certain condition is true.',
      },
      {
        type: 'code',
        title: 'Basic IF Example',
        language: 'sql',
        runnable: false,
        content: `DO $$
BEGIN
  IF 1 = 1 THEN
    RAISE NOTICE 'OK';
  END IF;
END;
$$;`,
      },
      {
        type: 'output',
        content: 'NOTICE: OK',
      },
      {
        type: 'code',
        title: 'IF with EXISTS (requires IFTEST table)',
        language: 'sql',
        runnable: true,
        content: `CREATE TABLE IF NOT EXISTS iftest (id NUMERIC);

-- Check using count
DO $$
BEGIN
  -- Note: This is PostgreSQL syntax — use SQLite console for table queries only
END;
$$;

-- SQLite equivalent: check with SELECT
SELECT CASE
  WHEN (SELECT COUNT(*) FROM iftest) = 0 THEN 'NO RECORDS ARE THERE IN THIS TABLE'
  ELSE 'THERE ARE FEW RECORDS IN THIS TABLE'
END AS result;`,
      },
      {
        type: 'code',
        title: 'IF / ELSIF / ELSE (PostgreSQL)',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  XCOUNT INTEGER := 0;
BEGIN
  SELECT COUNT(*) INTO XCOUNT FROM iftest;

  IF XCOUNT = 0 THEN
    RAISE NOTICE 'THIS TABLE IS EMPTY';
  ELSIF XCOUNT BETWEEN 1 AND 3 THEN
    RAISE NOTICE 'THE TABLE HAS ONLY FEW RECORDS';
  ELSE
    RAISE NOTICE 'THE TABLE HAS MORE RECORDS';
  END IF;
END;
$$;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'PL/pgSQL conditional statements support EXISTS, IS NULL, and NOT operators. The condition can be any SQL expression.',
      },
      {
        type: 'code',
        title: 'SQLite: Insert into iftest and check',
        language: 'sql',
        runnable: true,
        content: `INSERT INTO iftest VALUES (1), (2), (3), (4), (5);
SELECT COUNT(*) AS record_count FROM iftest;
SELECT CASE
  WHEN COUNT(*) = 0 THEN 'EMPTY'
  WHEN COUNT(*) BETWEEN 1 AND 3 THEN 'FEW RECORDS'
  ELSE 'MANY RECORDS'
END AS status FROM iftest;`,
      },
    ],
  },

  case: {
    id: 'case',
    title: 'CASE Statement',
    blocks: [
      {
        type: 'text',
        content:
          'The CASE statement in PL/pgSQL allows users to specify different actions based on different conditions. There are two forms: Simple CASE and Searched CASE.',
      },
      {
        type: 'heading2',
        content: 'Simple CASE (CASE variable WHEN)',
      },
      {
        type: 'code',
        title: 'Simple CASE Example',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  XCOUNT INT := 0;
BEGIN
  SELECT COUNT(*) INTO XCOUNT FROM iftest;
  CASE XCOUNT
    WHEN 0 THEN
      RAISE NOTICE 'table is empty';
    WHEN 1 THEN
      RAISE NOTICE 'table has only one record';
    ELSE
      RAISE NOTICE 'table has a lot of records';
  END CASE;
END;
$$;`,
      },
      {
        type: 'heading2',
        content: 'Searched CASE (CASE WHEN expr...)',
      },
      {
        type: 'text',
        content:
          'Searched CASE allows any Boolean expression, including BETWEEN, >, <, or IS NULL.',
      },
      {
        type: 'code',
        title: 'Searched CASE Example',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  XCOUNT INT := 0;
BEGIN
  SELECT COUNT(*) INTO XCOUNT FROM iftest;
  CASE
    WHEN XCOUNT = 0 THEN
      RAISE NOTICE 'table is empty';
    WHEN XCOUNT BETWEEN 1 AND 3 THEN
      RAISE NOTICE 'table has only few records';
    ELSE
      RAISE NOTICE 'table has a lot of records';
  END CASE;
END;
$$;`,
      },
      {
        type: 'code',
        title: 'CASE in SQL SELECT (SQLite)',
        language: 'sql',
        runnable: true,
        content: `SELECT
  name,
  cgpa,
  CASE
    WHEN cgpa >= 3.9 THEN 'Summa Cum Laude'
    WHEN cgpa >= 3.7 THEN 'Magna Cum Laude'
    WHEN cgpa >= 3.5 THEN 'Cum Laude'
    ELSE 'General'
  END AS honor
FROM students
ORDER BY cgpa DESC;`,
      },
    ],
  },

  loop: {
    id: 'loop',
    title: 'LOOP Statement',
    blocks: [
      {
        type: 'text',
        content:
          'The basic LOOP statement executes until an EXIT WHEN condition is met. In PL/pgSQL, <<label>> is a label — an identifier enclosed in double angle brackets that allows you to name a specific block of code or a loop.',
      },
      {
        type: 'code',
        title: 'LOOP Example',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  v_count INT := 0;
  v_iteration_count INT := 1;
BEGIN
  <<LoopingMark>>
  LOOP
    v_count := v_count + 1;
    EXIT WHEN v_count = 15;
    v_iteration_count := v_iteration_count + 1;
    RAISE NOTICE 'The value of counter is %', v_iteration_count;
  END LOOP LoopingMark;
  RAISE NOTICE 'After exiting the loop the value is %', v_iteration_count;
END;
$$;`,
      },
      {
        type: 'text',
        content:
          'The loop increments v_count until it reaches 15 (EXIT WHEN v_count = 15). The label <<LoopingMark>> allows referencing the specific loop in the END LOOP statement.',
      },
    ],
  },

  for: {
    id: 'for',
    title: 'FOR Statement',
    blocks: [
      {
        type: 'text',
        content:
          'PL/pgSQL provides several variants of the FOR loop. By default, the FOR i IN a..b loop in PL/pgSQL is inclusive, meaning it always includes the upper bound (b).',
      },
      {
        type: 'code',
        title: 'Simple FOR Loop',
        language: 'sql',
        runnable: false,
        content: `-- This loops from 1 to 5 inclusive
DO $$
BEGIN
  FOR i IN 1..5 LOOP
    RAISE NOTICE 'Current value: %', i;
  END LOOP;
END $$;`,
      },
      {
        type: 'output',
        content: `NOTICE:  Current value: 1
NOTICE:  Current value: 2
NOTICE:  Current value: 3
NOTICE:  Current value: 4
NOTICE:  Current value: 5`,
      },
      {
        type: 'code',
        title: 'FOR Loop over Query Results',
        language: 'sql',
        runnable: false,
        content: `DO $$
DECLARE
  v_rec RECORD;
BEGIN
  FOR v_rec IN (SELECT * FROM iftest) LOOP
    RAISE NOTICE 'Record ... %', v_rec;
  END LOOP;
END;
$$;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'FOR opens an implicit cursor for the specified SQL query. This is how you iterate over query results in PL/pgSQL.',
      },
      {
        type: 'code',
        title: 'generate_series() for Mock Data',
        language: 'sql',
        runnable: false,
        content: `-- Insert 3 rows using generate_series
INSERT INTO test VALUES(generate_series(1, 3));

-- Which is equivalent to:
INSERT INTO test (column_name) VALUES (1), (2), (3);`,
      },
      {
        type: 'code',
        title: 'FOR loop with SQLite (try it)',
        language: 'sql',
        runnable: true,
        content: `-- SQLite doesn't have FOR loops in SQL, but you can use recursive CTEs
WITH RECURSIVE counter(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM counter WHERE n < 5
)
SELECT n AS current_value FROM counter;`,
      },
    ],
  },

  'functions-basics': {
    id: 'functions-basics',
    title: 'Creating Functions',
    blocks: [
      { type: 'heading2', content: '6.1 Benefits of Functions and Procedures' },
      {
        type: 'list',
        items: [
          'Performance: Reduced network round-trips, execution plan caching, less data transfer.',
          'Encapsulation & Modularity: Single Source of Truth — all clients use the same logic.',
          'Security & Access Control: Grant EXECUTE without exposing raw tables; SECURITY DEFINER for elevated privileges.',
          'Reduces SQL injection surface since parameterized logic is pre-compiled.',
          'Maintainability in large systems is easy.',
        ],
      },
      { type: 'heading2', content: '6.2 Creating Functions' },
      {
        type: 'code',
        title: 'Case 1: Simple Return Value',
        language: 'sql',
        runnable: false,
        content: `CREATE OR REPLACE FUNCTION do_multiply(a numeric, b numeric)
RETURNS numeric
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN a * b;
END;
$$;

SELECT do_multiply(6, 7);  -- Returns 42`,
      },
      {
        type: 'code',
        title: 'Case 2: Extracting DB Values into a Variable',
        language: 'sql',
        runnable: false,
        content: `-- Use: SELECT col INTO var FROM table
CREATE OR REPLACE FUNCTION get_dbvalue(p_roomid numeric)
RETURNS text
LANGUAGE plpgsql
AS $$
DECLARE
  v_name text;
BEGIN
  SELECT name INTO v_name
  FROM meeting_rooms
  WHERE id = p_roomid;
  RETURN v_name;
END;
$$;

-- Call it standalone:
SELECT get_dbvalue(3);

-- Pass table fields as parameters — shows all room names:
SELECT id, get_dbvalue(id) FROM meeting_rooms;`,
      },
      {
        type: 'code',
        title: 'OUT Parameters',
        language: 'sql',
        runnable: false,
        content: `-- OUT parameters are returned as part of the result
-- They remove the need for RETURNS sometype and RETURN statement

CREATE OR REPLACE FUNCTION myf1(a IN numeric, OUT b numeric)
LANGUAGE plpgsql
AS $$
BEGIN
  b := a * a;
END;
$$;

SELECT myf1(6);  -- Returns 36

-- Multiple OUT parameters:
CREATE OR REPLACE FUNCTION myf2(a IN numeric, OUT b numeric, OUT c numeric)
LANGUAGE plpgsql
AS $$
BEGIN
  b := a * a;
  c := a + a;
END;
$$;

SELECT myf2(9);        -- call all
SELECT b FROM myf2(8); -- call specific OUT param
SELECT b, c FROM myf2(34);`,
      },
      {
        type: 'code',
        title: 'Function with Multiple OUT Parameters',
        language: 'sql',
        runnable: false,
        content: `CREATE OR REPLACE FUNCTION get_my_values(
  IN  input_val INT,
  OUT main_result INT,
  OUT p INT,
  OUT q INT
) AS $$
BEGIN
  main_result := input_val * 2;
  p := input_val + 5;
  q := input_val + 10;
END;
$$ LANGUAGE plpgsql;

-- Calling from another block:
DO $$
DECLARE
  a INT;
  b INT;
  c INT;
BEGIN
  SELECT main_result, p, q
  INTO a, b, c
  FROM get_my_values(10);
  RAISE NOTICE 'a: %, b: %, c: %', a, b, c;
END $$;`,
      },
      {
        type: 'output',
        content: 'NOTICE:  a: 20, b: 15, c: 20',
      },
    ],
  },

  'type-rowtype': {
    id: 'type-rowtype',
    title: '%TYPE, %ROWTYPE & RECORD',
    blocks: [
      { type: 'heading2', content: '%TYPE — The Column Cloner/Anchor' },
      {
        type: 'text',
        content:
          '%TYPE provides the exact data type of a specific table column or an already declared variable. It is dynamic — if the base table column is changed, it gets the change effect automatically.',
      },
      {
        type: 'code',
        title: '%TYPE Example',
        language: 'sql',
        runnable: false,
        content: `CREATE OR REPLACE FUNCTION get_employee_salary(emp_id INT)
RETURNS NUMERIC AS $$
DECLARE
  -- Automatically inherits whatever type 'salary' is
  v_salary employees.salary%TYPE;
BEGIN
  SELECT salary INTO v_salary FROM employees WHERE id = emp_id;
  RETURN v_salary;
END;
$$ LANGUAGE plpgsql;`,
      },
      { type: 'heading2', content: '%ROWTYPE — Row Cloner/Anchor' },
      {
        type: 'text',
        content:
          '%ROWTYPE groups all the columns of a specific table into a single structured variable. You access individual fields using dot notation (e.g., variable_name.column_name). At the same time all the fields are dynamically synced with the referenced table.',
      },
      {
        type: 'code',
        title: '%ROWTYPE Example',
        language: 'sql',
        runnable: false,
        content: `CREATE OR REPLACE FUNCTION process_employee_bonus(emp_id INT)
RETURNS VOID AS $$
DECLARE
  -- Variable holds an entire row structured exactly like the employees table
  v_emp_row employees%ROWTYPE;
BEGIN
  SELECT * INTO v_emp_row FROM employees WHERE id = emp_id;

  -- Accessing individual columns easily
  IF v_emp_row.performance_rating = 'Excellent' THEN
    UPDATE employees SET salary = salary + 5000 WHERE id = v_emp_row.id;
  END IF;

  RETURN;
END;
$$ LANGUAGE plpgsql;`,
      },
      { type: 'heading2', content: 'RECORD — Generic Placeholder' },
      {
        type: 'text',
        content:
          'A RECORD variable is a generic placeholder. It does not have a predefined structure when you declare it. Instead, it adapts its structure to whatever row or query result you assign to it at runtime. High flexibility — it can handle custom query outputs that don\'t match any single existing table.',
      },
      {
        type: 'code',
        title: 'RECORD Example (joins multiple tables)',
        language: 'sql',
        runnable: false,
        content: `CREATE TABLE DEPTS (ID INTEGER PRIMARY KEY, NAME TEXT, LOCATION TEXT, BUDGET NUMERIC);
CREATE TABLE EMPS (EID SERIAL PRIMARY KEY, NAME TEXT, DOB DATE, DEPT INTEGER REFERENCES DEPTS(ID));

INSERT INTO DEPTS(ID,NAME,LOCATION,BUDGET) VALUES(4,'CSE','AB2',3.1),(2,'EEE','AB1',2.5),(3,'MPE','AB1',1.2);
INSERT INTO EMPS(NAME,DOB,DEPT)
VALUES ('ABDUL KARIM', CURRENT_DATE - INTERVAL '30 years', 4),
       ('ABDUL RAZZAK', CURRENT_DATE - INTERVAL '51 years', 4),
       ('AKHTAR HOSSAIN', CURRENT_DATE - INTERVAL '41 years', 2),
       ('ABDUL HALIM', CURRENT_DATE - INTERVAL '23 years', 3);

CREATE OR REPLACE FUNCTION record_demo(p_eid INT)
RETURNS VOID AS $$
DECLARE
  emp_rec RECORD;
BEGIN
  SELECT e.eid EID, e.name ENAME, e.dob EDOB,
         d.name DEPT, d.location DLOCATION
  INTO emp_rec
  FROM EMPS AS e INNER JOIN DEPTS AS d ON e.DEPT = d.ID
  WHERE e.eid = p_eid;

  RAISE WARNING 'Given ID is: %', p_eid;
  RAISE WARNING 'Given ID with Name: %', emp_rec.ename;
  RAISE WARNING 'his dob is: %', emp_rec.edob;
  RAISE WARNING 'His Dept Location is: %', emp_rec.dlocation;
END;
$$ LANGUAGE plpgsql;`,
      },
      {
        type: 'code',
        title: 'SQLite: Employees + Departments Query',
        language: 'sql',
        runnable: true,
        content: `CREATE TABLE IF NOT EXISTS departments (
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

INSERT OR IGNORE INTO departments VALUES
  (4,'CSE','AB2',3.1),(2,'EEE','AB1',2.5),(3,'MPE','AB1',1.2);

INSERT OR IGNORE INTO employees (name, dob, dept, salary, performance_rating) VALUES
  ('ABDUL KARIM',   date('now','-30 years'), 4, 65000, 'Excellent'),
  ('ABDUL RAZZAK',  date('now','-51 years'), 4, 72000, 'Good'),
  ('AKHTAR HOSSAIN',date('now','-41 years'), 2, 58000, 'Excellent'),
  ('ABDUL HALIM',   date('now','-23 years'), 3, 49000, 'Average');

SELECT e.eid, e.name, e.dob, d.name AS dept, d.location, e.salary, e.performance_rating
FROM employees e JOIN departments d ON e.dept = d.id;`,
      },
    ],
  },

  'return-rows': {
    id: 'return-rows',
    title: 'Returning Multiple Rows',
    blocks: [
      {
        type: 'text',
        content:
          'PL/pgSQL functions can easily return multiple rows. There are two standard ways to achieve this:',
      },
      {
        type: 'list',
        items: [
          'Option (a): RETURN QUERY — The most efficient and common way. Executes a SQL query and immediately appends all of its results to the function\'s output.',
          'Option (b): RETURN NEXT — Used when you need to loop through data and programmatically build the result set row-by-row.',
        ],
      },
      {
        type: 'code',
        title: 'Implementation by Option (a): RETURNS TABLE + RETURN QUERY',
        language: 'sql',
        runnable: false,
        content: `-- Define exact columns the function will output
CREATE OR REPLACE FUNCTION get_employees_by_dept(p_department VARCHAR)
RETURNS TABLE (id INT, name VARCHAR, current_salary NUMERIC) AS $$
BEGIN
  -- Evaluate business logic here if needed...

  -- Execute the query and return all matching rows at once
  RETURN QUERY
  SELECT emp_id, emp_name, salary
  FROM employees
  WHERE department = p_department;
  -- You can also have multiple RETURN QUERY statements in one function!
END;
$$ LANGUAGE plpgsql;

-- Call it like a table (because it returns multiple rows):
SELECT * FROM get_employees_by_dept('CSE');`,
      },
      {
        type: 'code',
        title: 'SQLite: Simulate with a Parameterized Query',
        language: 'sql',
        runnable: true,
        content: `-- SQLite doesn't support custom table-returning functions,
-- but you can use a parameterized SELECT directly:
SELECT e.eid AS id, e.name, e.salary AS current_salary
FROM employees e
JOIN departments d ON e.dept = d.id
WHERE d.name = 'CSE';`,
      },
    ],
  },

  'builtin-exceptions': {
    id: 'builtin-exceptions',
    title: 'Built-in Exceptions',
    blocks: [
      {
        type: 'text',
        content:
          'When writing database functions, things will go wrong. A user might try to register with an email that already exists, a calculation might accidentally divide by zero, or a foreign key constraint might fail.',
      },
      {
        type: 'text',
        content:
          'Without exception handling, any error will completely abort your transaction, roll back all previous changes, and throw an ugly error message at your application. Exception handling allows you to intercept these errors, log them, fix them on the fly, or return a clean, user-friendly message.',
      },
      {
        type: 'table',
        title: 'Common Built-in Exception Names',
        headers: ['Condition Name', 'Error Code', 'When it Triggers'],
        rows: [
          ['unique_violation', '23505', 'A UNIQUE or PRIMARY KEY constraint is breached'],
          ['foreign_key_violation', '23503', 'When FK violates'],
          ['not_null_violation', '23502', 'Attempts to insert a NULL into a restricted column'],
          ['division_by_zero', '22012', 'When some value is divided by 0'],
          ['no_data_found', 'P0002', 'A SELECT INTO query returns zero rows'],
          ['too_many_rows', 'P0003', 'A SELECT INTO query returns multiple rows but the variable only holds one'],
        ],
      },
      {
        type: 'code',
        title: 'Scenario: Register Member with Exception Handling',
        language: 'sql',
        runnable: false,
        content: `-- Table with UNIQUE email
CREATE TABLE members (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Function that gracefully handles duplicate email
CREATE OR REPLACE FUNCTION register_member(p_email VARCHAR)
RETURNS INT AS $$
DECLARE
  v_new_id INT;
BEGIN
  INSERT INTO members (email)
  VALUES (p_email)
  RETURNING id INTO v_new_id;

  RETURN v_new_id;

EXCEPTION
  -- Intercept duplicate key errors on the unique email column
  WHEN unique_violation THEN
    RAISE WARNING 'Attempted to register duplicate email: %', p_email;
    RAISE WARNING 'Please try with another email other than: %', p_email;
    RETURN -1;
END;
$$ LANGUAGE plpgsql;

-- Test it:
SELECT register_member('a@iut.com');  -- succeeds, returns new id
SELECT register_member('a@iut.com');  -- returns -1, shows warnings`,
      },
      {
        type: 'code',
        title: 'Enhanced Error Info with GET STACKED DIAGNOSTICS',
        language: 'sql',
        runnable: false,
        content: `CREATE OR REPLACE FUNCTION register_memberv2(p_email VARCHAR)
RETURNS INT AS $$
DECLARE
  v_new_id INT;
  v_err_context TEXT;
BEGIN
  INSERT INTO members (email)
  VALUES (p_email)
  RETURNING id INTO v_new_id;

  RETURN v_new_id;

EXCEPTION
  WHEN OTHERS THEN
    -- Added the keyword "STACKED" right here
    GET STACKED DIAGNOSTICS v_err_context = PG_EXCEPTION_CONTEXT;

    -- Logging the error details
    RAISE WARNING 'Error Code: %, Message: %', SQLSTATE, SQLERRM;
    RAISE WARNING 'Context: %', v_err_context;
    RETURN -1;
END;
$$ LANGUAGE plpgsql;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Error Message vs. Code: WHEN unique_violation THEN is the same as WHEN SQLSTATE \'23505\' THEN. SQLSTATE is the error code; SQLERRM is the human-readable error message.',
      },
      {
        type: 'code',
        title: 'SQLite: Unique constraint test',
        language: 'sql',
        runnable: true,
        content: `CREATE TABLE IF NOT EXISTS members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  joined_at TEXT DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO members (email) VALUES ('b@iut.com');
SELECT * FROM members;

-- Try inserting duplicate (SQLite will ignore with OR IGNORE)
INSERT OR IGNORE INTO members (email) VALUES ('b@iut.com');
SELECT COUNT(*) AS count FROM members;`,
      },
    ],
  },

  'user-exceptions': {
    id: 'user-exceptions',
    title: 'User-defined Exceptions',
    blocks: [
      {
        type: 'text',
        content:
          'Apart from built-in exceptions, in business applications it is possible to flag/signal an error due to violation of user-defined business logic. It is mainly handled by RAISE EXCEPTION clause.',
      },
      {
        type: 'code',
        title: 'Scenario: Banking — Insufficient Funds',
        language: 'sql',
        runnable: false,
        content: `CREATE TABLE accounts (
  acc_no SERIAL PRIMARY KEY,
  name TEXT,
  balance NUMERIC(10,2)
);

INSERT INTO accounts (name, balance) VALUES ('Mr. Abdul Karim', 4000), ('Mr. Bob', 9000);

CREATE OR REPLACE FUNCTION process_withdrawal(p_account_id INT, p_amount NUMERIC)
RETURNS VOID AS $$
DECLARE
  v_current_balance NUMERIC;
BEGIN
  -- 1. Fetch the current balance
  SELECT balance INTO v_current_balance
  FROM accounts
  WHERE acc_no = p_account_id;

  -- 2. Check business logic and RAISE custom exception if it fails
  IF v_current_balance < p_amount THEN
    RAISE EXCEPTION 'Transaction failed: You DO NOT have sufficient funds. Your Balance is %', v_current_balance
      USING ERRCODE = 'U0101';  -- 'U' signifies User-defined code
  END IF;

  -- 3. Proceed with update if no exception was raised
  UPDATE accounts
  SET balance = balance - p_amount
  WHERE acc_no = p_account_id;

  RAISE NOTICE 'Withdrawal Successfully Done!';

EXCEPTION
  -- 4. Catch our specific user-defined exception using its SQLSTATE
  WHEN SQLSTATE 'U0101' THEN
    RAISE WARNING 'Handled User Defined Error: % %', SQLSTATE, SQLERRM;

  -- 5. Always good practice to catch unexpected errors
  WHEN OTHERS THEN
    RAISE WARNING 'An unexpected error occurred: % (SQLSTATE: %)', SQLERRM, SQLSTATE;
END;
$$ LANGUAGE plpgsql;

-- Test:
SELECT process_withdrawal(1, 100);   -- success
SELECT process_withdrawal(1, 8100);  -- error: insufficient funds`,
      },
      {
        type: 'output',
        content: `-- Success:
NOTICE:  Withdrawal Successfully Done!

-- Error:
WARNING:  Handled User Defined Error: U0101 Transaction failed: You DO NOT have sufficient funds. Your Balance is 3700.00`,
      },
      {
        type: 'code',
        title: 'SQLite: Banking simulation',
        language: 'sql',
        runnable: true,
        content: `CREATE TABLE IF NOT EXISTS accounts (
  acc_no INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  balance NUMERIC(10,2)
);

INSERT OR IGNORE INTO accounts (name, balance) VALUES ('Mr. Abdul Karim', 4000), ('Mr. Bob', 9000);

SELECT * FROM accounts;`,
      },
      {
        type: 'code',
        title: 'SQLite: Simulate withdrawal check',
        language: 'sql',
        runnable: true,
        content: `-- Simulate withdrawal logic for account 1 (Mr. Abdul Karim)
SELECT
  name,
  balance,
  CASE
    WHEN balance < 8100 THEN 'INSUFFICIENT FUNDS — Balance is only ' || balance
    ELSE 'Withdrawal of 8100 approved'
  END AS withdrawal_status
FROM accounts
WHERE acc_no = 1;`,
      },
    ],
  },

  'implicit-cursor': {
    id: 'implicit-cursor',
    title: 'Implicit Cursor',
    blocks: [
      {
        type: 'text',
        content:
          'A cursor in PostgreSQL is a database object that allows you to retrieve and process a result set one row at a time, rather than loading the entire dataset into memory at once. Think of it as a pointer or an iterator that moves through a table\'s rows sequentially.',
      },
      {
        type: 'text',
        content:
          'An implicit cursor is automatically created and managed by PostgreSQL whenever you execute a query that returns multiple rows inside a PL/pgSQL block, such as a FOR loop. No need to open, fetch, or close it manually.',
      },
      {
        type: 'list',
        items: [
          'Automatic Lifecycle: PostgreSQL manages the allocation and deallocation of memory.',
          'Ease of Use: They require much less steps to use.',
          'Scope: The cursor only exists for the duration of the loop.',
        ],
      },
      {
        type: 'code',
        title: 'Implicit Cursor Example: Print Employees',
        language: 'sql',
        runnable: false,
        content: `CREATE OR REPLACE FUNCTION print_employees(p_id INTEGER)
RETURNS void AS $$
DECLARE
  -- Variable to hold each row implicitly fetched
  v_emp RECORD;
BEGIN
  -- The FOR loop implicitly creates, opens, fetches, and closes the cursor
  FOR v_emp IN
    SELECT eid, name, dob
    FROM emps
    WHERE eid <= p_id
  LOOP
    RAISE NOTICE 'Emp ID: % Emp Name: %, Emp DOB: %', v_emp.eid, v_emp.name, v_emp.dob;
  END LOOP;
END $$ LANGUAGE plpgsql;

-- Now call it:
SELECT print_employees(3);`,
      },
      {
        type: 'text',
        content:
          'GET DIAGNOSTICS ... ROW_COUNT obtains the number of rows processed by the most recent SQL statement.',
      },
      {
        type: 'code',
        title: 'GET DIAGNOSTICS ROW_COUNT',
        language: 'sql',
        runnable: false,
        content: `UPDATE employees
SET salary = salary * 1.15
WHERE dept = 10;

GET DIAGNOSTICS v_count = ROW_COUNT;
RAISE NOTICE 'Rows updated: %', v_count;`,
      },
      {
        type: 'code',
        title: 'SQLite: Loop through employees',
        language: 'sql',
        runnable: true,
        content: `SELECT eid, name, dob FROM employees WHERE eid <= 3;`,
      },
    ],
  },

  'explicit-cursor': {
    id: 'explicit-cursor',
    title: 'Explicit Cursor',
    blocks: [
      {
        type: 'text',
        content:
          'An explicit cursor must be manually declared, opened, fetched, and closed by the programmer. It gives you total control over how rows are processed and allows you to pass parameters dynamically.',
      },
      {
        type: 'list',
        items: [
          'DECLARE: Define the cursor name and its associated query.',
          'OPEN: Execute the query and allocate memory for the result set.',
          'FETCH: Retrieve the current row into variables and advance the pointer.',
          'CLOSE: Release the allocated memory resources.',
        ],
      },
      {
        type: 'code',
        title: 'Example: Students CGPA-based Shortlisting',
        language: 'sql',
        runnable: false,
        content: `-- Data setup
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name TEXT,
  cgpa NUMERIC(4,2)
);

INSERT INTO students (name, cgpa) VALUES
  ('a',3.2),('b',3.62),('c',3.85),('d',3.92),('e',3.42),('f',3.83);

-- Function with explicit cursor
CREATE OR REPLACE FUNCTION find_top_students(p_min_cgpa NUMERIC)
RETURNS void AS $$
DECLARE
  -- 1. DECLARE the explicit cursor (passing through the function parameter)
  cur_top_stu CURSOR(min_cgpa NUMERIC) FOR
    SELECT name, cgpa FROM students
    WHERE cgpa >= min_cgpa
    ORDER BY cgpa DESC;

  -- Variables to store fetched data
  v_name  students.name%TYPE;
  v_cgpa  students.cgpa%TYPE;
BEGIN
  -- 2. OPEN the cursor and pass the input argument value
  OPEN cur_top_stu(p_min_cgpa);

  LOOP
    -- 3. FETCH the current row data into our variables
    FETCH cur_top_stu INTO v_name, v_cgpa;

    -- Exit the loop if no more rows are found
    EXIT WHEN NOT FOUND;

    RAISE NOTICE 'Top Student: % got cgpa of %', v_name, v_cgpa;
  END LOOP;

  -- 4. CLOSE the cursor to free memory
  CLOSE cur_top_stu;
END $$ LANGUAGE plpgsql;

-- Call it:
SELECT find_top_students(3.6);`,
      },
      {
        type: 'code',
        title: 'SQLite: Students data and query',
        language: 'sql',
        runnable: true,
        content: `CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  cgpa NUMERIC(4,2)
);

INSERT OR IGNORE INTO students (name, cgpa) VALUES
  ('Alice',3.2),('Bob',3.62),('Charlie',3.85),
  ('David',3.92),('Eve',3.42),('Frank',3.83);

SELECT * FROM students WHERE cgpa >= 3.6 ORDER BY cgpa DESC;`,
      },
    ],
  },

  'practice-explore': {
    id: 'practice-explore',
    title: 'Level 1 — Explore the Data',
    blocks: [
      {
        type: 'text',
        content:
          'Before writing complex queries, get familiar with what data lives in each table. The database has 14 tables covering employees, rooms, students, orders, and more. Use the DB Schema button in the top bar to see the full structure at a glance.',
      },
      { type: 'heading2', content: 'What tables exist?' },
      {
        type: 'code',
        title: 'List all tables (SQLite)',
        language: 'sql',
        runnable: true,
        content: `SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name;`,
      },
      { type: 'heading2', content: 'Row counts across key tables' },
      {
        type: 'code',
        title: 'Count rows in every table',
        language: 'sql',
        runnable: true,
        content: `SELECT 'employees'   AS tbl, COUNT(*) AS rows FROM employees
UNION ALL SELECT 'departments',         COUNT(*) FROM departments
UNION ALL SELECT 'students',            COUNT(*) FROM students
UNION ALL SELECT 'citizen',             COUNT(*) FROM citizen
UNION ALL SELECT 'meeting_rooms',       COUNT(*) FROM meeting_rooms
UNION ALL SELECT 'reservations',        COUNT(*) FROM reservations
UNION ALL SELECT 'categories',          COUNT(*) FROM categories
UNION ALL SELECT 'products',            COUNT(*) FROM products
UNION ALL SELECT 'orders',              COUNT(*) FROM orders
UNION ALL SELECT 'order_items',         COUNT(*) FROM order_items;`,
      },
      { type: 'heading2', content: 'Peek at the data' },
      {
        type: 'code',
        title: 'Employees',
        language: 'sql',
        runnable: true,
        content: `SELECT * FROM employees;`,
      },
      {
        type: 'code',
        title: 'Products with categories',
        language: 'sql',
        runnable: true,
        content: `SELECT p.id, p.name, c.name AS category, p.price, p.stock
FROM products p JOIN categories c ON p.category_id = c.id
ORDER BY c.name, p.price;`,
      },
      {
        type: 'code',
        title: 'Orders overview',
        language: 'sql',
        runnable: true,
        content: `SELECT o.id, o.customer_name, o.order_date, o.status,
       COUNT(oi.id)                        AS items,
       SUM(oi.quantity * oi.unit_price)    AS total
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, o.customer_name, o.order_date, o.status
ORDER BY o.order_date;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Click "DB Schema" in the top bar to open the schema viewer — it shows every table, column type, and foreign-key relationship. Use "Preview in Console" to auto-run a SELECT on any table.',
      },
    ],
  },

  'practice-filter': {
    id: 'practice-filter',
    title: 'Level 2 — Filtering & Sorting',
    blocks: [
      {
        type: 'text',
        content:
          'WHERE, ORDER BY, LIMIT, LIKE, BETWEEN, IS NULL — master these building blocks before moving to aggregates.',
      },
      { type: 'heading2', content: 'Basic WHERE' },
      {
        type: 'code',
        title: 'Employees earning above 60,000',
        language: 'sql',
        runnable: true,
        content: `SELECT name, salary, performance_rating
FROM employees
WHERE salary > 60000
ORDER BY salary DESC;`,
      },
      {
        type: 'code',
        title: 'BETWEEN — salary range',
        language: 'sql',
        runnable: true,
        content: `SELECT name, salary FROM employees
WHERE salary BETWEEN 50000 AND 70000;`,
      },
      {
        type: 'code',
        title: 'LIKE — names starting with ABDUL',
        language: 'sql',
        runnable: true,
        content: `SELECT name, dept, salary FROM employees
WHERE name LIKE 'ABDUL%';`,
      },
      { type: 'heading2', content: 'Sorting & Limiting' },
      {
        type: 'code',
        title: 'Top 3 citizens by income',
        language: 'sql',
        runnable: true,
        content: `SELECT name, income FROM citizen
ORDER BY income DESC
LIMIT 3;`,
      },
      {
        type: 'code',
        title: 'Page 2 of students (OFFSET)',
        language: 'sql',
        runnable: true,
        content: `SELECT name, cgpa FROM students
ORDER BY cgpa DESC
LIMIT 3 OFFSET 3;`,
      },
      { type: 'heading2', content: 'NULL Handling & IN' },
      {
        type: 'code',
        title: 'Products priced above average',
        language: 'sql',
        runnable: true,
        content: `SELECT name, price FROM products
WHERE price > (SELECT AVG(price) FROM products)
ORDER BY price DESC;`,
      },
      {
        type: 'code',
        title: 'Orders with specific statuses (IN)',
        language: 'sql',
        runnable: true,
        content: `SELECT customer_name, order_date, status FROM orders
WHERE status IN ('shipped', 'pending')
ORDER BY order_date;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Challenge: Find all employees who are NOT in department 4. Try WHERE dept != 4 and WHERE dept NOT IN (4).',
      },
    ],
  },

  'practice-aggregates': {
    id: 'practice-aggregates',
    title: 'Level 3 — Aggregates & Grouping',
    blocks: [
      {
        type: 'text',
        content:
          'Aggregate functions (COUNT, SUM, AVG, MAX, MIN) collapse many rows into one. GROUP BY splits those rows into groups first. HAVING then filters the groups.',
      },
      { type: 'heading2', content: 'Basic Aggregates' },
      {
        type: 'code',
        title: 'Summary stats for employees',
        language: 'sql',
        runnable: true,
        content: `SELECT
  COUNT(*)                    AS total_employees,
  ROUND(AVG(salary), 0)       AS avg_salary,
  MAX(salary)                 AS highest,
  MIN(salary)                 AS lowest,
  SUM(salary)                 AS payroll
FROM employees;`,
      },
      { type: 'heading2', content: 'GROUP BY' },
      {
        type: 'code',
        title: 'Headcount and avg salary per department',
        language: 'sql',
        runnable: true,
        content: `SELECT d.name AS department,
       COUNT(e.eid)            AS headcount,
       ROUND(AVG(e.salary), 0) AS avg_salary
FROM departments d
LEFT JOIN employees e ON d.id = e.dept
GROUP BY d.name
ORDER BY avg_salary DESC;`,
      },
      {
        type: 'code',
        title: 'Product count and avg price per category',
        language: 'sql',
        runnable: true,
        content: `SELECT c.name                    AS category,
       COUNT(p.id)              AS products,
       ROUND(AVG(p.price), 2)   AS avg_price,
       MIN(p.price)             AS cheapest,
       MAX(p.price)             AS priciest
FROM categories c
LEFT JOIN products p ON c.id = p.category_id
GROUP BY c.name
ORDER BY avg_price DESC;`,
      },
      { type: 'heading2', content: 'HAVING — Filtering Groups' },
      {
        type: 'code',
        title: 'Only departments where avg salary exceeds 55,000',
        language: 'sql',
        runnable: true,
        content: `SELECT dept, ROUND(AVG(salary), 0) AS avg_salary
FROM employees
GROUP BY dept
HAVING AVG(salary) > 55000;`,
      },
      {
        type: 'code',
        title: 'Customers who have placed more than one order',
        language: 'sql',
        runnable: true,
        content: `SELECT customer_name, COUNT(*) AS order_count
FROM orders
GROUP BY customer_name
HAVING COUNT(*) > 1;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Key rule: WHERE filters individual rows BEFORE grouping. HAVING filters groups AFTER grouping. You cannot use aggregate functions in a WHERE clause.',
      },
    ],
  },

  'practice-joins': {
    id: 'practice-joins',
    title: 'Level 4 — Mastering JOINs',
    blocks: [
      {
        type: 'text',
        content:
          'JOINs combine rows from two or more tables based on a related column. The database has several FK relationships — perfect for multi-table join practice.',
      },
      { type: 'heading2', content: 'INNER JOIN' },
      {
        type: 'code',
        title: 'Employees with full department details',
        language: 'sql',
        runnable: true,
        content: `SELECT e.name       AS employee,
       d.name       AS department,
       d.location,
       e.salary,
       e.performance_rating
FROM employees e
INNER JOIN departments d ON e.dept = d.id
ORDER BY e.salary DESC;`,
      },
      { type: 'heading2', content: 'LEFT JOIN — keep all rows from left table' },
      {
        type: 'code',
        title: 'All departments, even ones with no employees',
        language: 'sql',
        runnable: true,
        content: `SELECT d.name AS department, COUNT(e.eid) AS employees
FROM departments d
LEFT JOIN employees e ON d.id = e.dept
GROUP BY d.name;`,
      },
      { type: 'heading2', content: 'Multi-table JOIN (3 tables)' },
      {
        type: 'code',
        title: 'Order line items — orders + items + products',
        language: 'sql',
        runnable: true,
        content: `SELECT o.customer_name,
       p.name                          AS product,
       oi.quantity,
       oi.unit_price,
       ROUND(oi.quantity * oi.unit_price, 2) AS line_total
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
JOIN products  p   ON oi.product_id = p.id
ORDER BY o.customer_name, p.name;`,
      },
      { type: 'heading2', content: '4-Table JOIN' },
      {
        type: 'code',
        title: 'Orders enriched with product category',
        language: 'sql',
        runnable: true,
        content: `SELECT o.customer_name,
       c.name  AS category,
       p.name  AS product,
       oi.quantity,
       ROUND(oi.quantity * oi.unit_price, 2) AS subtotal
FROM orders o
JOIN order_items oi ON o.id  = oi.order_id
JOIN products  p   ON p.id  = oi.product_id
JOIN categories c  ON c.id  = p.category_id
ORDER BY o.customer_name, c.name;`,
      },
      { type: 'heading2', content: 'Room bookings JOIN' },
      {
        type: 'code',
        title: 'All reservations with room names',
        language: 'sql',
        runnable: true,
        content: `SELECT m.name   AS room,
       m.capacity,
       r.reserved_by,
       r.purpose,
       r.time_slot_start,
       r.time_slot_end
FROM meeting_rooms m
JOIN reservations r ON m.id = r.room_id
ORDER BY r.time_slot_start;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Challenge: Find all meeting rooms that have NO reservations at all — try a LEFT JOIN where the right side IS NULL.',
      },
    ],
  },

  'practice-subqueries': {
    id: 'practice-subqueries',
    title: 'Level 5 — Subqueries & CTEs',
    blocks: [
      {
        type: 'text',
        content:
          'Subqueries embed one SELECT inside another. CTEs (WITH clause) name a subquery so it can be referenced multiple times, making complex logic readable.',
      },
      { type: 'heading2', content: 'IN — Subquery as a Filter List' },
      {
        type: 'code',
        title: 'Employees in high-budget departments',
        language: 'sql',
        runnable: true,
        content: `SELECT name, salary FROM employees
WHERE dept IN (
  SELECT id FROM departments WHERE budget > 2.0
);`,
      },
      { type: 'heading2', content: 'EXISTS — Semi-join' },
      {
        type: 'code',
        title: 'Meeting rooms that have at least one reservation',
        language: 'sql',
        runnable: true,
        content: `SELECT name, capacity FROM meeting_rooms m
WHERE EXISTS (
  SELECT 1 FROM reservations r WHERE r.room_id = m.id
);`,
      },
      { type: 'heading2', content: 'Correlated Subquery' },
      {
        type: 'text',
        content:
          'A correlated subquery references the outer query — it runs once per outer row. Use it when you need per-row comparisons.',
      },
      {
        type: 'code',
        title: 'Employees earning above their dept average',
        language: 'sql',
        runnable: true,
        content: `SELECT e1.name,
       e1.salary,
       ROUND((SELECT AVG(salary) FROM employees e2 WHERE e2.dept = e1.dept), 0) AS dept_avg
FROM employees e1
WHERE e1.salary > (
  SELECT AVG(salary) FROM employees e2 WHERE e2.dept = e1.dept
);`,
      },
      { type: 'heading2', content: 'CTE — WITH Clause' },
      {
        type: 'code',
        title: 'Total spend per customer',
        language: 'sql',
        runnable: true,
        content: `WITH order_totals AS (
  SELECT o.customer_name,
         SUM(oi.quantity * oi.unit_price) AS total
  FROM orders o
  JOIN order_items oi ON o.id = oi.order_id
  GROUP BY o.customer_name
)
SELECT customer_name, ROUND(total, 2) AS total_spent
FROM order_totals
ORDER BY total_spent DESC;`,
      },
      {
        type: 'code',
        title: 'Top-selling product per category (multi-CTE)',
        language: 'sql',
        runnable: true,
        content: `WITH product_sales AS (
  SELECT p.name        AS product,
         c.name        AS category,
         SUM(oi.quantity) AS units_sold
  FROM order_items oi
  JOIN products   p ON oi.product_id = p.id
  JOIN categories c ON p.category_id = c.id
  GROUP BY p.name, c.name
),
ranked AS (
  SELECT *,
         RANK() OVER (PARTITION BY category ORDER BY units_sold DESC) AS rnk
  FROM product_sales
)
SELECT category, product, units_sold
FROM ranked
WHERE rnk = 1
ORDER BY category;`,
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'CTEs improve readability for multi-step logic. Each CTE builds on the previous ones, like named temp tables. Recursive CTEs (WITH RECURSIVE) can even generate sequences or walk tree structures.',
      },
    ],
  },

  'scroll-cursor': {
    id: 'scroll-cursor',
    title: 'Scrollable Cursor',
    blocks: [
      {
        type: 'text',
        content:
          'A scrollable cursor can move backward and forward through the result set, unlike a regular cursor which can only move forward. Key Navigation Commands:',
      },
      {
        type: 'list',
        items: [
          'FETCH LAST: Instantly jumps to the end of the query.',
          'FETCH PRIOR (or FETCH BACKWARD): Moves the pointer up one row.',
          'FETCH FIRST: Instantly rewinds the pointer to the very beginning.',
          'FETCH ABSOLUTE n: Jumps to a specific row number (e.g., FETCH ABSOLUTE 5 jumps to the 5th row).',
          'MOVE: Moves the pointer but does not return data. Much faster if you just want to skip rows without loading their values into memory.',
        ],
      },
      {
        type: 'code',
        title: 'Example: Citizen Data Navigation with Scroll Cursor',
        language: 'sql',
        runnable: false,
        content: `-- Table and data
CREATE TABLE citizen (
  cid SERIAL PRIMARY KEY,
  name TEXT,
  income NUMERIC
);

INSERT INTO citizen (name, income) VALUES
  ('a',30000),('b',10000),('c',43000),('d',70000),
  ('e',96000),('f',32000),('g',78000),('h',80000);

-- Function with SCROLL cursor
CREATE OR REPLACE FUNCTION navigate_citizen_data()
RETURNS void AS $$
DECLARE
  -- 1. Explicitly add the "SCROLL" keyword to the declaration
  cur_citi SCROLL CURSOR FOR
    SELECT name, income FROM citizen ORDER BY income DESC;

  v_name   citizen.name%TYPE;
  v_income citizen.income%TYPE;
BEGIN
  -- 2. Open the cursor (pointer starts before the first row)
  OPEN cur_citi;

  -- 3. Jump to the very last row in the query result
  FETCH LAST FROM cur_citi INTO v_name, v_income;
  RAISE NOTICE 'Last in the List: Name is %, Income is: %', v_name, v_income;

  -- 4. Move backward exactly one row from our current position
  FETCH PRIOR FROM cur_citi INTO v_name, v_income;
  RAISE NOTICE 'One but Last of the List: Name is %, Income is: %', v_name, v_income;

  -- 5. Jump all the way back to the very first row
  FETCH FIRST FROM cur_citi INTO v_name, v_income;
  RAISE NOTICE 'Top of the List: Name is %, Income is: %', v_name, v_income;

  -- 6. Skip forward 3 rows WITHOUT fetching the data into variables
  MOVE FORWARD 3 IN cur_citi;

  -- 7. Fetch the current row after our jump
  FETCH NEXT FROM cur_citi INTO v_name, v_income;
  RAISE NOTICE 'After skipping 3 rows: Name is %, Income is: %', v_name, v_income;

  -- 8. Always close your explicit cursors!
  CLOSE cur_citi;
END $$ LANGUAGE plpgsql;

SELECT navigate_citizen_data();`,
      },
      {
        type: 'code',
        title: 'SQLite: Citizen data sorted by income',
        language: 'sql',
        runnable: true,
        content: `CREATE TABLE IF NOT EXISTS citizen (
  cid INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  income NUMERIC
);

INSERT OR IGNORE INTO citizen (name, income) VALUES
  ('a',30000),('b',10000),('c',43000),('d',70000),
  ('e',96000),('f',32000),('g',78000),('h',80000);

-- Simulating SCROLL navigation with LIMIT/OFFSET
SELECT name, income FROM citizen ORDER BY income DESC;`,
      },
      {
        type: 'code',
        title: 'FETCH LAST simulation (SQLite)',
        language: 'sql',
        runnable: true,
        content: `-- FETCH LAST: Get the last row when ordered by income DESC
SELECT name, income FROM citizen ORDER BY income DESC LIMIT 1 OFFSET (SELECT COUNT(*)-1 FROM citizen);

-- FETCH FIRST:
SELECT name, income FROM citizen ORDER BY income DESC LIMIT 1;

-- FETCH ABSOLUTE 4 (jump to 4th row):
SELECT name, income FROM citizen ORDER BY income DESC LIMIT 1 OFFSET 3;`,
      },
    ],
  },

  'practice-window': {
    id: 'practice-window',
    title: 'Level 6 — Window Functions',
    blocks: [
      {
        type: 'text',
        content:
          'Window functions perform calculations across a set of rows related to the current row — without collapsing them into one like GROUP BY does. The OVER() clause defines the "window" of rows to look at.',
      },
      {
        type: 'note',
        variant: 'info',
        content:
          'Syntax: function() OVER ([PARTITION BY col] [ORDER BY col] [ROWS/RANGE ...]). PARTITION BY splits the window into groups (like GROUP BY but keeps all rows). ORDER BY within OVER() controls the frame order.',
      },
      { type: 'heading2', content: 'ROW_NUMBER, RANK, DENSE_RANK' },
      {
        type: 'code',
        title: 'Rank students by CGPA',
        language: 'sql',
        runnable: true,
        content: `SELECT name,
       cgpa,
       ROW_NUMBER()  OVER (ORDER BY cgpa DESC) AS row_num,
       RANK()        OVER (ORDER BY cgpa DESC) AS rank,
       DENSE_RANK()  OVER (ORDER BY cgpa DESC) AS dense_rank
FROM students
ORDER BY cgpa DESC;`,
      },
      {
        type: 'text',
        content:
          'RANK skips numbers after a tie (1,2,2,4). DENSE_RANK never skips (1,2,2,3). ROW_NUMBER always assigns a unique sequential number.',
      },
      { type: 'heading2', content: 'PARTITION BY — Rank within Groups' },
      {
        type: 'code',
        title: 'Rank employees within each department by salary',
        language: 'sql',
        runnable: true,
        content: `SELECT e.name,
       d.name                                                       AS department,
       e.salary,
       RANK() OVER (PARTITION BY e.dept ORDER BY e.salary DESC)     AS dept_rank
FROM employees e
JOIN departments d ON e.dept = d.id
ORDER BY d.name, dept_rank;`,
      },
      { type: 'heading2', content: 'Running Totals & Moving Averages' },
      {
        type: 'code',
        title: 'Running total of citizen income (sorted ascending)',
        language: 'sql',
        runnable: true,
        content: `SELECT name,
       income,
       SUM(income)  OVER (ORDER BY income)                                    AS running_total,
       ROUND(AVG(income) OVER (ORDER BY income ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING), 0)
                                                                               AS moving_avg_3
FROM citizen
ORDER BY income;`,
      },
      { type: 'heading2', content: 'LEAD & LAG — Look Forward / Backward' },
      {
        type: 'code',
        title: 'Compare each student to the student above/below them',
        language: 'sql',
        runnable: true,
        content: `SELECT name,
       cgpa,
       LAG(cgpa)  OVER (ORDER BY cgpa)                   AS prev_cgpa,
       LEAD(cgpa) OVER (ORDER BY cgpa)                   AS next_cgpa,
       ROUND(cgpa - LAG(cgpa) OVER (ORDER BY cgpa), 2)   AS gain_from_prev
FROM students
ORDER BY cgpa;`,
      },
      { type: 'heading2', content: 'NTILE — Percentiles / Quartiles' },
      {
        type: 'code',
        title: 'Divide citizens into income quartiles',
        language: 'sql',
        runnable: true,
        content: `SELECT name,
       income,
       NTILE(4) OVER (ORDER BY income) AS quartile
FROM citizen
ORDER BY income;`,
      },
      { type: 'heading2', content: 'Practical: Revenue share per product' },
      {
        type: 'code',
        title: 'Each product\'s revenue as % of grand total',
        language: 'sql',
        runnable: true,
        content: `SELECT p.name                                                  AS product,
       c.name                                                  AS category,
       SUM(oi.quantity * oi.unit_price)                        AS revenue,
       ROUND(
         SUM(oi.quantity * oi.unit_price) * 100.0
         / SUM(SUM(oi.quantity * oi.unit_price)) OVER ()
       , 1)                                                    AS pct_of_total
FROM order_items oi
JOIN products   p ON oi.product_id = p.id
JOIN categories c ON p.category_id = c.id
GROUP BY p.name, c.name
ORDER BY revenue DESC;`,
      },
      {
        type: 'note',
        variant: 'success',
        content:
          'You have reached Level 6! Combine what you learned: try a query that uses a CTE, a JOIN, GROUP BY, and a window function all at once.',
      },
    ],
  },
};
