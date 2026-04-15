import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS, WHATSAPP_LINK } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false); setDropOpen(false) }, [location])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="container-site flex items-center justify-between h-16 md:h-20 px-5 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="38" r="22" stroke="#D4A94D" strokeWidth="7" fill="none"/>
            <path d="M50 16 C30 16 20 30 20 42 C20 54 30 60 50 60" stroke="#D4A94D" strokeWidth="7" strokeLinecap="round" fill="none"/>
            <line x1="50" y1="55" x2="50" y2="88" stroke="#D4A94D" strokeWidth="7" strokeLinecap="round"/>
          </svg>
          <span className="font-display font-semibold text-lg tracking-wide text-warm-800">
            PACINI<span className="text-gold-600">.</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) =>
            link.sub ? (
              <div key={link.label} className="relative"
                onMouseEnter={() => setDropOpen(true)}
                onMouseLeave={() => setDropOpen(false)}>
                <Link to={link.href}
                  className="text-base font-body text-warm-600 hover:text-gold-500 transition-colors flex items-center gap-1">
                  {link.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
                {dropOpen && (
                  <div className="absolute top-full left-0 pt-2">
                    <div className="bg-white rounded-xl shadow-lg shadow-warm-900/5 border border-warm-100 py-2 min-w-[220px]">
                      {link.sub.map((s) => (
                        <Link key={s.href} to={s.href}
                          className="block px-4 py-2.5 text-base text-warm-600 hover:bg-warm-50 hover:text-gold-500 transition-colors">
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.label} to={link.href}
                className={`text-base font-body transition-colors ${location.pathname === link.href ? 'text-gold-500 font-medium' : 'text-warm-600 hover:text-gold-500'}`}>
                {link.label}
              </Link>
            )
          )}
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold text-sm py-2.5 px-5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Agendar
          </a>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-warm-700" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></>
            }
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-warm-100 px-5 pb-6 pt-2">
          {NAV_LINKS.map((link) => (
            <div key={link.label}>
              <Link to={link.href} className="block py-3 text-warm-700 font-body border-b border-warm-50">
                {link.label}
              </Link>
              {link.sub?.map((s) => (
                <Link key={s.href} to={s.href}
                  className="block py-2.5 pl-4 text-base text-warm-500 border-b border-warm-50">
                  {s.label}
                </Link>
              ))}
            </div>
          ))}
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
            className="btn-gold w-full justify-center mt-4 text-sm">
            Agendar pelo WhatsApp
          </a>
        </div>
      )}
    </nav>
  )
}
