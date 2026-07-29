import { Link } from 'react-router-dom'
import { Camera as Instagram } from 'lucide-react'
import logoClair from '../../assets/logo-clair.svg'
import { site } from '../../data/site.js'

function Footer() {
  return (
    <footer className="bg-noir text-blanc/80">
      <div className="max-w-contenu mx-auto px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Colonne 1 : logo */}
          <div>
            <img src={logoClair} alt={site.nom} className="h-10 w-auto" />
            <p className="mt-4 text-sm">
              {site.nom} — {site.metier}
            </p>
          </div>

          {/* Colonne 2 : coordonnées */}
          <div>
            <h3 className="font-titre tracking-titre text-blanc">Coordonnées</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>{site.adresseComplete}</li>
              <li>
                <a
                  href={`tel:${site.telephoneBrut}`}
                  className="transition-colors hover:text-or"
                >
                  {site.telephoneFormate}
                </a>
              </li>
              <li>{site.horaires}</li>
            </ul>
          </div>

          {/* Colonne 3 : liens */}
          <div>
            <h3 className="font-titre tracking-titre text-blanc">Liens</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-or"
                >
                  <Instagram size={18} />
                  <span>Instagram {site.instagramHandle}</span>
                </a>
              </li>
              <li>
                <Link to="/reservation" className="transition-colors hover:text-or">
                  Réserver en ligne
                </Link>
              </li>
              <li>
                <Link
                  to="/mentions-legales"
                  className="transition-colors hover:text-or"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre du bas */}
        <div className="mt-12 border-t border-blanc/10 pt-6 text-center text-xs text-blanc/60">
          © 2026 {site.nom} — Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}

export default Footer
