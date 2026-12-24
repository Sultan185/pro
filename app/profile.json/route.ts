import { buildKnowledge } from '@/lib/knowledge'

// Written once at build time as /profile.json. The assistant's worker reads it, so the site
// stays the only place where facts are edited.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(buildKnowledge())
}
