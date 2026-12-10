import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Search, Trash2, Plus, Building2 } from 'lucide-react'

export default function AdminCompanies() {
  const [list, setList] = useState(() => {
    try {
      const saved = localStorage.getItem('careerup-admin-companies')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ name: '', industry: '', location: '' })

  const save = (next) => {
    setList(next)
    localStorage.setItem('careerup-admin-companies', JSON.stringify(next))
  }

  const filtered = list.filter(
    (c) =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      (c.industry || '').toLowerCase().includes(search.toLowerCase())
  )

  const toggle = (id) => {
    save(list.map((c) => (c.id === id ? { ...c, status: c.status === 'active' ? 'blocked' : 'active' } : c)))
  }

  const remove = (id) => {
    if (confirm('Kompaniyani ochirishni tasdiqlaysizmi?')) {
      save(list.filter((c) => c.id !== id))
    }
  }

  const add = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    const item = {
      id: Date.now().toString(),
      name: form.name.trim(),
      industry: form.industry.trim() || 'Boshqa',
      location: form.location.trim() || 'Toshkent',
      status: 'active',
      jobsCount: 0,
    }
    save([item, ...list])
    setForm({ name: '', industry: '', location: '' })
    setShowAdd(false)
  }

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-text-secondary)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> Admin Panel
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          <h1 className="section-title" style={{ marginBottom: 0 }}>Kompaniyalar</h1>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(!showAdd)}>
            <Plus size={16} /> Qoshish
          </button>
        </div>
        <p className="section-subtitle">{filtered.length} ta kompaniya</p>

        {showAdd && (
          <form onSubmit={add} className="card" style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label className="label">Nomi</label>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="label">Soha</label>
                <input className="input" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
              </div>
              <div>
                <label className="label">Joy</label>
                <input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" className="btn btn-primary btn-sm">Saqlash</button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowAdd(false)}>Bekor</button>
            </div>
          </form>
        )}

        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ position: 'relative', maxWidth: 360 }}>
            <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input className="input" style={{ paddingLeft: 40 }} placeholder="Qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
            Hali kompaniya yoq. Qoshish tugmasi orqali qoshin.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
            {filtered.map((c) => (
              <div key={c.id} className="card">
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 'var(--radius)', background: 'var(--color-bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-border)' }}>
                    <Building2 size={22} color="var(--color-text-muted)" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{c.industry}</div>
                  </div>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
                  {c.location}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span className={c.status === 'active' ? 'badge badge-success' : 'badge'} style={c.status !== 'active' ? { background: '#FEE2E2', color: '#DC2626' } : {}}>
                    {c.status === 'active' ? 'Faol' : 'Bloklangan'}
                  </span>
                  <button className="btn btn-sm btn-secondary" style={{ marginLeft: 'auto' }} onClick={() => toggle(c.id)}>
                    {c.status === 'active' ? 'Bloklash' : 'Faollashtirish'}
                  </button>
                  <button className="btn btn-sm btn-ghost" style={{ color: '#EF4444' }} onClick={() => remove(c.id)}>
                    <Trash2 size={15} />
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
