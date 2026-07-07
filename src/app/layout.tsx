import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Providers } from '@/components/layout/Providers';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'FoodHub - Delicious Food Delivered to Your Doorstep',
    template: '%s | FoodHub',
  },
  description:
    'Order food online from the best local restaurants. Fast delivery, easy ordering, and delicious meals delivered to your doorstep.',
  keywords: [
    'food delivery',
    'restaurants',
    'online ordering',
    'food near me',
    'takeout',
    'delivery',
  ],
  authors: [{ name: 'FoodHub' }],
  creator: 'FoodHub',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'FoodHub',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'FoodHub',
    title: 'FoodHub - Delicious Food Delivered to Your Doorstep',
    description: 'Order food online from the best local restaurants.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FoodHub',
    description: 'Order food online from the best local restaurants.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0F' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();

              // ============ Anti-Inspect Protection ============
              (function() {
                // Disable right-click context menu
                document.addEventListener('contextmenu', function(e) {
                  e.preventDefault();
                  return false;
                });

                // Disable common DevTools keyboard shortcuts
                document.addEventListener('keydown', function(e) {
                  // F12
                  if (e.key === 'F12') {
                    e.preventDefault();
                    return false;
                  }
                  // Ctrl+Shift+I (Windows/Linux)
                  if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
                    e.preventDefault();
                    return false;
                  }
                  // Ctrl+Shift+J (Windows/Linux)
                  if (e.ctrlKey && e.shiftKey && (e.key === 'J' || e.key === 'j')) {
                    e.preventDefault();
                    return false;
                  }
                  // Ctrl+Shift+C (Inspect element)
                  if (e.ctrlKey && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
                    e.preventDefault();
                    return false;
                  }
                  // Ctrl+U (View source)
                  if (e.ctrlKey && (e.key === 'U' || e.key === 'u')) {
                    e.preventDefault();
                    return false;
                  }
                });
              })();
            `,
          }}
        />
        <link rel="apple-touch-icon" sizes="192x192" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="512x512" href="/icons/icon-512x512.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1 pt-16 md:pt-20">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
