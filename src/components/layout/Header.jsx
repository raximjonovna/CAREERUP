import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import {
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  User,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react'

export default function Header() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)

  const languages = [
    { code: 'uz', label: "O‘zbek" },
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
  ]

  const changeLanguage = (code) => {
    i18n.changeLanguage(code)
    setLangOpen(false)
  }

  const handleLogout = () => {
    logout()
    setUserOpen(false)
    navigate('/')
  }

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-[var(--color-primary)] ${
      isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'
    }`

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'var(--color-bg)',
        borderBottom: '1px solid var(--color-border)',
        height: 'var(--header-height)',
      }}
    >
      <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.35rem' }}>
          <span style={{ color: 'var(--color-primary)' }}>CAREER</span>
          <span style={{ color: 'var(--color-success)' }}>UP</span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'none', gap: '1.75rem', alignItems: 'center' }} className="desktop-nav">
          <NavLink to="/" className={navLinkClass} end>{t('nav.home')}</NavLink>
          <NavLink to="/jobs" className={navLinkClass}>{t('nav.jobs')}</NavLink>
          <NavLink to="/companies" className={navLinkClass}>{t('nav.companies')}</NavLink>
          <NavLink to="/blog" className={navLinkClass}>{t('nav.blog')}</NavLink>
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* Language */}
          <div style={{ position: 'relative' }}>
            <button
              className="btn-icon btn-ghost"
              onClick={() => setLangOpen(!langOpen)}
              aria-label="Change language"
            >
              <Globe size={20} />
            </button>
            {langOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '110%',
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius)',
                  boxShadow: 'var(--shadow-lg)',
                  minWidth: '140px',
                  overflow: 'hidden',
                  zIndex: 60,
                }}
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '0.625rem 1rem',
                      textAlign: 'left',
                      fontSize: '0.875rem',
                      background: i18n.language === lang.code ? 'var(--color-primary-light)' : 'transparent',
                      color: i18n.language === lang.code ? 'var(--color-primary)' : 'var(--color-text)',
                      fontWeight: i18n.language === lang.code ? 600 : 400,
                    }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme */}
          <button className="btn-icon btn-ghost" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Auth */}
          {isAuthenticated ? (
            <div style={{ position: 'relative' }}>
              <button
                className="btn btn-ghost"
                onClick={() => setUserOpen(!userOpen)}
                style={{ gap: '0.375rem' }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'var(--color-primary-light)',
                    color: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                  }}
                >
                  {user?.full_name?.[0] || 'U'}
                </div>
                <span style={{ display: 'none' }} className="user-name">{user?.full_name?.split(' ')[0]}</span>
                <ChevronDown size={16} />
              </button>
              {userOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '110%',
                    background: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius)',
                    boxShadow: 'var(--shadow-lg)',
                    minWidth: '180px',
                    overflow: 'hidden',
                    zIndex: 60,
                  }}
                >
                  <Link
                    to={
                      user?.role === 'admin'
                        ? '/admin'
                        : user?.role === 'employer'
                        ? '/employer'
                        : '/candidate'
                    }
                    onClick={() => setUserOpen(false)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem', fontSize: '0.875rem' }}
                  >
                    <LayoutDashboard size={16} />
                    {t('nav.dashboard')}
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setUserOpen(false)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem', fontSize: '0.875rem' }}
                  >
                    <User size={16} />
                    {t('nav.profile')}
                  </Link>
                  <button
                    onClick={handleLogout}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.75rem 1rem', fontSize: '0.875rem', color: '#EF4444' }}
                  >
                    <LogOut size={16} />
                    {t('nav.logout')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to="/login" className="btn btn-ghost btn-sm" style={{ display: 'none' }} id="login-desktop">
                {t('nav.login')}
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                {t('nav.register')}
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            className="btn-icon btn-ghost mobile-only"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: 'flex' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'var(--header-height)',
            left: 0,
            right: 0,
            background: 'var(--color-bg)',
            borderBottom: '1px solid var(--color-border)',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            zIndex: 40,
          }}
        >
          <NavLink to="/" onClick={() => setMobileOpen(false)} className={navLinkClass} end>{t('nav.home')}</NavLink>
          <NavLink to="/jobs" onClick={() => setMobileOpen(false)} className={navLinkClass}>{t('nav.jobs')}</NavLink>
          <NavLink to="/companies" onClick={() => setMobileOpen(false)} className={navLinkClass}>{t('nav.companies')}</NavLink>
          <NavLink to="/blog" onClick={() => setMobileOpen(false)} className={navLinkClass}>{t('nav.blog')}</NavLink>
          <NavLink to="/about" onClick={() => setMobileOpen(false)} className={navLinkClass}>{t('nav.about')}</NavLink>
          {!isAuthenticated && (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)} className="btn btn-secondary" style={{ marginTop: '0.5rem' }}>
                {t('nav.login')}
              </Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="btn btn-primary">
                {t('nav.register')}
              </Link>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-only { display: none !important; }
          #login-desktop { display: inline-flex !important; }
          .user-name { display: inline !important; }
        }
      `}</style>
    </header>
  )
}
