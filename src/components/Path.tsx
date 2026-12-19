import { CERTIFICATES, CREDENTIALS } from '../content'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import { useI18n } from '../i18n'



export default function Path() {
  const { lang, t } = useI18n()
  const monthYear = (value: string) =>
    new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(`${value}-01T00:00:00Z`),
    )

  return (
    <section id="path" className="border-t border-line px-6 py-20 md:px-10 md:py-32">
      <Reveal>
        <SectionLabel meta={t.path.meta}>{t.nav.path}</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-8 font-display text-4xl leading-[0.95] font-bold tracking-tight uppercase md:text-6xl">
          {t.path.title}<span className="text-accent">.</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-16 md:mt-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <Reveal>
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-mute">
              {t.path.education}
            </h3>
          </Reveal>
          {t.path.entries.map((entry, i) => (
            <Reveal key={entry.place} delay={i * 0.08}>
              <div className="mt-8 border-l-2 border-accent pl-6">
                <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-mute">
                  {entry.period}
                </p>
                <p className="mt-2 font-display text-2xl leading-tight font-bold tracking-tight uppercase md:text-3xl">
                  {entry.place}
                </p>
                <p className="mt-2 text-sm text-mute">{entry.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <Reveal>
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-mute">
              {t.path.certifications}
            </h3>
          </Reveal>
          {CREDENTIALS.map((credential, i) => (
            <Reveal key={credential.code} delay={i * 0.08}>
              <a
                href={credential.url}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 block border border-ink px-5 py-5 transition-colors hover:bg-ink hover:text-ground md:px-6"
              >
                <span className="flex items-baseline justify-between gap-4 font-mono text-[11px] tracking-[0.15em] uppercase">
                  <span className="text-accent">{credential.code}</span>
                  <span lang="en" className="text-mute transition-colors group-hover:text-ground/70">{credential.issuer}</span>
                </span>
                <span lang="en" className="mt-3 block font-display text-2xl leading-tight font-bold tracking-tight uppercase">
                  {credential.name}
                </span>
                <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.12em] uppercase text-mute transition-colors group-hover:text-ground/70">
                  <span>
                    {t.path.credentialValid}: {monthYear(credential.issued)} — {monthYear(credential.expires)}
                  </span>
                  <span className="text-ink transition-colors group-hover:text-ground">
                    {t.path.credentialVerify} <span aria-hidden="true">↗</span>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}

          <Reveal>
            <h3 className="mt-14 font-mono text-xs tracking-[0.2em] uppercase text-mute">
              {t.path.certificates}
            </h3>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="mt-8">
              {CERTIFICATES.map(([name, issuer]) => (
                <li
                  key={`${issuer}-${name}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3"
                >
                  <span className="text-sm">{name}</span>
                  <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-mute">
                    {issuer}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
