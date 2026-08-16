import type { Metadata } from 'next';
import './globals.css';
import { MealPulseProvider } from '@/lib/store/mealpulse-store';

export const metadata: Metadata = {
  title: 'MealPulse — Smart Campus Canteen Management Platform',
  description: 'A real-time campus food operations platform designed to reduce peak-hour congestion, improve food availability, streamline payments, and help canteens make data-driven preparation decisions.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 antialiased selection:bg-emerald-500 selection:text-white">
        <MealPulseProvider>
          {children}
        </MealPulseProvider>
      </body>
    </html>
  );
}
