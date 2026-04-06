import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '웹사이트 단어 분석기',
  description: '웹사이트의 단어를 분석하고 빈도를 확인하세요',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
