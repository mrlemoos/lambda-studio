import type {JSX} from 'react';
import {Providers} from './providers';
import {createMetadata, createViewport} from './seo';
import './tailwind.css';

export const metadata = createMetadata();
export const viewport = createViewport();

export default function RootLayout({children}: LayoutProps<'/'>): JSX.Element {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
