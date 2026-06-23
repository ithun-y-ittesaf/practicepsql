import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CSE:4409 — Database Management 2',
  description:
    'Interactive learning platform for PostgreSQL and PL/pgSQL — IUT CSE:4409 DBMS2',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-gray-950 text-gray-100 h-screen overflow-hidden">{children}</body>
    </html>
  );
}
