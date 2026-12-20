import '../styles/globals.css'
import { ToastProvider } from '@/components/Toasts'
import { LocaleProvider } from '@/lib/i18n'
import { ProgressProvider } from '@/lib/progress'
import AppChrome from '@/components/AppChrome'
import { TOTAL_LESSONS } from '@/lib/content'
import { Vazirmatn, Inter, Noto_Sans_SC, Noto_Sans_Devanagari, Noto_Sans_JP, JetBrains_Mono } from 'next/font/google'

/* perf: self-hosted via next/font — no render-blocking stylesheet request.
   v5 (V-2): font subsets for the new locale set — Vazirmatn fa; Noto Sans SC zh;
   Noto Sans Devanagari hi; Noto Sans JP ja; Inter latin/cyrillic for the rest. */
const vazir = Vazirmatn({ subsets: ['arabic'], display: 'swap', variable: '--font-vazir' })
const inter = Inter({ subsets: ['latin', 'cyrillic'], display: 'swap', variable: '--font-inter' })
const notoSC = Noto_Sans_SC({ subsets: ['latin'], display: 'swap', variable: '--font-noto-sc' })
const notoDev = Noto_Sans_Devanagari({ subsets: ['devanagari'], display: 'swap', variable: '--font-noto-dev' })
const notoJP = Noto_Sans_JP({ subsets: ['latin'], display: 'swap', variable: '--font-noto-jp' })
const jetMono = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-jet' })

const bp = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata = {
  metadataBase: new URL('https://dani-devlop.github.io' + bp + '/'),
  title: 'Learn AI Interactive — Interactive AI & Data Science Learning',
  description: `Interactive AI and data science learning platform: Python, NumPy, Pandas, Matplotlib. ${TOTAL_LESSONS} lessons in 10 languages (en/fa/zh/hi/es/fr/pt/ru/ja/de), offline-first PWA with gamification.`,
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
    locale: 'en_US',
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
      lang="en"
      dir="ltr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${vazir.variable} ${inter.variable} ${notoSC.variable} ${notoDev.variable} ${notoJP.variable} ${jetMono.variable}`}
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
