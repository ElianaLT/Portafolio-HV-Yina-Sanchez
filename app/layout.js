import './globals.css';

export const metadata = {
  title: 'Portfolio Yina',
  description: 'Portfolio of Yina',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
