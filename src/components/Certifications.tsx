import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import type { Profil } from '@/lib/profile'
import { RepereSection } from '@/components/RepereSection'

/** Le fichier d'un badge porte le slug de son nom : `Claude Code 101` → `claude-code-101.png`. */
function cheminBadge(nom: string): string {
  const slug = nom
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  const chemin = `/certifications/${slug}.png`
  if (!fs.existsSync(path.join(process.cwd(), 'public', chemin))) {
    throw new Error(`badge introuvable pour « ${nom} » : public${chemin}`)
  }
  return chemin
}

export function Certifications({ certifications }: { certifications: Profil['certifications'] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="border-t border-line py-(--espace-section)">
        <RepereSection numero="04" libelle="Preuves" />
        <h2 className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">Certifications</h2>
        <ul className="mt-7 grid gap-6 sm:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.lien} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src={cheminBadge(c.nom)}
                alt={`Badge « ${c.nom} », ${c.emetteur}, ${c.annee}`}
                width={900}
                height={613}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <div className="flex items-baseline justify-between gap-4 p-5">
                <div>
                  <h3 className="text-base font-medium">{c.nom}</h3>
                  <p className="mt-1 text-sm text-meta">
                    {c.emetteur} · {c.annee}
                  </p>
                </div>
                <a
                  href={c.lien}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm font-medium text-accent underline underline-offset-4"
                >
                  Vérifier<span className="sr-only"> « {c.nom} » (nouvel onglet)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
