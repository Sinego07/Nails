function TitreSection({ surtitre, titre, sousTitre, align = 'gauche' }) {
  const alignement =
    align === 'centre' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col ${alignement}`}>
      {surtitre && (
        <>
          <span className="text-sm uppercase tracking-titre text-or">
            {surtitre}
          </span>
          <span
            className={`mt-2 block h-px w-12 bg-or ${
              align === 'centre' ? 'mx-auto' : ''
            }`}
          />
        </>
      )}
      <h2 className="mt-4 text-3xl md:text-4xl font-titre tracking-titre text-noir">
        {titre}
      </h2>
      {sousTitre && (
        <p className={`mt-4 max-w-2xl text-texte ${align === 'centre' ? 'mx-auto' : ''}`}>
          {sousTitre}
        </p>
      )}
    </div>
  )
}

export default TitreSection
