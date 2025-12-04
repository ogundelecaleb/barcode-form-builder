'use client';

import './globals.css';
import { Provider } from 'react-redux';
import { store } from '@/store';
import Link from 'next/link';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Google Forms Clone</title>
        <meta name="description" content="A Google Forms clone built with Next.js" />
      </head>
      <body>
        <Provider store={store}>
          <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-sm border-b">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                  <div className="flex items-center">
                    <h1 className="text-xl font-semibold text-gray-900">
                      Google Forms Clone
                    </h1>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Link href="/barcode" className="text-gray-600 hover:text-gray-900 transition-colors">
                      Barcode Generator
                    </Link>
                  </div>
                </div>
              </div>
            </nav>
            <main>{children}</main>
          </div>
        </Provider>
      </body>
    </html>
  );
}