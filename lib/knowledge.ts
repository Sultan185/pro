import { asset, education, experience, languages, profile, projects, proof, skills } from './data'

/** The part of an experience line before ": ", which names a product or a client. */
const subject = (line: string) => {
  const at = line.indexOf(': ')
  return at > 0 && at <= 40 ? line.slice(0, at) : ''
}

/**
 * Everything the assistant is allowed to know, published as /profile.json.
 *
 * It is built from the same data as the page, so the assistant can never say more than the site
 * does. The facts are in English to keep the prompt short; the model answers in the visitor's
 * language, and `arabicNames` gives it the names the Arabic page uses.
 *
 * The `id` of a project or a job is the same value as its data-ctx attribute on the page: that is
 * how the worker knows what "this project" means (see assistant/worker.js).
 */
export function buildKnowledge() {
  const arabicNames: Record<string, string> = { [profile.name.en]: profile.name.ar }
  for (const job of experience) {
    job.bullets.en.forEach((line, i) => {
      const en = subject(line)
      const ar = subject(job.bullets.ar[i] ?? '')
      if (en && ar && en !== ar) arabicNames[en] = ar
    })
  }

  return {
    person: {
      name: profile.name.en,
      role: profile.role.en,
      location: profile.location.en,
      availability: profile.availability.en,
      summary: profile.intro.en,
      currentJob: `${profile.now.title.en}, ${profile.now.since.en}`,
    },
    contact: {
      email: profile.email,
      phone: profile.phone,
      whatsapp: profile.whatsapp,
      linkedin: profile.linkedin,
      github: profile.github,
      website: new URL(asset('/'), profile.siteUrl).href,
    },
    numbers: proof.map((item) => `${item.value.en} ${item.label.en}`),
    projects: projects.map((p) => ({
      id: `project:${p.slug}`,
      name: p.name,
      what: p.summary.en,
      context: p.context.en,
      contribution: p.points?.en,
      stack: p.stack,
      url: p.url,
    })),
    experience: experience.map((job) => ({
      id: `job:${job.id}`,
      role: job.role.en,
      company: job.company.en,
      period: job.period.en,
      terms: job.meta.en,
      note: job.note?.en,
      work: job.bullets.en,
    })),
    skills: skills.map((group) => ({ area: group.title.en, items: group.items.en })),
    education: education.map((e) => ({ title: e.title.en, school: e.org.en, period: e.period.en, note: e.note?.en })),
    languages: languages.map((l) => `${l.name.en}: ${l.level.en}`),
    arabicNames,
  }
}
