'use client'
import { useState } from 'react'

const users = [
  { id: 1,  name: 'Ananya Sharma',   email: 'ananya@example.com',  role: 'Customer', status: 'Active',   joined: '2024-01-15', orders: 12 },
  { id: 2,  name: 'Ravi Kumar',      email: 'ravi@example.com',    role: 'Customer', status: 'Active',   joined: '2024-02-08', orders: 7  },
  { id: 3,  name: 'Priya Singh',     email: 'priya@example.com',   role: 'Admin',    status: 'Active',   joined: '2023-11-20', orders: 0  },
  { id: 4,  name: 'Mohan Patel',     email: 'mohan@example.com',   role: 'Customer', status: 'Inactive', joined: '2024-03-01', orders: 3  },
  { id: 5,  name: 'Sana Mirza',      email: 'sana@example.com',    role: 'Customer', status: 'Active',   joined: '2025-01-10', orders: 5  },
  { id: 6,  name: 'Amit Verma',      email: 'amit@example.com',    role: 'Moderator',status: 'Active',   joined: '2024-06-22', orders: 0  },
  { id: 7,  name: 'Kavita Joshi',    email: 'kavita@example.com',  role: 'Customer', status: 'Active',   joined: '2024-08-14', orders: 9  },
  { id: 8,  name: 'Rohit Gupta',     email: 'rohit@example.com',   role: 'Customer', status: 'Banned',   joined: '2024-05-30', orders: 1  },
]

export default function UsersPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || u.status === filter
    return matchSearch && matchFilter
  })

  const statusColor = {
    Active:   { bg: '#dcfce7', color: '#16a34a' },
    Inactive: { bg: '#f1f5f9', color: '#64748b' },
    Banned:   { bg: '#fee2e2', color: '#dc2626' },
  }

  const roleColor = {
    Admin:     '#6366f1',
    Moderator: '#f59e0b',
    Customer:  '#64748b',
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#1e293b' }}>Users</h1>
          <p style={{ color: '#64748b' }}>{users.length} total users</p>
        </div>
        <button style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>
          + Add User
        </button>
      </div>

      <div style={{ background: '#fff', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <input
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: '200px', padding: '0.65rem 1rem', border: '2px solid #e2e8f0', borderRadius: '8px', outline: 'none', fontSize: '0.9rem' }}
          />
          {['All', 'Active', 'Inactive', 'Banned'].map(s => (
            <button key={s}
              onClick={() => setFilter(s)}
              style={{ padding: '0.6rem 1rem', border: '2px solid #e2e8f0', borderRadius: '8px', background: filter === s ? '#6366f1' : '#fff', color: filter === s ? '#fff' : '#64748b', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem' }}>
              {s}
            </button>
          ))}
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
              {['User', 'Email', 'Role', 'Status', 'Joined', 'Orders'].map(h => (
                <th key={h} style={{ padding: '0.6rem 0.8rem', textAlign: 'left', fontSize: '0.8rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => {
              const s = statusColor[user.status]
              return (
                <tr key={user.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                  <td style={{ padding: '0.9rem 0.8rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                      <div style={{ width: '36px', height: '36px', background: '#6366f122', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: '#6366f1', fontSize: '0.85rem' }}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.9rem 0.8rem', fontSize: '0.85rem', color: '#64748b' }}>{user.email}</td>
                  <td style={{ padding: '0.9rem 0.8rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: roleColor[user.role] }}>{user.role}</span>
                  </td>
                  <td style={{ padding: '0.9rem 0.8rem' }}>
                    <span style={{ background: s.bg, color: s.color, padding: '0.2rem 0.7rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700' }}>{user.status}</span>
                  </td>
                  <td style={{ padding: '0.9rem 0.8rem', fontSize: '0.85rem', color: '#94a3b8' }}>{user.joined}</td>
                  <td style={{ padding: '0.9rem 0.8rem', fontSize: '0.85rem', fontWeight: '700' }}>{user.orders}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
