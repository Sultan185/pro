import { ArrowUpRight } from 'lucide-react'

/** The arrow that marks a link leaving the site. It points up and away from the text in both directions. */
export default function Out({ size = 16 }: { size?: number }) {
  return <ArrowUpRight size={size} aria-hidden="true" className="shrink-0 ar:-scale-x-100" />
}
