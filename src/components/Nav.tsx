import Link from 'next/link'

const liens = [
  { href: '/projets', label: 'Projets' },
  { href: '/#parcours', label: 'Parcours' },
]

/** Disponibilité en statut discret : le citron reste au bouton principal du hero. */
function Statut({ className, children }: { className: string; children: string }) {
  return (
    <span className={`${className} items-center gap-2 text-sm text-muted`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
      {children}
    </span>
  )
}

export function Nav({ disponibilite }: { disponibilite: string }) {
  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-4 py-3 sm:h-16 sm:flex-nowrap sm:py-0 sm:px-6">
      <div className="flex w-full items-center justify-between sm:w-auto sm:contents">
        <Link href="/" className="text-base font-medium text-text">
          Noah Daën
        </Link>
        <nav aria-label="Navigation principale" className="flex items-center gap-5">
          {liens.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-muted hover:text-text">
              {l.label}
            </Link>
          ))}
          {/* Fichier statique : une ancre simple, pas de préchargement par next/link. */}
          <a href="/cv.pdf" className="text-sm text-muted hover:text-text">
            CV
          </a>
          <Statut className="hidden sm:flex">{disponibilite}</Statut>
        </nav>
      </div>
      <Statut className="flex sm:hidden">{disponibilite}</Statut>
    </header>
  )
}
