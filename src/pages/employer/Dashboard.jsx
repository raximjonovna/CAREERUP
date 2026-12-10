import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Building2, Plus, Users, BarChart3, MessageSquare, Settings, Briefcase } from 'lucide-react'

export default function EmployerDashboard() {
  const { user } = useAuth()

  const cards = [
    { icon: Building2, title: 'Kompaniya profili', to: '/employer/company', color: '#155EEF' },
    { icon: Plus, title: 'Yangi ish e’lon qilish', to: '/employer/jobs/new', color: '#10B981' },
    { icon: Briefcase, title: 'Ish e’lonlari', to: '/employer/jobs', color: '#F59E0B' },
    { icon: Users, title: 'Nomzodlar', to: '/employer/candidates', color: '#8B5CF6' },
    { icon: MessageSquare, title: 'Xabarlar', to: '/employer/messages', color: '#EC4899' },
    { icon: BarChart3, title: 'Statistika', to: '/employer/analytics', color: '#06B6D4' },
    { icon: Settings, title: 'Sozlamalar', to: '/employer/settings', color: '#64748B' },
  ]

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <h1 className="section-title">Salom, {user?.full_name?.split(' ')[0]}!</h1>
        <p className="section-subtitle">Employer Dashboard</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' }}>
          {cards.map((card) => (
            <Link key={card.to} to={card.to} className="card" style={{ textDecoration: 'none', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius)', background: `${card.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <card.icon size={22} color={card.color} />
              </div>
              <div style={{ fontWeight: 600 }}>{card.title}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
