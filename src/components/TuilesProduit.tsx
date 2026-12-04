import Image from 'next/image'
import Link from 'next/link'
import { ligneMeta } from '@/lib/meta'
import type { Projet } from '@/lib/projets'

export function TuilesProduit({ projets }: { projets: Projet[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h2 className="sr-only">Mes applications</h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {projets.map((p) => (
          <li key={p.slug} className="apparition h-full">
            <Link
              href={`/projets/${p.slug}`}
              className="block h-full rounded-2xl border border-line bg-surface p-5 transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
            >
              {p.icone && (
                <Image src={p.icone} alt="" width={48} height={48} className="rounded-xl ring-1 ring-line" />
              )}
              <h3 className="mt-4 text-base font-medium">{p.titre}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.resume}</p>
              <p className="mt-3 font-mono text-xs leading-relaxed text-meta">
                {ligneMeta([...p.stack, p.etat])}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
