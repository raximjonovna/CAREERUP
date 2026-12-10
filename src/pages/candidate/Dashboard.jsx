import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext'
import { Briefcase, FileText, Bookmark, Bell, MessageSquare, User } from 'lucide-react'

export default function CandidateDashboard() {
  const { t } = useTranslation()
  const { user } = useAuth()

  const cards = [
    { icon: User, title: 'Mening profilim', desc: 'Shaxsiy ma’lumotlar', to: '/candidate/profile', color: '#155EEF' },
    { icon: FileText, title: 'Rezyume', desc: 'Yaratish va tahrirlash', to: '/candidate/resume', color: '#10B981' },
    { icon: Bookmark, title: 'Saqlangan ishlar', desc: '0 ta ish', to: '/candidate/saved', color: '#F59E0B' },
    { icon: Briefcase, title: 'Arizalar', desc: 'Yuborilgan arizalar', to: '/candidate/applications', color: '#8B5CF6' },
    { icon: MessageSquare, title: 'Xabarlar', desc: 'Suhbatlar', to: '/candidate/messages', color: '#EC4899' },
    { icon: Bell, title: 'Bildirishnomalar', desc: 'Yangi xabarlar', to: '/candidate/notifications', color: '#EF4444' },
  ]

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <h1 className="section-title">Salom, {user?.full_name?.split(' ')[0] || 'Foydalanuvchi'}! 👋</h1>
        <p className="section-subtitle">Job Seeker Dashboard</p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '1rem',
          }}
        >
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
                <div style={{ fontWeight: 600, marginBottom: 2 }}>{card.title}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{card.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
