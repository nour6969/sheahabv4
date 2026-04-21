import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shehab Elebady - The Math Star',
  description: 'Personal portfolio for Eng. Shehab Elebady, Mathematics Instructor',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[var(--color-neon-cyan)] selection:text-black" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
