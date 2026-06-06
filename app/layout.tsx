import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HIPAA Form Builder — Build HIPAA-compliant forms in minutes',
  description: 'Drag-and-drop form builder with built-in HIPAA compliance, encrypted submissions, and audit trails for healthcare practices and medical startups.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ba7fb803-839d-4285-a7ad-b2afa83d8464"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
