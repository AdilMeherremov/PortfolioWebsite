import { Poppins, Geist } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import "flag-icons/css/flag-icons.min.css";
import { Metadata } from "next";
import Header from "@/components/Header";
import { cn } from "@/lib/utils";
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const poppinsFont = Poppins({
  weight: ['500']
})

const metadata: Metadata = {
  title: 'Adil Maharramov',
  description: 'A passionate fullstack web developer'
}

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale?: string }>;
}>) {

  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    
  }

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn("antialiased", "scroll-smooth", poppinsFont.className, "font-sans", geist.variable)}
    >
      <body>
        <NextIntlClientProvider>
          <ThemeProvider defaultTheme="light">
            <Header />
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
