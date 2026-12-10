import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Search, MapPin, Briefcase, Building2, Users, CheckCircle, ArrowRight, Code, TrendingUp, DollarSign, Palette, ShoppingCart, GraduationCap, Heart, Settings } from 'lucide-react'
import { jobs, companies, categories, testimonials } from '../../data/demoData'
import JobCard, { CompanyAvatar } from '../../components/jobs/JobCard'

const iconMap = {
  Code, TrendingUp, DollarSign, Palette, ShoppingCart, GraduationCap, Heart, Settings,
}

export default function Home() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search) params.set('q', search)
    if (location) params.set('location', location)
    navigate(`/jobs?${params.toString()}`)
  }

  const featuredJobs = jobs.filter((j) => j.featured).slice(0, 4)
  const latestJobs = jobs.slice(0, 6)
  const lang = i18n.language

  return (
    <div>
      {/* Hero */}
      <section
        style={{
          background: 'linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-bg) 60%)',
          padding: '4rem 0 3.5rem',
        }}
      >
        <div className="container" style={{ textAlign: 'center', maxWidth: 800 }}>
          <h1
            style={{
              fontSize: 'clamp(1.75rem, 5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: '1rem',
              color: 'var(--color-text)',
            }}
          >
            {t('hero.title')}
          </h1>
          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--color-text-secondary)',
              marginBottom: '2rem',
              lineHeight: 1.6,
            }}
          >
            {t('hero.subtitle')}
          </p>

          {/* Search form */}
          <form
            onSubmit={handleSearch}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              background: 'var(--color-card)',
              padding: '0.75rem',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--color-border)',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ flex: '1 1 200px', position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input
                className="input"
                style={{ paddingLeft: 40, border: 'none', background: 'transparent' }}
                placeholder={t('hero.searchPlaceholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div style={{ flex: '1 1 160px', position: 'relative' }}>
              <MapPin size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input
                className="input"
                style={{ paddingLeft: 40, border: 'none', background: 'transparent' }}
                placeholder={t('hero.locationPlaceholder')}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg" style={{ flex: '0 0 auto' }}>
              <Search size={18} />
              {t('hero.searchBtn')}
            </button>
          </form>

          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
            {t('hero.popular')}{' '}
            <Link to="/jobs?q=React" style={{ color: 'var(--color-primary)', marginRight: 8 }}>React</Link>
            <Link to="/jobs?q=Designer" style={{ color: 'var(--color-primary)', marginRight: 8 }}>Designer</Link>
            <Link to="/jobs?q=Manager" style={{ color: 'var(--color-primary)' }}>Manager</Link>
          </p>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '2.5rem 0', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '1.5rem',
              textAlign: 'center',
            }}
          >
            {[
              { icon: Briefcase, value: '12,400+', label: t('stats.jobs') },
              { icon: Building2, value: '1,850+', label: t('stats.companies') },
              { icon: Users, value: '48,000+', label: t('stats.candidates') },
              { icon: CheckCircle, value: '9,200+', label: t('stats.hired') },
            ].map((stat) => (
              <div key={stat.label}>
                <stat.icon size={28} color="var(--color-primary)" style={{ margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text)' }}>{stat.value}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <h2 className="section-title">{t('nav.categories')}</h2>
          <p className="section-subtitle">Eng mashhur sohalar bo‘yicha ishlar</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
              gap: '1rem',
            }}
          >
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || Briefcase
              return (
                <Link
                  key={cat.id}
                  to={`/jobs?category=${cat.id}`}
                  className="card"
                  style={{
                    textAlign: 'center',
                    padding: '1.25rem 1rem',
                    textDecoration: 'none',
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 'var(--radius)',
                      background: 'var(--color-primary-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 0.75rem',
                    }}
                  >
                    <Icon size={22} color="var(--color-primary)" />
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                    {cat.name[lang] || cat.name.uz}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    {cat.jobsCount} ish
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section style={{ padding: '3.5rem 0', background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h2 className="section-title" style={{ marginBottom: 4 }}>{t('jobs.featured')}</h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>Eng yaxshi takliflar</p>
            </div>
            <Link to="/jobs" className="btn btn-outline btn-sm">
              Barchasi <ArrowRight size={16} />
            </Link>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1rem',
            }}
          >
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Companies */}
      <section style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <h2 className="section-title">Eng yaxshi kompaniyalar</h2>
          <p className="section-subtitle">Yetakchi ish beruvchilar</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: '1rem',
            }}
          >
            {companies.map((company) => (
              <Link
                key={company.id}
                to={`/companies/${company.id}`}
                className="card"
                style={{
                  textAlign: 'center',
                  padding: '1.5rem 1rem',
                  textDecoration: 'none',
                }}
              >
                <div style={{ margin: '0 auto 0.75rem', display: 'flex', justifyContent: 'center' }}>
                  <CompanyAvatar name={company.name} size={56} />
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{company.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  {company.jobsCount} {t('companies.jobsCount')}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '3.5rem 0', background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>Qanday ishlaydi?</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>3 oddiy qadamda ish toping</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2rem',
              maxWidth: 900,
              margin: '0 auto',
            }}
          >
            {[
              { step: '01', title: 'Ro‘yxatdan o‘ting', desc: 'Bir necha daqiqada profil yarating va rezyume qo‘shing.' },
              { step: '02', title: 'Ish qidiring', desc: 'Minglab vakansiyalar orasidan o‘zingizga mosini toping.' },
              { step: '03', title: 'Ariza yuboring', desc: 'Bir tugma bilan ariza yuboring va suhbatga tayyorlaning.' },
            ].map((item) => (
              <div key={item.step} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    margin: '0 auto 1rem',
                  }}
                >
                  {item.step}
                </div>
                <h3 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>Foydalanuvchilar fikri</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>Bizga ishonishadi</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {testimonials.map((item) => (
              <div key={item.id} className="card">
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.25rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  “{item.text}”
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: 'var(--color-primary-light)',
                      color: 'var(--color-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 600,
                    }}
                  >
                    {item.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      {item.role} · {item.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA for employers */}
      <section style={{ padding: '3.5rem 0', background: 'var(--color-primary)' }}>
        <div className="container" style={{ textAlign: 'center', color: 'white' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Ish beruvchimisiz?
          </h2>
          <p style={{ opacity: 0.9, marginBottom: '1.5rem', maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
            Eng yaxshi nomzodlarni toping. Kompaniya profilingizni yarating va ish e’lon qiling.
          </p>
          <Link to="/register" className="btn" style={{ background: 'white', color: 'var(--color-primary)', fontWeight: 600 }}>
            Kompaniyani qo‘shish
          </Link>
        </div>
      </section>
    </div>
  )
}
