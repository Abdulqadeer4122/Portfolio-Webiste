import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Abdul Qadeer | AI Backend Engineer',
  description:
    'Production-grade AI systems engineer specializing in RAG pipelines, multi-agent orchestration, and FastAPI backends. 2+ years building LLM products at Datics.ai.',
  keywords: [
    'AI Engineer', 'Backend Engineer', 'FastAPI', 'LangChain', 'LangGraph',
    'RAG', 'Multi-Agent', 'Python', 'Generative AI', 'LLM',
  ],
  openGraph: {
    title: 'Abdul Qadeer | AI Backend Engineer',
    description:
      'Production-grade AI systems engineer specializing in RAG pipelines, multi-agent orchestration, and FastAPI backends.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Qadeer | AI Backend Engineer',
    description: 'Production-grade AI systems engineer specializing in RAG pipelines and multi-agent orchestration.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="bg-navy text-slate-100 font-body antialiased">
        {children}
      </body>
    </html>
  )
}
