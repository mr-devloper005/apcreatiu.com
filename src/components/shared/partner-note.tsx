import { siteContent } from '@/config/site.content'

type PartnerNoteVariant = 'band' | 'card'

/**
 * CNET Insider newsletter note.
 *
 * - `band` renders a full-width strip (used inside the global footer).
 * - `card` renders a sidebar card that matches the surrounding `bg-card` panels.
 *
 * Copy and the mailto target live in `siteContent.partnerNote` so the text can be
 * changed without touching markup.
 */
export function PartnerNote({ variant = 'band' }: { variant?: PartnerNoteVariant } = {}) {
  const copy = siteContent.partnerNote

  if (variant === 'card') {
    return (
      <aside
        aria-label={`${copy.brand} newsletter`}
        className="rounded-2xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold text-foreground">{copy.highlight}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {copy.before}
          <strong className="font-semibold text-foreground">{copy.highlight}</strong>
          {copy.after}
          <a
            href={`mailto:${copy.email}`}
            className="break-all font-medium text-foreground underline underline-offset-2 hover:no-underline"
          >
            {copy.linkLabel}
          </a>
          .
        </p>
      </aside>
    )
  }

  return (
    <section
      aria-label={`${copy.brand} newsletter`}
      className="border-b border-neutral-200/90 bg-neutral-50"
    >
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-10">
        <p className="max-w-3xl text-sm leading-relaxed text-neutral-600">
          {copy.before}
          <strong className="font-semibold text-neutral-950">{copy.highlight}</strong>
          {copy.after}
          <a
            href={`mailto:${copy.email}`}
            className="font-medium text-neutral-950 underline underline-offset-2 transition hover:text-neutral-600"
          >
            {copy.linkLabel}
          </a>
          .
        </p>
      </div>
    </section>
  )
}
