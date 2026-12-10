import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div style={{ padding: '3rem 0 4rem' }}>
      <div className="container" style={{ maxWidth: 900 }}>
        <h1 className="section-title">Bog‘lanish</h1>
        <p className="section-subtitle">Savollaringiz bormi? Biz bilan bog‘laning</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Mail size={20} color="var(--color-primary)" />
                <span>info@careerup.uz</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={20} color="var(--color-primary)" />
                <span>+998 71 200 00 00</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <MapPin size={20} color="var(--color-primary)" />
                <span>Toshkent, O‘zbekiston</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="card">
            {sent ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-success)' }}>
                Xabaringiz yuborildi! Tez orada javob beramiz.
              </div>
            ) : (
              <>
                <div style={{ marginBottom: '1rem' }}>
                  <label className="label">Ism</label>
                  <input className="input" required />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label className="label">Email</label>
                  <input className="input" type="email" required />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label className="label">Xabar</label>
                  <textarea className="input" rows={4} required style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn btn-primary">
                  <Send size={16} /> Yuborish
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
