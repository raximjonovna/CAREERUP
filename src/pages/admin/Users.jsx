import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Search, Trash2, UserPlus } from 'lucide-react'

export default function AdminUsers() {
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('careerup-admin-users')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: 'job_seeker' })

  const save = (next) => {
    setUsers(next)
    localStorage.setItem('careerup-admin-users', JSON.stringify(next))
  }

  const filtered = users.filter((u) => {
    if (filter !== 'all' && u.role !== filter) return false
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const toggleStatus = (id) => {
    save(users.map((u) => (u.id === id ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' } : u)))
  }

  const removeUser = (id) => {
    if (confirm('Foydalanuvchini ochirishni tasdiqlaysizmi?')) {
      save(users.filter((u) => u.id !== id))
    }
  }

  const addUser = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    const newUser = {
      id: Date.now().toString(),
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      status: 'active',
      joined: new Date().toISOString().slice(0, 10),
    }
    save([newUser, ...users])
    setForm({ name: '', email: '', role: 'job_seeker' })
    setShowAdd(false)
  }

  const roleLabel = { job_seeker: 'Ish qidiruvchi', employer: 'Ish beruvchi', admin: 'Admin' }

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-text-secondary)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> Admin Panel
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          <h1 className="section-title" style={{ marginBottom: 0 }}>Foydalanuvchilar</h1>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(!showAdd)}>
            <UserPlus size={16} /> Qoshish
          </button>
        </div>
        <p className="section-subtitle">{filtered.length} ta foydalanuvchi</p>

        {showAdd && (
          <form onSubmit={addUser} className="card" style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label className="label">Ism</label>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="label">Email</label>
                <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <label className="label">Rol</label>
                <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="job_seeker">Ish qidiruvchi</option>
                  <option value="employer">Ish beruvchi</option>
                </select>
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
          <select className="input" style={{ width: 180 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">Barcha rollar</option>
            <option value="job_seeker">Ish qidiruvchi</option>
            <option value="employer">Ish beruvchi</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
            Hali foydalanuvchi yoq. Qoshish tugmasi orqali qoshin.
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: 'var(--color-bg-secondary)', textAlign: 'left' }}>
                  <th style={{ padding: '0.875rem 1rem' }}>Foydalanuvchi</th>
                  <th style={{ padding: '0.875rem 1rem' }}>Rol</th>
                  <th style={{ padding: '0.875rem 1rem' }}>Holat</th>
                  <th style={{ padding: '0.875rem 1rem' }}>Qoshilgan</th>
                  <th style={{ padding: '0.875rem 1rem' }}>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id} style={{ borderTop: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '0.875rem 1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                          {u.name[0]}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{u.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '0.875rem 1rem' }}>
                      <span className="badge">{roleLabel[u.role] || u.role}</span>
                    </td>
                    <td style={{ padding: '0.875rem 1rem' }}>
                      <span className={u.status === 'active' ? 'badge badge-success' : 'badge'} style={u.status !== 'active' ? { background: '#FEE2E2', color: '#DC2626' } : {}}>
                        {u.status === 'active' ? 'Faol' : 'Bloklangan'}
                      </span>
                    </td>
                    <td style={{ padding: '0.875rem 1rem', color: 'var(--color-text-muted)' }}>{u.joined}</td>
                    <td style={{ padding: '0.875rem 1rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-sm btn-secondary" onClick={() => toggleStatus(u.id)}>
                          {u.status === 'active' ? 'Bloklash' : 'Faollashtirish'}
                        </button>
                        <button className="btn btn-sm btn-ghost" style={{ color: '#EF4444' }} onClick={() => removeUser(u.id)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
