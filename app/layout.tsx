import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'GharNyaya | Delayed possession support', description: 'A Haryana homebuyer interest calculator' };
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
