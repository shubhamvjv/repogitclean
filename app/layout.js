export const metadata = {
  title: '{{ values.name }}',
  description: '{{ values.description }}',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ 
        fontFamily: 'system-ui, sans-serif', 
        margin: 0, 
        padding: '2rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        minHeight: '100vh'
      }}>
        {children}
      </body>
    </html>
  )
}
