import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Users, Building2, Briefcase, FileText, Flag, BarChart3, Settings, Layers, LogOut } from 'lucide-react'

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  const getCount = (key) => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw).length : 0
    } catch {
      return 0
    }
  }

  const stats = [
    { label: 'Foydalanuvchilar', value: getCount('careerup-admin-users') },
    { label: 'Kompaniyalar', value: getCount('careerup-admin-companies') },
    { label: 'Ish elonlari', value: getCount('careerup-admin-jobs') },
    { label: 'Ochiq shikoyatlar', value: (() => {
      try {
        const r = JSON.parse(localStorage.getItem('careerup-admin-reports') || '[]')
        return r.filter((x) => x.status === 'open').length
      } catch { return 0 }
    })() },
  ]

  const cards = [
    { icon: Users, title: 'Foydalanuvchilar', desc: 'Boshqarish va bloklash', to: '/admin/users', color: '#155EEF' },
    { icon: Building2, title: 'Kompaniyalar', desc: 'Kompaniyalarni boshqarish', to: '/admin/companies', color: '#10B981' },
    { icon: Briefcase, title: 'Ish elonlari', desc: 'Moderatsiya qilish', to: '/admin/jobs', color: '#F59E0B' },
    { icon: Flag, title: 'Shikoyatlar', desc: 'Korib chiqish', to: '/admin/reports', color: '#EF4444' },
    { icon: Layers, title: 'Kategoriyalar', desc: 'Kategoriyalarni boshqarish', to: '/admin/categories', color: '#8B5CF6' },
    { icon: FileText, title: 'Blog', desc: 'Maqolalarni boshqarish', to: '/admin/articles', color: '#EC4899' },
    { icon: BarChart3, title: 'Statistika', desc: 'Platforma tahlili', to: '/admin/analytics', color: '#06B6D4' },
    { icon: Settings, title: 'Sozlamalar', desc: 'Admin sozlamalari', to: '/admin/settings', color: '#64748B' },
  ]

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          <div>
            <h1 className="section-title" style={{ marginBottom: 4 }}>Admin Panel</h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
              Xush kelibsiz, {user?.full_name || 'Admin'}
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
            <LogOut size={16} /> Chiqish
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', margin: '1.5rem 0 2rem' }}>
          {stats.map((s) => (
            <div key={s.label} className="card" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
          {cards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="card"
              style={{ textDecoration: 'none', display: 'flex', gap: '1rem', alignItems: 'center' }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 'var(--radius)',
                  background: `${card.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <card.icon size={22} color={card.color} />
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{card.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{card.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
