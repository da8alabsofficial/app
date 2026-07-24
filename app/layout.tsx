import './globals.css';
import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { FloatingActions } from '@/components/layout/floating-actions';
import { AIAssistantWidget } from '@/components/layout/ai-assistant-widget';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const siteUrl = 'https://da8alabs.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'DA8A Labs — Premium AI, Data Science & Analytics | Academy, Solutions & Research',
    template: '%s | DA8A Labs',
  },
  description:
    'DA8A Labs is Pakistan\'s premium Artificial Intelligence, Data Science and Analytics technology company with an integrated Academy, Corporate Training, AI Solutions, Research Lab, Consulting and Career Development platform. Learn AI, build real projects, transform your career.',
  keywords: [
    'DA8A Labs', 'AI training Pakistan', 'Data Science bootcamp', 'Machine Learning course',
    'Power BI training', 'Python course Karachi', 'SQL training', 'Data Analytics',
    'Business Intelligence', 'Corporate AI training', 'AI solutions Pakistan',
    'Artificial Intelligence Pakistan', 'Data Science Pakistan',
  ],
  authors: [{ name: 'Muhammad Rafay Shaikh', url: 'https://rafay183.github.io' }],
  creator: 'DA8A Labs',
  publisher: 'DA8A Labs',
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'DA8A Labs',
    title: 'DA8A Labs — Premium AI, Data Science & Analytics',
    description:
      'Pakistan\'s premium AI & Data Science technology company. Academy, Corporate Training, AI Solutions, Research, Consulting and Career Development. Learn AI. Build Real Projects. Transform Your Career.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'DA8A Labs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DA8A Labs — Premium AI, Data Science & Analytics',
    description:
      'Pakistan\'s premium AI & Data Science technology company. Learn AI. Build Real Projects. Transform Your Career.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: { icon: '/favicon.ico' },
  category: 'education technology',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} dark`} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
        <AIAssistantWidget />
      </body>
    </html>
  );
}
