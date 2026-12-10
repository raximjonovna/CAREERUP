import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { jobs, categories } from '../../data/demoData'
import JobCard from '../../components/jobs/JobCard'

export default function Jobs() {
  const { t, i18n } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  const query = searchParams.get('q') || ''
  const location = searchParams.get('location') || ''
  const category = searchParams.get('category') || ''
  const type = searchParams.get('type') || ''
  const experience = searchParams.get('experience') || ''
  const remoteOnly = searchParams.get('remote') === 'true'

  const [localQ, setLocalQ] = useState(query)
  const [localLoc, setLocalLoc] = useState(location)

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      if (query && !job.title.toLowerCase().includes(query.toLowerCase()) &&
          !job.company?.name?.toLowerCase().includes(query.toLowerCase())) return false
      if (location && !job.location.toLowerCase().includes(location.toLowerCase())) return false
      if (category && job.categoryId !== category) return false
      if (type && job.type !== type) return false
      if (experience && job.experience !== experience) return false
      if (remoteOnly && !job.remote) return false
      return true
    })
  }, [query, location, category, type, experience, remoteOnly])

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const next = new URLSearchParams(searchParams)
    if (localQ) next.set('q', localQ)
    else next.delete('q')
    if (localLoc) next.set('location', localLoc)
    else next.delete('location')
    setSearchParams(next)
  }

  const clearFilters = () => {
    setSearchParams({})
    setLocalQ('')
    setLocalLoc('')
  }

  const types = [
    { value: 'full-time', label: t('jobs.fullTime') },
    { value: 'part-time', label: t('jobs.partTime') },
    { value: 'remote', label: t('jobs.remote') },
    { value: 'internship', label: t('jobs.internship') },
    { value: 'freelance', label: t('jobs.freelance') },
  ]

  const experiences = [
    { value: 'internship', label: 'Internship' },
    { value: 'junior', label: 'Junior' },
    { value: 'middle', label: 'Middle' },
    { value: 'senior', label: 'Senior' },
    { value: 'lead', label: 'Lead' },
  ]

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <h1 className="section-title">{t('jobs.title')}</h1>
        <p className="section-subtitle">{filtered.length} ta ish topildi</p>

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ flex: '1 1 220px', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input
              className="input"
              style={{ paddingLeft: 40 }}
              placeholder={t('hero.searchPlaceholder')}
              value={localQ}
              onChange={(e) => setLocalQ(e.target.value)}
            />
          </div>
          <div style={{ flex: '1 1 160px' }}>
            <input
              className="input"
              placeholder={t('hero.locationPlaceholder')}
              value={localLoc}
              onChange={(e) => setLocalLoc(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            <Search size={18} />
            {t('common.search')}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={18} />
            {t('jobs.filters')}
          </button>
        </form>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
          {/* Filters sidebar */}
          <aside
            style={{
              width: 260,
              flexShrink: 0,
              display: showFilters ? 'block' : 'none',
            }}
            className="filters-sidebar"
          >
            <div className="card" style={{ position: 'sticky', top: 90 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontWeight: 600 }}>{t('jobs.filters')}</h3>
                <button className="btn-ghost btn-sm" onClick={clearFilters}>
                  <X size={16} /> {t('jobs.clearFilters')}
                </button>
              </div>

              {/* Category */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div className="label">{t('nav.categories')}</div>
                <select
                  className="input"
                  value={category}
                  onChange={(e) => updateParam('category', e.target.value)}
                >
                  <option value="">{t('common.all')}</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name[i18n.language] || c.name.uz}
                    </option>
                  ))}
                </select>
              </div>

              {/* Type */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div className="label">Ish turi</div>
                {types.map((tp) => (
                  <label
                    key={tp.value}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}
                  >
                    <input
                      type="radio"
                      name="type"
                      checked={type === tp.value}
                      onChange={() => updateParam('type', tp.value)}
                    />
                    {tp.label}
                  </label>
                ))}
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="type"
                    checked={!type}
                    onChange={() => updateParam('type', '')}
                  />
                  {t('common.all')}
                </label>
              </div>

              {/* Experience */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div className="label">{t('jobs.experience')}</div>
                <select
                  className="input"
                  value={experience}
                  onChange={(e) => updateParam('experience', e.target.value)}
                >
                  <option value="">{t('common.all')}</option>
                  {experiences.map((ex) => (
                    <option key={ex.value} value={ex.value}>{ex.label}</option>
                  ))}
                </select>
              </div>

              {/* Remote */}
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={remoteOnly}
                  onChange={(e) => updateParam('remote', e.target.checked ? 'true' : '')}
                />
                Faqat masofaviy
              </label>
            </div>
          </aside>

          {/* Results */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {filtered.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>{t('jobs.noResults')}</p>
                <button className="btn btn-secondary" onClick={clearFilters}>
                  {t('jobs.clearFilters')}
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {filtered.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .filters-sidebar { display: block !important; }
        }
      `}</style>
    </div>
  )
}
