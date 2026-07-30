import logoFonce from '../../assets/logo.svg'
import logoClair from '../../assets/logo-clair.svg'
import { site } from '../../data/site.js'

function Logo({ variante = 'fonce', className = 'h-9 w-auto md:h-12' }) {
  const src = variante === 'clair' ? logoClair : logoFonce

  return (
    <img
      src={src}
      alt={`${site.nom} — ${site.baseline}`}
      className={className}
      width="280"
      height="100"
    />
  )
}

export default Logo