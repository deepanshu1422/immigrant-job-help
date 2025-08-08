import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SessionProvider from '@/components/providers/SessionProvider';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ImmigrantJobHelp - Your One-Stop Immigration Support Platform',
  description: 'Comprehensive resources and support for immigrants in the US and Canada. Find jobs, housing, healthcare guidance, community support, and essential tools for successful integration.',
  keywords: 'immigration, jobs, housing, healthcare, visa, newcomers, immigrants, Canada, USA, support',
  authors: [{ name: 'ImmigrantJobHelp Team' }],
  creator: 'ImmigrantJobHelp',
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'ImmigrantJobHelp - Your One-Stop Immigration Support Platform',
    description: 'Comprehensive resources and support for immigrants in the US and Canada.',
    siteName: 'ImmigrantJobHelp',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ImmigrantJobHelp Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ImmigrantJobHelp - Your One-Stop Immigration Support Platform',
    description: 'Comprehensive resources and support for immigrants in the US and Canada.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <SessionProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1f2937',
                color: '#ffffff',
                borderRadius: '12px',
                boxShadow: '0 4px 16px rgba(59, 130, 246, 0.06)',
              },
            }}
          />
        </SessionProvider>
      </body>
    </html>
  );
}