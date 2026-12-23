import { summary, siteName } from '@/lib/portfolio.mjs';

export const metadata = {
  title: { default: siteName, template: '%s | ' + siteName },
  description: summary,
  icons: { icon: '/favicon.svg' },
};
export const viewport = { themeColor: '#faf9f6' };

export default function RootLayout({ children }) {
  return <html lang="en"><head><link rel="stylesheet" href="/ui/style.css" /></head><body>{children}</body></html>;
}
