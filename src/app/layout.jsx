import Script from 'next/script';
import '../styles/globals.css';
import ClientLayout from '../components/ClientLayout';

export const metadata = {
  title: 'Gk Cabs App',
  description: 'Gk Cabs - Premium Taxi Booking Solution',
  keywords: 'Gk Cabs, taxi, cab booking, Hyderabad',
  authors: [{ name: 'Gk Cabs' }],
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black',
    title: 'Gk Cabs',
  },
  alternates: {
    canonical: 'https://www.gkcabs.com/',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#174897',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com/" />
        <link rel="preconnect" href="https://fonts.gstatic.com/" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
          rel="stylesheet"
        />

        {/* Vendor & Theme CSS */}
        <link rel="stylesheet" type="text/css" href="/assets/css/iconsax.css" />
        <link rel="stylesheet" type="text/css" href="/assets/css/vendors/bootstrap.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/css/aos.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body suppressHydrationWarning>
        <ClientLayout>{children}</ClientLayout>

        {/* Vendor & Theme Scripts */}
        <Script src="/assets/js/iconsax.js" strategy="afterInteractive" />
        <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/swiper-bundle.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/aos.js" strategy="afterInteractive" />
        <Script src="/assets/js/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
