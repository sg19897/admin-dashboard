const stats = [
  { label: 'Total Revenue',  value: '₹4,28,900', change: '+12.5%', up: true,  icon: '💰', color: '#6366f1' },
  { label: 'Total Users',    value: '12,481',    change: '+8.2%',  up: true,  icon: '👥', color: '#22c55e' },
  { label: 'New Orders',     value: '1,893',     change: '+3.1%',  up: true,  icon: '🛒', color: '#f59e0b' },
  { label: 'Bounce Rate',    value: '24.8%',     change: '-2.4%',  up: false, icon: '📉', color: '#ef4444' },
]

const recentOrders = [
  { id: '#ORD-1201', customer: 'Ananya Sharma',  product: 'Wireless Headphones', amount: '₹2,999', status: 'Delivered',  date: '2025-03-28' },
  { id: '#ORD-1200', customer: 'Ravi Kumar',      product: 'Smart Watch',          amount: '₹4,999', status: 'Shipped',    date: '2025-03-27' },
  { id: '#ORD-1199', customer: 'Priya Singh',     product: 'Running Sneakers',     amount: '₹1,499', status: 'Processing', date: '2025-03-27' },
  { id: '#ORD-1198', customer: 'Mohan Patel',     product: 'Bluetooth Speaker',    amount: '₹1,999', status: 'Delivered',  date: '2025-03-26' },
  { id: '#ORD-1197', customer: 'Sana Mirza',      product: 'Casual Backpack',      amount: '₹899',   status: 'Cancelled',  date: '2025-03-25' },
]

const topProducts = [
  { name: 'Bluetooth Speaker',  sales: 415, revenue: '₹8.3L', pct: 90 },
  { name: 'Smart Watch',        sales: 302, revenue: '₹15.1L', pct: 75 },
  { name: 'Wireless Headphones',sales: 280, revenue: '₹8.4L', pct: 65 },
  { name: 'Casual Backpack',    sales: 210, revenue: '₹1.9L', pct: 50 },
]

const statusColor = {
  Delivered:  { bg: '#dcfce7', color: '#16a34a' },
  Shipped:    { bg: '#dbeafe', color: '#2563eb' },
  Processing: { bg: '#fef9c3', color: '#ca8a04' },
  Cancelled:  { bg: '#fee2e2', color: '#dc2626' },
}

export default function DashboardPage() {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#1e293b' }}>Dashboard</h1>
        <p style={{ color: '#64748b' }}>Welcome back, Jyoti! Here's what's happening.</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {stats.map(stat => (
          <div key={stat.label} style={{ background: '#fff', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', borderTop: `4px solid ${stat.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{stat.label}</p>
                <p style={{ fontSize: '1.7rem', fontWeight: '800', color: '#1e293b' }}>{stat.value}</p>
              </div>
              <span style={{ fontSize: '1.8rem' }}>{stat.icon}</span>
            </div>
            <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: stat.up ? '#16a34a' : '#dc2626', fontWeight: '600' }}>
              {stat.change} vs last month
            </p>
          </div>
        ))}
      </div>

      {/* Orders + Top Products */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '1.5rem' }}>
        {/* Recent Orders */}
        <div style={{ background: '#fff', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontWeight: '700', color: '#1e293b', marginBottom: '1.2rem' }}>Recent Orders</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                {['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Date'].map(h => (
                  <th key={h} style={{ padding: '0.6rem 0.8rem', textAlign: 'left', fontSize: '0.8rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => {
                const s = statusColor[order.status]
                return (
                  <tr key={order.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                    <td style={{ padding: '0.8rem', fontSize: '0.85rem', color: '#6366f1', fontWeight: '600' }}>{order.id}</td>
                    <td style={{ padding: '0.8rem', fontSize: '0.85rem' }}>{order.customer}</td>
                    <td style={{ padding: '0.8rem', fontSize: '0.85rem', color: '#64748b' }}>{order.product}</td>
                    <td style={{ padding: '0.8rem', fontSize: '0.85rem', fontWeight: '700' }}>{order.amount}</td>
                    <td style={{ padding: '0.8rem' }}>
                      <span style={{ background: s.bg, color: s.color, padding: '0.2rem 0.7rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700' }}>{order.status}</span>
                    </td>
                    <td style={{ padding: '0.8rem', fontSize: '0.8rem', color: '#94a3b8' }}>{order.date}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Top Products */}
        <div style={{ background: '#fff', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontWeight: '700', color: '#1e293b', marginBottom: '1.2rem' }}>Top Products</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {topProducts.map((p, i) => (
              <div key={p.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: '600', color: '#334155' }}>{p.name}</span>
                  <span style={{ color: '#64748b' }}>{p.sales} sales</span>
                </div>
                <div style={{ background: '#f1f5f9', borderRadius: '4px', height: '8px' }}>
                  <div style={{ width: `${p.pct}%`, background: ['#6366f1','#22c55e','#f59e0b','#06b6d4'][i], height: '100%', borderRadius: '4px', transition: 'width 1s' }} />
                </div>
                <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>Revenue: {p.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
