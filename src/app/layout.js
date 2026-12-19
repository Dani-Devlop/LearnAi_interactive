import '../styles/globals.css'
import { ToastProvider } from '@/components/Toasts'
import { LocaleProvider } from '@/lib/i18n'
import { ProgressProvider } from '@/lib/progress'
import AppChrome from '@/components/AppChrome'
import { TOTAL_LESSONS } from '@/lib/content'
import { Vazirmatn, Inter, Noto_Sans_Arabic, Noto_Naskh_Arabic, JetBrains_Mono } from 'next/font/google'

/* perf: self-hosted via next/font — no render-blocking stylesheet request */
const vazir = Vazirmatn({ subsets: ['arabic'], display: 'swap', variable: '--font-vazir' })
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })
const notoSansArabic = Noto_Sans_Arabic({ subsets: ['arabic'], display: 'swap', variable: '--font-noto-sans-ar' })
const notoNaskh = Noto_Naskh_Arabic({ subsets: ['arabic'], display: 'swap', variable: '--font-noto-naskh' })
const jetMono = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-jet' })

const bp = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata = {
  metadataBase: new URL('https://dani-devlop.github.io' + bp + '/'),
  title: 'Learn AI Interactive — آموزش تعاملی هوش مصنوعی',
  description: `Interactive AI & data science learning platform: Python, NumPy, Pandas, Matplotlib. ${TOTAL_LESSONS} lessons in 10 languages (fa/en/ar/ckb/ur/tr/es/fr/de/ru), offline-first PWA with gamification.`,
  manifest: bp + '/manifest.webmanifest',
  icons: {
    icon: bp + '/icons/favicon-32.png',
    apple: bp + '/icons/apple-touch-icon.png'
  },
  openGraph: {
    title: 'Learn AI Interactive',
    description: `Interactive AI & data science learning platform: Python, NumPy, Pandas, Matplotlib — ${TOTAL_LESSONS} lessons in 10 languages, offline-first PWA.`,
    url: 'https://dani-devlop.github.io' + bp + '/',
    siteName: 'Learn AI Interactive',
    // F-12: absolute URL — resolved relative URLs were double-prefixing the basePath
    images: [{ url: 'https://dani-devlop.github.io' + bp + '/og-image.png', width: 1200, height: 630 }],
    locale: 'fa_IR',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://dani-devlop.github.io' + bp + '/og-image.png']
  }
}

export const viewport = {
  themeColor: '#6366f1',
  width: 'device-width',
  initialScale: 1
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-theme="dark"
      suppressHydrationWarning
      className={`${vazir.variable} ${inter.variable} ${notoSansArabic.variable} ${notoNaskh.variable} ${jetMono.variable}`}
    >
      <body>
        <ToastProvider>
          <LocaleProvider>
            <ProgressProvider>
              <AppChrome>{children}</AppChrome>
            </ProgressProvider>
          </LocaleProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
