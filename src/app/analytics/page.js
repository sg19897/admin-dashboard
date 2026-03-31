const monthlyData = [
  { month: 'Oct', revenue: 28000, orders: 120 },
  { month: 'Nov', revenue: 35000, orders: 148 },
  { month: 'Dec', revenue: 52000, orders: 220 },
  { month: 'Jan', revenue: 38000, orders: 160 },
  { month: 'Feb', revenue: 41000, orders: 175 },
  { month: 'Mar', revenue: 48000, orders: 198 },
]

const maxRevenue = Math.max(...monthlyData.map(d => d.revenue))

export default function AnalyticsPage() {
  return (
    <div>
      <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#1e293b', marginBottom: '0.5rem' }}>Analytics</h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>Performance overview for the last 6 months</p>

      {/* Revenue Chart */}
      <div style={{ background: '#fff', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '1.5rem' }}>
        <h2 style={{ fontWeight: '700', color: '#1e293b', marginBottom: '1.5rem' }}>Monthly Revenue</h2>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem', height: '200px', padding: '0 1rem' }}>
          {monthlyData.map(d => (
            <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', height: '100%', justifyContent: 'flex-end' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#6366f1' }}>₹{(d.revenue/1000).toFixed(0)}k</span>
              <div style={{ width: '100%', background: 'linear-gradient(to top, #6366f1, #818cf8)', borderRadius: '6px 6px 0 0', height: `${(d.revenue / maxRevenue) * 160}px`, transition: 'height 1s' }} />
              <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>{d.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {[
          { label: 'Avg Order Value', value: '₹2,420', icon: '💳' },
          { label: 'Conversion Rate', value: '3.8%',   icon: '🎯' },
          { label: 'Return Rate',     value: '2.1%',   icon: '↩️' },
          { label: 'Customer LTV',    value: '₹12,800',icon: '♾️' },
        ].map(stat => (
          <div key={stat.label} style={{ background: '#fff', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1e293b' }}>{stat.value}</div>
            <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '0.3rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
