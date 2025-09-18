export default function Home() {
  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
        Welcome to {{ values.name }}
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
        {{ values.description }}
      </p>
      <p style={{ fontSize: '1rem', opacity: 0.8, marginBottom: '1rem' }}>
        This site was scaffolded with Backstage and deployed to GitHub Pages.
      </p>
      <p style={{ fontSize: '1rem', opacity: 0.8 }}>
        Built with Next.js and React. ⚛️
      </p>
      <div style={{ 
        marginTop: '2rem', 
        padding: '1rem', 
        background: 'rgba(255,255,255,0.1)', 
        borderRadius: '8px' 
      }}>
        <h2>Getting Started</h2>
        <p>Edit <code>app/page.js</code> to customize this page.</p>
        <p>Your site is automatically deployed to GitHub Pages!</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>
          Running on Node.js with full static export support 🚀
        </p>
      </div>
    </main>
  )
}
