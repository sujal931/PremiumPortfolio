import type { Metadata } from 'next';
import type { ReactNode } from 'react';

/** Sign-in pages have nothing for search engines to show. */
export const metadata: Metadata = {
  title: 'Account',
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: { children: ReactNode }) {
  return children;
}
