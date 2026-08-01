import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ProductivityProviders } from '@/components/providers/ProductivityProviders';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

// Font loading — UI_SPECIFICATION.md §19.2.1
// Inter: UI body / labels / buttons / inputs
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
});

// JetBrains Mono: code / numeric values / axis labels / console
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

// Sora: page titles / hero text / dialog titles
const sora = Sora({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aether Studio',
  description:
    'Aether Studio — The Canva of game development. Build 2D and 3D games with AI and drag-and-drop.',
  applicationName: 'Aether Studio',
  authors: [{ name: 'Aether Studio Team' }],
  keywords: ['game development', 'AI', '2D', '3D', 'editor', 'visual scripting'],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0c' },
    { media: '(prefers-color-scheme: light)', color: '#f5f5f7' },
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
      // Default theme + accent + density — overridden by ThemeProvider on mount.
      // Server-rendered defaults prevent FOUC.
      data-theme="dark"
      data-accent="teal"
      data-density="comfortable"
      className={`${inter.variable} ${jetbrainsMono.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Skip link — UI_SPECIFICATION.md §22.3.3 */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <ProductivityProviders>{children}</ProductivityProviders>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
