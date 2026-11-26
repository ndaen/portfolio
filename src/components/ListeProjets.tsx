import Image from 'next/image'
import Link from 'next/link'
import { ligneMeta } from '@/lib/meta'
import type { Projet } from '@/lib/projets'

/** Index `/projets` : une ligne par projet, vignette, titre et stack alignée à droite. */
export function ListeProjets({ projets }: { projets: Projet[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
      <h1 className="text-3xl font-medium tracking-[-0.02em] sm:text-4xl">Projets</h1>
      <ul className="mt-10 border-t border-line">
        {projets.map((p) => (
          <li key={p.slug} className="apparition border-b border-line last:border-b-0">
            <Link
              href={`/projets/${p.slug}`}
              className="group grid grid-cols-[48px_1fr] items-center gap-x-4 gap-y-2 py-5 md:grid-cols-[48px_1fr_minmax(0,18rem)]"
            >
              {p.icone ? (
                <Image src={p.icone} alt="" width={48} height={48} className="rounded-xl ring-1 ring-line" />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-12 items-center justify-center rounded-xl bg-surface text-lg font-medium text-muted ring-1 ring-line"
                >
                  {p.titre.charAt(0)}
                </span>
              )}
              <div>
                <h2 className="text-lg font-medium group-hover:text-accent">{p.titre}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.resume}</p>
              </div>
              <p className="col-start-2 font-mono text-xs leading-relaxed text-meta md:col-start-3 md:text-right">
                {ligneMeta(p.stack)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
