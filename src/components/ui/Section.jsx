const FONDS = {
  blanc: 'bg-blanc text-texte',
  sable: 'bg-sable text-texte',
  noir: 'bg-noir text-blanc',
}

function Section({ fond = 'blanc', id, className = '', children }) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${FONDS[fond] ?? FONDS.blanc} ${className}`.trim()}
    >
      <div className="max-w-contenu mx-auto px-5 sm:px-8">{children}</div>
    </section>
  )
}

export default Section
