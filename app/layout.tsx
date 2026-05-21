import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Burnout Pulse — Weekly Employee Burnout Surveys',
  description: 'Automated weekly micro-surveys to track employee burnout with manager dashboards and intervention alerts.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a70da68c-f2e6-4faf-b38c-ccad4eb9f761"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
