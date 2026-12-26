import '../styles/globals.css';
import Navbar from '../components/Navbar';
import { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Kudurupaka Upender · Backend & Full-Stack Engineer',
    template: '%s',
  },
  description:
    'Full Stack Engineer with 4 years 6 months of experience building SaaS across Node.js/Express and React — multi-tenant architecture, JWT/OAuth2/RBAC, Redis & BullMQ, deployed on AWS.',
  keywords: [
    'Full Stack Engineer',
    'Node.js Developer',
    'React',
    'Next.js',
    'PostgreSQL',
    'Microservices',
    'Kudurupaka Upender',
  ],
  authors: [{ name: 'Kudurupaka Upender' }],
  openGraph: {
    title: 'Kudurupaka Upender · Backend & Full-Stack Engineer',
    description:
      'Production SaaS across a Node.js and React stack — multi-tenant architecture, event-driven workflows, and real-time pipelines.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080d16',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
