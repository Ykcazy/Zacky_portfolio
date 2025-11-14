import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

import { Geist_Mono as V0_Font_Geist_Mono } from 'next/font/google'

// Initialize fonts
const _geistMono = V0_Font_Geist_Mono({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })

export const metadata: Metadata = {
  title: "Zachary Ben D. Hao | Software Developer",
  description:
    "Full-stack developer portfolio showcasing expertise in Python, Java, React, Next.js, and cloud technologies.",
  generator: "v0.app",
  icons: {
    icon: [],
    apple: [],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'dark';
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white dark:bg-slate-950 text-slate-950 dark:text-white">
        {children}
      </body>
    </html>
  )
}
