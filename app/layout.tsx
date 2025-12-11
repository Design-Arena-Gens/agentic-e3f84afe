import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: 'Front-End Engineer Portfolio | React & Angular Specialist',
  description:
    'Portfolio for a front-end developer with 3 years of experience crafting products with React and Angular.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.className}>
      <body>
        {children}
        <Script
          id="angular-deps"
          strategy="afterInteractive"
          src="https://unpkg.com/zone.js@0.14.4/bundles/zone.umd.min.js"
        />
        <Script
          id="angular-core"
          strategy="afterInteractive"
          src="https://unpkg.com/@angular/core@17.3.5/bundles/core.umd.min.js"
        />
        <Script
          id="angular-common"
          strategy="afterInteractive"
          src="https://unpkg.com/@angular/common@17.3.5/bundles/common.umd.min.js"
        />
        <Script
          id="angular-platform-browser"
          strategy="afterInteractive"
          src="https://unpkg.com/@angular/platform-browser@17.3.5/bundles/platform-browser.umd.min.js"
        />
        <Script
          id="angular-platform-browser-dynamic"
          strategy="afterInteractive"
          src="https://unpkg.com/@angular/platform-browser-dynamic@17.3.5/bundles/platform-browser-dynamic.umd.min.js"
        />
        <Script
          id="angular-profile"
          strategy="afterInteractive"
          src="/angular-profile.js"
        />
      </body>
    </html>
  );
}
