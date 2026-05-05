import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Slack Meeting Action Tracker — Track meeting action items in Slack',
  description: 'A Slack bot that monitors channels for action items, assigns owners, tracks completion, and sends automated reminders. $9/mo.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4b87f747-4c03-4f00-848e-aa5c29083ef0"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
