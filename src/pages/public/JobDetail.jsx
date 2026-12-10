import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MapPin, Clock, ArrowLeft, Bookmark, Share2, Check } from 'lucide-react'
import { jobs, formatSalary } from '../../data/demoData'
import { useAuth } from '../../context/AuthContext'
import { CompanyAvatar } from '../../components/jobs/JobCard'

const SAVED_KEY = 'careerup-saved-jobs'

function getSavedIds() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]')
  } catch {
    return []
  }
}

function setSavedIds(ids) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids))
}

export default function JobDetail() {
  const { id } = useParams()
  const { t } = useTranslation()
  const { isAuthenticated, isJobSeeker } = useAuth()
  const navigate = useNavigate()
  const job = jobs.find((j) => j.id === id)

  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (job) {
      setSaved(getSavedIds().includes(job.id))
    }
  }, [job])

  if (!job) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Ish topilmadi</h2>
        <Link to="/jobs" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          {t('common.back')}
        </Link>
      </div>
    )
  }

  const typeLabels = {
    'full-time': t('jobs.fullTime'),
    'part-time': t('jobs.partTime'),
    remote: t('jobs.remote'),
    internship: t('jobs.internship'),
    freelance: t('jobs.freelance'),
  }

  const toggleSave = () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    const ids = getSavedIds()
    let next
    if (ids.includes(job.id)) {
      next = ids.filter((x) => x !== job.id)
      setSaved(false)
    } else {
      next = [...ids, job.id]
      setSaved(true)
    }
    setSavedIds(next)
  }

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: job.title, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      try {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch {
        // ignore
      }
    }
  }

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container" style={{ maxWidth: 900 }}>
        <Link to="/jobs" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> {t('common.back')}
        </Link>

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <CompanyAvatar name={job.company?.name} size={64} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.35rem' }}>{job.title}</h1>
              <Link to={`/companies/${job.companyId}`} style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
                {job.company?.name}
              </Link>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={15} /> {job.location}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={15} /> {typeLabels[job.type]}
                </span>
                {job.remote && <span className="badge badge-success">Remote</span>}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
              <button
                type="button"
                className={saved ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                onClick={toggleSave}
              >
                {saved ? <Check size={16} /> : <Bookmark size={16} />}
                {saved ? t('jobs.saved') : t('jobs.save')}
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleShare} title="Ulashish">
                <Share2 size={16} />
                {copied ? ' Nusxa olindi' : ''}
              </button>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
            </div>
            <span className="badge">{job.experience}</span>
            {(isAuthenticated && isJobSeeker) || !isAuthenticated ? (
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginLeft: 'auto' }}
                onClick={() => {
                  if (!isAuthenticated) navigate('/login')
                  else alert('Ariza yuborildi! (demo)')
                }}
              >
                {t('jobs.apply')}
              </button>
            ) : null}
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontWeight: 600, marginBottom: '1rem' }}>Ish haqida</h2>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            {job.description}
          </p>

          <h3 style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Talablar</h3>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--color-text-secondary)' }}>
            {job.requirements?.map((req, i) => (
              <li key={i} style={{ marginBottom: '0.4rem', listStyle: 'disc' }}>{req}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
