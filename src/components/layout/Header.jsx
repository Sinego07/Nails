import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Logo from '../ui/Logo.jsx'
import { navLinks, site } from '../../data/site.js'

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const boutonBurgerRef = useRef(null)
  const boutonFermerRef = useRef(null)
  const panneauRef = useRef(null)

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

  // Échap pour fermer + focus trap dans le panneau
  useEffect(() => {
    if (!open) return

    boutonFermerRef.current?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }

      if (e.key !== 'Tab') return

      const panneau = panneauRef.current
      if (!panneau) return

      const focusables = panneau.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (focusables.length === 0) return

      const premier = focusables[0]
      const dernier = focusables[focusables.length - 1]

      if (e.shiftKey && document.activeElement === premier) {
        e.preventDefault()
        dernier.focus()
      } else if (!e.shiftKey && document.activeElement === dernier) {
        e.preventDefault()
        premier.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const fermerMenu = () => {
    setOpen(false)
    boutonBurgerRef.current?.focus()
  }

  const linkClass = ({ isActive }) =>
    `text-sm uppercase tracking-titre font-medium transition-colors hover:text-or ${
      isActive ? 'text-or' : 'text-noir'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-sable bg-blanc/95 backdrop-blur-sm">
      <div className="max-w-contenu mx-auto flex h-16 items-center justify-between px-5 sm:px-8 md:h-20">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2"
          aria-label={`${site.nom} — retour à l'accueil`}
        >
          <Logo variante="fonce" className="h-9 w-auto md:h-12" />
        </Link>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={linkClass}
            >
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
        <div className="flex items-center gap-2 md:hidden">
          <Button
            as="link"
            to="/reservation"
            variant="primaire"
            className="min-h-[44px] px-4 py-2 text-sm"
          >
            Réserver
          </Button>
          <button
            ref={boutonBurgerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-noir focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2"
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Panneau plein écran mobile */}
      {open && (
        <div
          id="menu-mobile"
          ref={panneauRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 flex flex-col bg-blanc md:hidden"
        >
          <div className="flex h-16 items-center justify-between px-5">
            <Link
              to="/"
              className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2"
              aria-label={`${site.nom} — retour à l'accueil`}
            >
              <Logo variante="fonce" className="h-9 w-auto" />
            </Link>
            <button
              ref={boutonFermerRef}
              type="button"
              onClick={fermerMenu}
              aria-label="Fermer le menu"
              className="inline-flex h-11 w-11 items-center justify-center text-noir focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2"
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <nav
            className="flex flex-1 flex-col items-center justify-center gap-8"
            aria-label="Navigation principale mobile"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-2xl font-titre tracking-titre transition-colors hover:text-or focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2 ${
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