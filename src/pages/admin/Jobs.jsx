import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Search, Check, X, Plus } from 'lucide-react'

export default function AdminJobs() {
  const [jobList, setJobList] = useState(() => {
    try {
      const saved = localStorage.getItem('careerup-admin-jobs')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ title: '', company: '', location: '', salary: '' })

  const save = (next) => {
    setJobList(next)
    localStorage.setItem('careerup-admin-jobs', JSON.stringify(next))
  }

  const filtered = jobList.filter((j) => {
    if (statusFilter !== 'all' && j.status !== statusFilter) return false
    if (search && !j.title.toLowerCase().includes(search.toLowerCase()) && !(j.company || '').toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const setStatus = (id, status) => {
    save(jobList.map((j) => (j.id === id ? { ...j, status } : j)))
  }

  const remove = (id) => {
    if (confirm('Ish elonini ochirishni tasdiqlaysizmi?')) {
      save(jobList.filter((j) => j.id !== id))
    }
  }

  const addJob = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    const newJob = {
      id: Date.now().toString(),
      title: form.title.trim(),
      company: form.company.trim() || 'Nomalum',
      location: form.location.trim() || 'Toshkent',
      salary: form.salary.trim() || 'Kelishiladi',
      status: 'pending',
      postedAt: new Date().toISOString().slice(0, 10),
    }
    save([newJob, ...jobList])
    setForm({ title: '', company: '', location: '', salary: '' })
    setShowAdd(false)
  }

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-text-secondary)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> Admin Panel
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          <h1 className="section-title" style={{ marginBottom: 0 }}>Ish elonlari moderatsiyasi</h1>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(!showAdd)}>
            <Plus size={16} /> Qoshish
          </button>
        </div>
        <p className="section-subtitle">{filtered.length} ta elon</p>

        {showAdd && (
          <form onSubmit={addJob} className="card" style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label className="label">Lavozim</label>
                <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div>
                <label className="label">Kompaniya</label>
                <input className="input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              </div>
              <div>
                <label className="label">Joy</label>
                <input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div>
                <label className="label">Maosh</label>
                <input className="input" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" className="btn btn-primary btn-sm">Saqlash</button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowAdd(false)}>Bekor</button>
            </div>
          </form>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input className="input" style={{ paddingLeft: 40 }} placeholder="Qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="input" style={{ width: 160 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">Barchasi</option>
            <option value="pending">Kutilmoqda</option>
            <option value="approved">Tasdiqlangan</option>
            <option value="rejected">Rad etilgan</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
            Hali ish eloni yoq. Qoshish tugmasi orqali qoshin yoki employerlar elon qilganda shu yerda chiqadi.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {filtered.map((job) => (
              <div key={job.id} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{job.title}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    {job.company} · {job.location} · {job.salary}
                  </div>
                </div>
                <span
                  className="badge"
                  style={{
                    background: job.status === 'approved' ? 'var(--color-success-light)' : job.status === 'rejected' ? '#FEE2E2' : 'var(--color-primary-light)',
                    color: job.status === 'approved' ? 'var(--color-success)' : job.status === 'rejected' ? '#DC2626' : 'var(--color-primary)',
                  }}
                >
                  {job.status === 'approved' ? 'Tasdiqlangan' : job.status === 'rejected' ? 'Rad etilgan' : 'Kutilmoqda'}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {job.status !== 'approved' && (
                    <button className="btn btn-sm btn-success" onClick={() => setStatus(job.id, 'approved')}>
                      <Check size={15} /> Tasdiqlash
                    </button>
                  )}
                  {job.status !== 'rejected' && (
                    <button className="btn btn-sm btn-secondary" onClick={() => setStatus(job.id, 'rejected')}>
                      <X size={15} /> Rad etish
                    </button>
                  )}
                  <button className="btn btn-sm btn-ghost" style={{ color: '#EF4444' }} onClick={() => remove(job.id)}>
                    Ochirish
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
