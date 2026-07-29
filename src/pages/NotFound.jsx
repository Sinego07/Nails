import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'

function NotFound() {
  return (
    <Section fond="blanc">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-titre tracking-titre text-noir">
          404 — Page introuvable
        </h1>
        <p className="mt-4 text-texte">
          La page que vous recherchez n'existe pas.
        </p>
        <div className="mt-8 flex justify-center">
          <Button as="link" to="/" variant="primaire">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    </Section>
  )
}

export default NotFound
