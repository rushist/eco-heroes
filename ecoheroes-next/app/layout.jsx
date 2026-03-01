import './globals.css';

export const metadata = {
  title: 'EcoHeroes — Save the Planet',
  description: 'A gamified sustainability learning app for young eco warriors. Sort waste, grow your garden, and build green habits!',
  manifest: '/manifest.json',
};

export const viewport = {
  themeColor: '#4e8c62',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="EcoHeroes" />
        <link rel="manifest" href="/manifest.json" />
        <script
          dangerouslySetInnerHTML={{
            __html: `if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js');
              });
            }`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
