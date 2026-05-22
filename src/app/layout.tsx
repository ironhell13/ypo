import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'YPO Donation Dashboard',
  description: 'Sistem Internal Pendataan Donasi Mr. Ogut',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} antialiased min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary`}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
