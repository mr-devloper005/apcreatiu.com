import { siteContent } from '@/config/site.content'

/**
 * Sidebar / footer note for the CNET Insider newsletter.
 * Copy and the mailto target live in `siteContent.partnerNote` so the text can be
 * changed without touching markup.
 */
export function PartnerNote() {
  const copy = siteContent.partnerNote

  return (
    <section
      aria-label={`${copy.brand} newsletter`}
      className="border-t border-neutral-200/90 bg-neutral-50"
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
