import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import Section from '../components/ui/Section.jsx'
import TitreSection from '../components/ui/TitreSection.jsx'

const couleurs = [
  { nom: 'blanc', hex: '#FFFFFF' },
  { nom: 'or', hex: '#C9A66B' },
  { nom: 'noir', hex: '#1C1B1A' },
  { nom: 'texte', hex: '#3D3D3D' },
  { nom: 'sable', hex: '#F2EDE7' },
]

function StyleGuide() {
  return (
    <div className="py-12">
      <Container>
        <h1 className="text-4xl tracking-titre">Style Guide</h1>
      </Container>

      {/* Couleurs */}
      <Section fond="blanc">
        <h2 className="text-2xl tracking-titre">Couleurs</h2>
        <div className="mt-6 flex flex-wrap gap-6">
          {couleurs.map((c) => (
            <div key={c.nom} className="flex flex-col items-center">
              <div
                className="h-20 w-20 rounded-full border border-noir/10 shadow-sm"
                style={{ backgroundColor: c.hex }}
              />
              <span className="mt-2 font-medium">{c.nom}</span>
              <span className="text-sm text-texte/70">{c.hex}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Typographies */}
      <Section fond="sable">
        <h2 className="text-2xl tracking-titre">Typographies</h2>
        <div className="mt-6 space-y-3">
          <h1 className="text-4xl tracking-titre">Titre H1 — Marcellus</h1>
          <h2 className="text-3xl tracking-titre">Titre H2 — Marcellus</h2>
          <h3 className="text-2xl tracking-titre">Titre H3 — Marcellus</h3>
          <p className="max-w-2xl">
            Paragraphe en Inter. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Ce texte illustre le corps de texte utilisé dans
            l'ensemble du projet, avec une lecture confortable et un contraste
            adapté.
          </p>
        </div>
      </Section>

      {/* TitreSection */}
      <Section fond="blanc">
        <h2 className="text-2xl tracking-titre">Composant TitreSection</h2>
        <div className="mt-8 space-y-12">
          <TitreSection
            surtitre="Notre savoir-faire"
            titre="Aligné à gauche"
            sousTitre="Un sous-titre optionnel qui décrit brièvement la section."
            align="gauche"
          />
          <TitreSection
            surtitre="Découvrir"
            titre="Aligné au centre"
            sousTitre="Version centrée avec filet décoratif or."
            align="centre"
          />
        </div>
      </Section>

      {/* Boutons */}
      <Section fond="sable">
        <h2 className="text-2xl tracking-titre">Boutons</h2>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button variant="primaire">Or plein</Button>
          <Button variant="secondaire">Contour noir</Button>
          <Button variant="texte">Lien texte</Button>
        </div>
        <div className="mt-8 max-w-xs">
          <p className="mb-2 text-sm text-texte/70">fullWidth :</p>
          <Button variant="primaire" fullWidth>
            Bouton pleine largeur
          </Button>
        </div>
      </Section>
    </div>
  )
}

export default StyleGuide
