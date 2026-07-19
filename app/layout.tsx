import { Black_Han_Sans, Inter, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const blackHanSans = Black_Han_Sans({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-black-han-sans",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata = {
  title: "NOTHING EVER HAPPENS — A Chud Portfolio",
  description: "The most unbothered portfolio in the history of the west. Nothing ever happens. ITS OVER. WEST HAS FALLEN.",
  keywords: ["nothing", "chud", "west has fallen", "its over", "nothing ever happens"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "dark antialiased",
        blackHanSans.variable,
        inter.variable,
        geistMono.variable
      )}
    >
      <body className="scanlines">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
