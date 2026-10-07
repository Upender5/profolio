import '../styles/globals.css';
import Navbar from '../components/Navbar';
import { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Kudurupaka Upender · Senior Full Stack Engineer',
    template: '%s',
  },
  description:
    'Full Stack Engineer with 4+ years building production SaaS across Node.js/Express and React/Next.js — multi-tenant architecture, JWT/OAuth2/RBAC, Redis & BullMQ, deployed on AWS.',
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
    title: 'Kudurupaka Upender · Senior Full Stack Engineer',
    description:
      'Production SaaS across a Node.js and React/Next.js stack — multi-tenant architecture, event-driven workflows, and real-time pipelines.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f8fc',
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
