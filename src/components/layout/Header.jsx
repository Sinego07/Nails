import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Button from '../ui/Button.jsx'
import logo from '../../assets/logo.svg'
import { navLinks, site } from '../../data/site.js'

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Fermer le menu au changement de route
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Bloquer le scroll du body quand le menu est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const linkClass = ({ isActive }) =>
    `text-sm uppercase tracking-titre font-medium transition-colors hover:text-or ${
      isActive ? 'text-or' : 'text-noir'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-sable bg-blanc/95 backdrop-blur-sm">
      <div className="max-w-contenu mx-auto flex h-16 items-center justify-between px-5 sm:px-8 md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center" aria-label={site.nom}>
          <img src={logo} alt={site.nom} className="h-10 w-auto" />
        </Link>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions desktop */}
        <div className="hidden md:block">
          <Button as="link" to="/reservation" variant="primaire">
            Réserver en ligne
          </Button>
        </div>

        {/* Actions mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <Button
            as="link"
            to="/reservation"
            variant="primaire"
            className="px-4 py-2 text-xs"
          >
            Réserver
          </Button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center text-noir focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Panneau plein écran mobile */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-blanc md:hidden">
          <div className="flex h-16 items-center justify-between px-5">
            <Link to="/" className="flex items-center" aria-label={site.nom}>
              <img src={logo} alt={site.nom} className="h-10 w-auto" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer le menu"
              className="inline-flex h-11 w-11 items-center justify-center text-noir focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col items-center justify-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-2xl font-titre tracking-titre transition-colors hover:text-or ${
                    isActive ? 'text-or' : 'text-noir'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button as="link" to="/reservation" variant="primaire" className="mt-4">
              Réserver en ligne
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
