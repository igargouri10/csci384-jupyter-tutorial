import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
export const metadata: Metadata = {
  title: 'Python Notebook Guide | CSCI 384',
  description:
    'Step-by-step Python and Jupyter notebook setup for Windows, macOS, and Linux.',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to guide
        </a>
        <header>
          <Link className="brand" href="/">
            <span className="brand-mark">[ ]</span> Python / Notebook guide
          </Link>
          <nav aria-label="Operating systems">
            <Link href="/windows">Windows</Link>
            <Link href="/macos">macOS</Link>
            <Link href="/linux">Linux</Link>
          </nav>
        </header>
        {children}
        <footer>
          <span>CSCI 384 · Python notebook setup</span>
          <span>Learn by running one cell at a time.</span>
        </footer>
      </body>
    </html>
  );
}
