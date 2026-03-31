import './globals.css'

export const metadata = { title: 'Admin Dashboard', description: 'Next.js Admin Dashboard' }

const navItems = [
  { label: 'Dashboard', href: '/',         icon: '📊' },
  { label: 'Users',     href: '/users',     icon: '👥' },
  { label: 'Products',  href: '/products',  icon: '📦' },
  { label: 'Orders',    href: '/orders',    icon: '🛒' },
  { label: 'Analytics', href: '/analytics', icon: '📈' },
  { label: 'Settings',  href: '/settings',  icon: '⚙️' },
]

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ display: 'flex', minHeight: '100vh' }}>
        {/* Sidebar */}
        <aside style={{ width: '240px', background: '#1e293b', color: '#fff', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #334155', fontWeight: '800', fontSize: '1.2rem', color: '#818cf8' }}>
            ⚡ AdminPro
          </div>
          <nav style={{ padding: '1rem 0', flex: 1 }}>
            {navItems.map(item => (
              <a key={item.href} href={item.href} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.75rem 1.5rem', color: '#94a3b8', fontSize: '0.95rem', fontWeight: '500', transition: 'all 0.2s' }}>
                <span>{item.icon}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div style={{ padding: '1.5rem', borderTop: '1px solid #334155', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{ width: '36px', height: '36px', background: '#818cf8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.85rem' }}>JG</div>
            <div>
              <p style={{ fontWeight: '600', fontSize: '0.85rem' }}>Jyoti</p>
              <p style={{ color: '#64748b', fontSize: '0.75rem' }}>Admin</p>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
          <header style={{ background: '#fff', padding: '1rem 2rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '8px', width: '280px' }}>
              <span style={{ color: '#94a3b8' }}>🔍</span>
              <input placeholder="Search..." style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '0.9rem', width: '100%' }} />
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>🔔</button>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>💬</button>
            </div>
          </header>
          <main style={{ flex: 1, padding: '2rem' }}>{children}</main>
        </div>
      </body>
    </html>
  )
}
