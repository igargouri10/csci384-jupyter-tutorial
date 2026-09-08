import type { Metadata } from 'next';
import Link from '@/components/site-link';
import './globals.css';
import ThemeToggle from './theme-toggle';
import { Terminal } from 'lucide-react';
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t;try{t=localStorage.getItem("notebook-lab-theme")}catch(e){}document.documentElement.dataset.theme=t==="dark"||t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`,
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to guide
        </a>
        <header>
          <Link className="brand" href="/">
            <span className="brand-mark">
              <Terminal size={20} aria-hidden="true" />
            </span>{' '}
            Notebook lab <span className="brand-course">/ CSCI 384</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/concepts">Concepts &amp; map</Link>
            <Link href="/windows">Windows</Link>
            <Link href="/macos">macOS</Link>
            <Link href="/linux">Linux</Link>
          </nav>
          <ThemeToggle />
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

export const dynamic = 'force-static';
