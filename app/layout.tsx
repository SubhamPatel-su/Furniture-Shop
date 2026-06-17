import type {Metadata} from 'next';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css';

// Configure stunning typography options
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Amazing Home Furniture | Best Furniture Store in Jharsuguda, Odisha',
  description: 'Experience premium luxury furniture showroom in Jharsuguda. Shop solid wood beds, sofas (L-shape/recliners), dining tables, TV units, luxury box beds, memory foam mattresses, and custom furniture solutions. Easy EMI available.',
  metadataBase: new URL('https://amazinghomefurniture.in'),
  keywords: [
    'Furniture Store in Jharsuguda',
    'Best Furniture Store in Jharsuguda',
    'Furniture Shop in Jharsuguda',
    'Furniture Near Me',
    'Furniture Store Near Me',
    'Sofa Store in Jharsuguda',
    'Bed Store in Jharsuguda',
    'Home Furniture Jharsuguda',
    'Wooden Furniture Jharsuguda',
    'Premium Furniture Store Odisha',
    'Affordable Furniture Store Jharsuguda',
    'Furniture Showroom in Jharsuguda',
    'Amazing Home Furniture',
    'Jharsuguda Furniture Market',
    'Custom Beds Odisha'
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Amazing Home Furniture | Premium Furniture Showroom in Jharsuguda',
    description: 'Find beautiful wooden beds, designer sofa sets, and storage TV units. Highly recommended furniture store near Marwari Para, Jharsuguda. Outstanding 4.7+ Rating.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://amazinghomefurniture.in',
    siteName: 'Amazing Home Furniture',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Amazing Home Furniture Showroom Jharsuguda'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amazing Home Furniture | Best Furniture Store in Jharsuguda',
    description: 'Transform your home with luxury bedding, modern sofas, and modular dining tables in Jharsuguda. Premium collections at affordable prices.',
    images: ['https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&h=630']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${playfairDisplay.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Anti-Flickering script to add/remove dark class before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
