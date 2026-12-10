import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext'
import { Mail, Lock, User, Briefcase, Building2 } from 'lucide-react'

export default function Register() {
  const { t } = useTranslation()
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm: '',
    role: 'job_seeker',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) {
      setError('Parollar mos kelmadi')
      return
    }
    if (form.password.length < 6) {
      setError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak')
      return
    }
    setLoading(true)
    const result = await register(form)
    setLoading(false)
    if (result.success) {
      if (result.user.role === 'employer') navigate('/employer')
      else navigate('/candidate')
    } else {
      setError(result.error)
    }
  }

  return (
    <div style={{ minHeight: 'calc(100vh - var(--header-height))', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: 460, padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--color-primary)' }}>CAREER</span>
            <span style={{ color: 'var(--color-success)' }}>UP</span>
          </div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{t('auth.registerTitle')}</h1>
        </div>

        {/* Role selector */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <button
            type="button"
            onClick={() => setForm({ ...form, role: 'job_seeker' })}
            className="card"
            style={{
              padding: '1rem',
              textAlign: 'center',
              border: form.role === 'job_seeker' ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
              background: form.role === 'job_seeker' ? 'var(--color-primary-light)' : 'var(--color-card)',
              cursor: 'pointer',
            }}
          >
            <Briefcase size={24} color="var(--color-primary)" style={{ margin: '0 auto 0.5rem' }} />
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t('auth.jobSeeker')}</div>
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, role: 'employer' })}
            className="card"
            style={{
              padding: '1rem',
              textAlign: 'center',
              border: form.role === 'employer' ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
              background: form.role === 'employer' ? 'var(--color-primary-light)' : 'var(--color-card)',
              cursor: 'pointer',
            }}
          >
            <Building2 size={24} color="var(--color-primary)" style={{ margin: '0 auto 0.5rem' }} />
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t('auth.employer')}</div>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label className="label">{t('auth.fullName')}</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input className="input" name="full_name" style={{ paddingLeft: 40 }} value={form.full_name} onChange={handleChange} required />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label className="label">{t('auth.email')}</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input className="input" type="email" name="email" style={{ paddingLeft: 40 }} value={form.email} onChange={handleChange} required />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label className="label">{t('auth.password')}</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input className="input" type="password" name="password" style={{ paddingLeft: 40 }} value={form.password} onChange={handleChange} required />
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label className="label">{t('auth.confirmPassword')}</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input className="input" type="password" name="confirm" style={{ paddingLeft: 40 }} value={form.confirm} onChange={handleChange} required />
            </div>
          </div>

          {error && (
            <div style={{ background: '#FEF2F2', color: '#DC2626', padding: '0.75rem', borderRadius: 'var(--radius)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? t('common.loading') : t('auth.registerBtn')}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          {t('auth.hasAccount')}{' '}
          <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            {t('auth.loginBtn')}
          </Link>
        </p>
      </div>
    </div>
  )
}
