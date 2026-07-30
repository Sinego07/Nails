import { Link } from 'react-router-dom'
import IconInstagram from '../ui/IconInstagram.jsx'
import Logo from '../ui/Logo.jsx'
import { site } from '../../data/site.js'

function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="bg-noir text-blanc/80">
      <div className="max-w-contenu mx-auto px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Colonne 1 : logo */}
          <div>
            <Logo variante="clair" className="h-14 w-auto" />
            <p className="mt-4 text-sm">
              {site.metier} — {site.signature}
            </p>
          </div>

          {/* Colonne 2 : coordonnées */}
          <div>
            <h2 className="font-titre tracking-titre text-blanc">Coordonnées</h2>
            <address className="mt-4 space-y-2 text-sm not-italic">
              <p>
                <a
                  href={site.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-or focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2 focus-visible:ring-offset-noir"
                >
                  {site.adresseComplete}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${site.telephoneBrut}`}
                  className="transition-colors hover:text-or focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2 focus-visible:ring-offset-noir"
                >
                  {site.telephoneFormate}
                </a>
              </p>
              <p>{site.horaires}</p>
            </address>
          </div>

          {/* Colonne 3 : liens */}
          <div>
            <h2 className="font-titre tracking-titre text-blanc">Liens</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-or focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2 focus-visible:ring-offset-noir"
                >
                  <IconInstagram size={18} />
                  <span>Instagram {site.instagramHandle}</span>
                </a>
              </li>
              <li>
                <Link
                  to="/reservation"
                  className="transition-colors hover:text-or focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2 focus-visible:ring-offset-noir"
                >
                  Réserver en ligne
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-or focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2 focus-visible:ring-offset-noir"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/mentions-legales"
                  className="transition-colors hover:text-or focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2 focus-visible:ring-offset-noir"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre du bas */}
        <div className="mt-12 border-t border-blanc/10 pt-6 text-center text-xs text-blanc/60">
          © {annee} {site.nom} — Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}

export default Footer