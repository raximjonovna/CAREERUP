import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Flag, Check, X, Plus } from 'lucide-react'

export default function AdminReports() {
  const [reports, setReports] = useState(() => {
    try {
      const saved = localStorage.getItem('careerup-admin-reports')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [filter, setFilter] = useState('all')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ target: '', reason: '', type: 'job' })

  const save = (next) => {
    setReports(next)
    localStorage.setItem('careerup-admin-reports', JSON.stringify(next))
  }

  const filtered = reports.filter((r) => filter === 'all' || r.status === filter)

  const resolve = (id) => {
    save(reports.map((r) => (r.id === id ? { ...r, status: 'resolved' } : r)))
  }

  const dismiss = (id) => {
    save(reports.filter((r) => r.id !== id))
  }

  const add = (e) => {
    e.preventDefault()
    if (!form.target.trim() || !form.reason.trim()) return
    const item = {
      id: Date.now().toString(),
      type: form.type,
      target: form.target.trim(),
      reason: form.reason.trim(),
      reporter: 'Admin',
      date: new Date().toISOString().slice(0, 10),
      status: 'open',
    }
    save([item, ...reports])
    setForm({ target: '', reason: '', type: 'job' })
    setShowAdd(false)
  }

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-text-secondary)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> Admin Panel
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          <h1 className="section-title" style={{ marginBottom: 0 }}>Shikoyatlar</h1>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(!showAdd)}>
            <Plus size={16} /> Qoshish
          </button>
        </div>
        <p className="section-subtitle">{filtered.length} ta shikoyat</p>

        {showAdd && (
          <form onSubmit={add} className="card" style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label className="label">Nima haqida</label>
                <input className="input" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} required placeholder="Ish / kompaniya / foydalanuvchi" />
              </div>
              <div>
                <label className="label">Sabab</label>
                <input className="input" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} required />
              </div>
              <div>
                <label className="label">Turi</label>
                <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="job">Ish</option>
                  <option value="company">Kompaniya</option>
                  <option value="user">Foydalanuvchi</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" className="btn btn-primary btn-sm">Saqlash</button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowAdd(false)}>Bekor</button>
            </div>
          </form>
        )}

        <div style={{ marginBottom: '1.25rem' }}>
          <select className="input" style={{ width: 180 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">Barchasi</option>
            <option value="open">Ochiq</option>
            <option value="resolved">Yechilgan</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
            Hali shikoyat yoq. Foydalanuvchilar shikoyat yuborganida shu yerda chiqadi.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {filtered.map((r) => (
              <div key={r.id} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', flex: 1 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius)', background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Flag size={18} color="#DC2626" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>{r.target}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                      {r.reason} · {r.type} · {r.reporter} · {r.date}
                    </div>
                  </div>
                </div>
                <span className={r.status === 'resolved' ? 'badge badge-success' : 'badge'} style={r.status === 'open' ? { background: '#FEF3C7', color: '#D97706' } : {}}>
                  {r.status === 'resolved' ? 'Yechilgan' : 'Ochiq'}
                </span>
                {r.status === 'open' && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-sm btn-success" onClick={() => resolve(r.id)}>
                      <Check size={15} /> Yechildi
                    </button>
                    <button className="btn btn-sm btn-ghost" style={{ color: '#EF4444' }} onClick={() => dismiss(r.id)}>
                      <X size={15} /> Bekor
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
