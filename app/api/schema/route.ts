import { NextResponse } from 'next/server';
import { isPostgresConfigured, runPostgresQuery } from '@/app/lib/postgres';

export const runtime = 'nodejs';

export interface SchemaColumn {
  name: string;
  type: string;
  nullable: boolean;
  pk: boolean;
  fk?: { table: string; column: string };
}

export interface SchemaTable {
  name: string;
  columns: SchemaColumn[];
}

export interface SchemaResponse {
  provider: 'postgres' | 'sqlite';
  tables: SchemaTable[];
}

const STATIC_SCHEMA: SchemaTable[] = [
  {
    name: 'meeting_rooms',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'name', type: 'TEXT', nullable: false, pk: false },
      { name: 'capacity', type: 'INTEGER', nullable: false, pk: false },
      { name: 'location', type: 'TEXT', nullable: true, pk: false },
    ],
  },
  {
    name: 'reservations',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'room_id', type: 'INTEGER', nullable: true, pk: false, fk: { table: 'meeting_rooms', column: 'id' } },
      { name: 'time_slot_start', type: 'TEXT', nullable: true, pk: false },
      { name: 'time_slot_end', type: 'TEXT', nullable: true, pk: false },
      { name: 'reserved_by', type: 'TEXT', nullable: false, pk: false },
      { name: 'purpose', type: 'TEXT', nullable: true, pk: false },
    ],
  },
  {
    name: 'departments',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'name', type: 'TEXT', nullable: true, pk: false },
      { name: 'location', type: 'TEXT', nullable: true, pk: false },
      { name: 'budget', type: 'NUMERIC', nullable: true, pk: false },
    ],
  },
  {
    name: 'employees',
    columns: [
      { name: 'eid', type: 'INTEGER', nullable: false, pk: true },
      { name: 'name', type: 'TEXT', nullable: true, pk: false },
      { name: 'dob', type: 'TEXT', nullable: true, pk: false },
      { name: 'dept', type: 'INTEGER', nullable: true, pk: false, fk: { table: 'departments', column: 'id' } },
      { name: 'salary', type: 'NUMERIC', nullable: true, pk: false },
      { name: 'performance_rating', type: 'TEXT', nullable: true, pk: false },
    ],
  },
  {
    name: 'students',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'name', type: 'TEXT', nullable: true, pk: false },
      { name: 'cgpa', type: 'NUMERIC(4,2)', nullable: true, pk: false },
    ],
  },
  {
    name: 'citizen',
    columns: [
      { name: 'cid', type: 'INTEGER', nullable: false, pk: true },
      { name: 'name', type: 'TEXT', nullable: true, pk: false },
      { name: 'income', type: 'NUMERIC', nullable: true, pk: false },
    ],
  },
  {
    name: 'accounts',
    columns: [
      { name: 'acc_no', type: 'INTEGER', nullable: false, pk: true },
      { name: 'name', type: 'TEXT', nullable: true, pk: false },
      { name: 'balance', type: 'NUMERIC(10,2)', nullable: true, pk: false },
    ],
  },
  {
    name: 'members',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'email', type: 'TEXT UNIQUE', nullable: true, pk: false },
      { name: 'joined_at', type: 'TEXT', nullable: true, pk: false },
    ],
  },
  {
    name: 'iftest',
    columns: [{ name: 'id', type: 'NUMERIC', nullable: true, pk: false }],
  },
  {
    name: 'networking_sample',
    columns: [
      { name: 'ip_text', type: 'TEXT', nullable: true, pk: false },
      { name: 'cidr_text', type: 'TEXT', nullable: true, pk: false },
      { name: 'mac_text', type: 'TEXT', nullable: true, pk: false },
    ],
  },
  {
    name: 'categories',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'name', type: 'TEXT', nullable: false, pk: false },
    ],
  },
  {
    name: 'products',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'name', type: 'TEXT', nullable: false, pk: false },
      { name: 'category_id', type: 'INTEGER', nullable: true, pk: false, fk: { table: 'categories', column: 'id' } },
      { name: 'price', type: 'NUMERIC(10,2)', nullable: false, pk: false },
      { name: 'stock', type: 'INTEGER', nullable: true, pk: false },
    ],
  },
  {
    name: 'orders',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'customer_name', type: 'TEXT', nullable: false, pk: false },
      { name: 'order_date', type: 'TEXT', nullable: false, pk: false },
      { name: 'status', type: 'TEXT', nullable: true, pk: false },
    ],
  },
  {
    name: 'order_items',
    columns: [
      { name: 'id', type: 'INTEGER', nullable: false, pk: true },
      { name: 'order_id', type: 'INTEGER', nullable: true, pk: false, fk: { table: 'orders', column: 'id' } },
      { name: 'product_id', type: 'INTEGER', nullable: true, pk: false, fk: { table: 'products', column: 'id' } },
      { name: 'quantity', type: 'INTEGER', nullable: false, pk: false },
      { name: 'unit_price', type: 'NUMERIC(10,2)', nullable: false, pk: false },
    ],
  },
];

export async function GET() {
  if (!isPostgresConfigured()) {
    return NextResponse.json<SchemaResponse>({ provider: 'sqlite', tables: STATIC_SCHEMA });
  }

  const result = await runPostgresQuery(`
    SELECT
      c.table_name,
      c.column_name,
      c.data_type,
      c.is_nullable,
      c.ordinal_position,
      EXISTS (
        SELECT 1 FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage kcu
          ON tc.constraint_name = kcu.constraint_name AND tc.table_schema = kcu.table_schema
        WHERE tc.table_schema = 'public' AND tc.table_name = c.table_name
          AND kcu.column_name = c.column_name AND tc.constraint_type = 'PRIMARY KEY'
      ) AS is_pk,
      fk.foreign_table_name,
      fk.foreign_column_name
    FROM information_schema.columns c
    LEFT JOIN (
      SELECT kcu.table_name, kcu.column_name,
             ccu.table_name  AS foreign_table_name,
             ccu.column_name AS foreign_column_name
      FROM information_schema.table_constraints tc
      JOIN information_schema.key_column_usage kcu
        ON tc.constraint_name = kcu.constraint_name AND tc.table_schema = kcu.table_schema
      JOIN information_schema.constraint_column_usage ccu
        ON tc.constraint_name = ccu.constraint_name AND tc.table_schema = ccu.table_schema
      WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_schema = 'public'
    ) fk ON fk.table_name = c.table_name AND fk.column_name = c.column_name
    WHERE c.table_schema = 'public'
    ORDER BY c.table_name, c.ordinal_position
  `);

  if (result.error || result.results.length === 0) {
    return NextResponse.json<SchemaResponse>({ provider: 'postgres', tables: STATIC_SCHEMA });
  }

  const tableMap = new Map<string, SchemaTable>();
  const rows = result.results[0];

  for (const row of rows.values) {
    const [tableName, columnName, dataType, isNullable, , isPk, fkTable, fkColumn] = row;
    const name = String(tableName);
    if (!tableMap.has(name)) tableMap.set(name, { name, columns: [] });
    tableMap.get(name)!.columns.push({
      name: String(columnName),
      type: String(dataType),
      nullable: isNullable === 'YES',
      pk: String(isPk) === 'true',
      ...(fkTable ? { fk: { table: String(fkTable), column: String(fkColumn) } } : {}),
    });
  }

  return NextResponse.json<SchemaResponse>({
    provider: 'postgres',
    tables: Array.from(tableMap.values()),
  });
}
