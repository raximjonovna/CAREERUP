export default function About() {
  return (
    <div style={{ padding: '3rem 0 4rem' }}>
      <div className="container" style={{ maxWidth: 800 }}>
        <h1 className="section-title">Biz haqimizda</h1>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
          CAREERUP — O‘zbekistondagi eng zamonaviy ish qidirish va xodim yollash platformasi.
          Bizning maqsadimiz — ish qidiruvchilar va ish beruvchilarni birlashtirib, professional
          imkoniyatlarni ochishdir.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
          Platformamiz orqali siz minglab ish o‘rinlarini ko‘rishingiz, rezyume yaratishingiz,
          ariza yuborishingiz va ish beruvchilar bilan bevosita muloqot qilishingiz mumkin.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.5rem', marginTop: '2.5rem' }}>
          {[
            { value: '2024', label: 'Tashkil etilgan' },
            { value: '12K+', label: 'Ish o‘rinlari' },
            { value: '1.8K+', label: 'Kompaniyalar' },
            { value: '48K+', label: 'Foydalanuvchilar' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-primary)' }}>{s.value}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
