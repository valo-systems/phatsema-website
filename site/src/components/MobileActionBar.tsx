import { Link } from 'react-router-dom'
import { MessageCircle, Phone, FileText } from 'lucide-react'
import { COMPANY } from '../data/site'

/**
 * Fixed bottom action bar, below 1024px.
 *
 * This is the single highest-impact conversion element in the design.
 * The audit found the previous site had a broken primary CTA on every
 * page, zero tel: links, and no mobile contact affordance at all: so a
 * mobile visitor at the moment of intent had nowhere to go.
 *
 * Three equal targets, each ≥56px tall, respecting safe-area insets.
 */
export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/97 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-3">
        <a
          href={COMPANY.phoneHref}
          className="flex min-h-[60px] flex-col items-center justify-center gap-1 border-r border-white/10 text-white transition-colors active:bg-white/10"
        >
          <Phone className="h-5 w-5 text-brand-400" aria-hidden="true" />
          <span className="text-micro font-semibold">Call</span>
        </a>

        <a
          href={COMPANY.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[60px] flex-col items-center justify-center gap-1 border-r border-white/10 text-white transition-colors active:bg-white/10"
        >
          <MessageCircle className="h-5 w-5 text-brand-400" aria-hidden="true" />
          <span className="text-micro font-semibold">WhatsApp</span>
        </a>

        <Link
          to="/quote"
          className="flex min-h-[60px] flex-col items-center justify-center gap-1 bg-amber-500 text-ink-950 transition-colors active:bg-amber-600"
        >
          <FileText className="h-5 w-5" aria-hidden="true" />
          <span className="text-micro font-bold">Get a Quote</span>
        </Link>
      </div>
    </div>
  )
}
