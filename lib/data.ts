import type { Text } from './locale'

/** Public files live under the base path on GitHub Pages and at the root elsewhere. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`

// Facts about the person and the work. They follow the CV: when the CV changes, change them here.
// Anything a visitor reads is an { ar, en } pair. Product, company and technology names stay in
// Latin script in both languages.

export const profile = {
  name: { ar: 'محمد أشرف سلطان', en: 'Mohamed Ashraf Sultan' } as Text,
  shortName: { ar: 'محمد سلطان', en: 'Mohamed Sultan' } as Text,
  role: { ar: 'مطوّر Full-Stack', en: 'Full-Stack Developer' } as Text,
  location: { ar: 'القاهرة، مصر', en: 'Cairo, Egypt' } as Text,
  availability: { ar: 'متاح لفرص عمل عن بُعد', en: 'Open to remote roles' } as Text,
  headline: {
    ar: ['أبني منتجات SaaS', 'وأشغّلها في الإنتاج.'],
    en: ['I build SaaS products', 'and run them in production.'],
  } as Text<[string, string]>,
  intro: {
    ar: 'أكثر من 3 سنوات مع Laravel و React، من مخطط قاعدة البيانات إلى الواجهة: أنظمة متعددة المستأجرين، REST APIs، وربط بوابات الدفع.',
    en: '3+ years with Laravel and React, from database schema to deployed UI: multi-tenant systems, REST APIs and payment integrations.',
  } as Text,
  /** The current job, shown in the hero. */
  now: {
    title: { ar: 'مهندس Full-Stack في GrowthStack', en: 'Full-Stack Engineer at GrowthStack' } as Text,
    since: { ar: 'منذ مارس 2026', en: 'since March 2026' } as Text,
    products: ['azz', 'collectly'],
  },
  email: 'mohamedsoltan1852@gmail.com',
  phone: '+20 10 9979 3552',
  phoneHref: 'tel:+201099793552',
  whatsapp: 'https://wa.me/201099793552',
  github: 'https://github.com/Sultan185',
  linkedin: 'https://linkedin.com/in/mohamed-sultan-dev',
  // The Arabic file is printed from cv/cv-ar.html (python3 cv/build.py).
  cv: { ar: asset('/Mohamed_Ashraf_Sultan_CV_AR.pdf'), en: asset('/Mohamed_Ashraf_Sultan_CV.pdf') } as Text,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mohamed-sultan.mohamedsoltan1852.workers.dev',
  // Made from profile.jpeg: magick profile.jpeg -resize 640x640 -quality 80 profile-640.webp (and 160).
  photo: { small: asset('/profile-160.webp'), large: asset('/profile-640.webp') },
}

/**
 * Numbers shown under the hero. Arabic writes the plus sign first (+3), English last (3+).
 * Each value is printed left to right exactly as written here.
 */
export const proof: { value: Text; label: Text }[] = [
  { value: { ar: '+3', en: '3+' }, label: { ar: 'سنوات خبرة في أنظمة تعمل فعليًا', en: 'years shipping production code' } },
  { value: { ar: '+1,000', en: '1,000+' }, label: { ar: 'متجر نشط يعمل عليه Azz', en: 'live stores running Azz' } },
  { value: { ar: '35%', en: '35%' }, label: { ar: 'استجابة أسرع للـ API', en: 'faster API responses' } },
  { value: { ar: '40%', en: '40%' }, label: { ar: 'زمن أقل للاستعلامات', en: 'lower query latency' } },
]

export type Project = {
  slug: string
  name: string
  /** What the product is, in one line. */
  summary: Text
  /** Who it was built for and when. */
  context: Text
  /** What I did. Two short lines at most; featured projects only. */
  points?: Text<string[]>
  stack: string[]
  url: string
  /** The address as shown on the link. */
  host: string
  /** 1200×750 screenshot in public/projects. A 480×300 copy with the same name sits in projects/thumbs. */
  image: string
  /** Featured projects get the large screenshot and the points; the rest are listed with a thumbnail. */
  featured?: boolean
}

/** The small copy of a project screenshot, used in the list of other work. */
export const thumbOf = (project: Project) => project.image.replace('/projects/', '/projects/thumbs/')

export const projects: Project[] = [
  {
    slug: 'azz',
    name: 'Azz',
    summary: {
      ar: 'تطبيق سلة يحوّل تقييمات العملاء إلى إثبات اجتماعي داخل واجهة المتجر.',
      en: 'A Salla app that turns customer reviews into social proof on the storefront.',
    },
    context: { ar: 'بنيته وأطلقته في GrowthStack عام 2026، وأتولى إصداراته وصيانته.', en: 'Built and launched at GrowthStack in 2026. I own its releases and maintenance.' },
    points: {
      ar: ['عناصر لحظية في واجهة المتجر بلا أي إزاحة في تخطيط الصفحة', 'معالجة غير متزامنة للوسائط على AWS S3، و Webhooks مؤمّنة لا تتكرر أحداثها'],
      en: ['Real-time storefront widgets with no layout shift', 'Asynchronous media pipeline on AWS S3, with secured webhooks that never double-fire'],
    },
    stack: ['Laravel', 'Inertia.js', 'React', 'Salla APIs', 'AWS S3'],
    url: 'https://useazz.com/',
    host: 'useazz.com',
    image: asset('/projects/azz.webp'),
    featured: true,
  },
  {
    slug: 'collectly',
    name: 'Collectly',
    summary: {
      ar: 'تطبيق سلة لتشغيل طلبات الاستلام من الفرع، من وصول الطلب حتى تسليمه.',
      en: 'A Salla app that runs store-pickup orders, from the moment an order arrives until it is handed over.',
    },
    context: { ar: 'بنيته في GrowthStack عام 2026، بـ Laravel في الخلفية و React في الواجهة.', en: 'Built at GrowthStack in 2026, with a Laravel backend and a React frontend.' },
    stack: ['Laravel', 'React', 'Salla APIs'],
    url: 'https://usecollectly.com/',
    host: 'usecollectly.com',
    image: asset('/projects/collectly.webp'),
    featured: true,
  },
  {
    slug: 'gdawel',
    name: 'Gdawel',
    summary: {
      ar: 'نظام ERP سحابي متعدد المستأجرين مع فوترة إلكترونية متوافقة مع ZATCA.',
      en: 'A multi-tenant cloud ERP with ZATCA-compliant e-invoicing.',
    },
    context: { ar: 'عملت عليه طوال فترتي في Hash Studio، من 2024 إلى 2026.', en: 'Worked on it throughout my time at Hash Studio, 2024 to 2026.' },
    points: {
      ar: ['الفوترة الإلكترونية (ZATCA) وعزل بيانات كل حساب', 'الدفع المقسّم عبر MyFatoorah و Tabby و Tamara'],
      en: ['ZATCA e-invoicing and data isolation between accounts', 'Split payments through MyFatoorah, Tabby and Tamara'],
    },
    stack: ['Laravel', 'Vue.js', 'MySQL'],
    url: 'https://gdawel.app/',
    host: 'gdawel.app',
    image: asset('/projects/gdawel.webp'),
    featured: true,
  },
  {
    slug: 'filein',
    name: 'Filein',
    summary: {
      ar: 'منصة SaaS لأرشفة مستندات الشركات مع بحث داخل المستندات الممسوحة ضوئيًا.',
      en: 'A document archiving SaaS for companies, with search inside scanned documents.',
    },
    context: { ar: 'بنيته بعقد مع المنصة الرقمية في السعودية، من 2025 إلى 2026.', en: 'Built on contract for Al-Mansa Al-Raqmeya in Saudi Arabia, 2025 to 2026.' },
    points: {
      ar: ['صلاحيات وصول وسجل تدقيق لكل عملية', 'تخزين مشفّر وبحث OCR'],
      en: ['Access control and an audit log of every operation', 'Encrypted storage and OCR search'],
    },
    stack: ['Laravel', 'AWS S3', 'OCR'],
    url: 'https://filein.cloud/',
    host: 'filein.cloud',
    image: asset('/projects/filein.webp'),
    featured: true,
  },
  {
    slug: 'basma',
    name: 'Basma HR',
    summary: {
      ar: 'موارد بشرية للمؤسسات: قاعدة بيانات مستقلة لكل حساب، و REST API لتطبيقي iOS و Android.',
      en: 'Enterprise HR: a dedicated database per account and the REST API behind the iOS and Android apps.',
    },
    context: { ar: 'Hash Studio', en: 'Hash Studio' },
    stack: ['Laravel', 'MySQL', 'REST API'],
    url: 'https://pasma.hashstudio.dev',
    host: 'pasma.hashstudio.dev',
    image: asset('/projects/basma.webp'),
  },
  {
    slug: 'ansheta',
    name: 'Ansheta',
    summary: {
      ar: 'منصة صفّية تفاعلية: أنشطة ومسابقات فرق يديرها المعلّم وينضم إليها الطلاب برابط.',
      en: 'An interactive classroom platform: activities and team competitions that students join by link.',
    },
    context: { ar: 'تقنيات التعليم', en: 'EdTech' },
    stack: ['Laravel', 'Inertia.js', 'React', 'Zid'],
    url: 'https://anshetaapp.com/',
    host: 'anshetaapp.com',
    image: asset('/projects/ansheta.webp'),
  },
  {
    slug: 'mediflow',
    name: 'MediFlow Clinics',
    summary: {
      ar: 'حجز إلكتروني وإدارة عيادات: مواعيد لحظية، وصفات وفواتير، وإشعارات واتساب.',
      en: 'Online booking and clinic management: live slots, prescriptions, invoices and WhatsApp notifications.',
    },
    context: { ar: 'الرعاية الصحية', en: 'Healthcare' },
    stack: ['Laravel', 'Inertia.js', 'React', 'WhatsApp API'],
    url: 'https://clinic.namowsecure.com/',
    host: 'clinic.namowsecure.com',
    image: asset('/projects/clinic.webp'),
  },
  {
    slug: 'nabil',
    name: 'Nabil.im',
    summary: {
      ar: 'موقع شخصي ثنائي اللغة يديره صاحبه من لوحة Filament دون أن يلمس الكود.',
      en: 'A bilingual personal site its owner runs from a Filament dashboard, without touching code.',
    },
    context: { ar: 'موقع ولوحة محتوى', en: 'Site and content dashboard' },
    stack: ['Laravel', 'Filament', 'Livewire'],
    url: 'https://nabil.im/',
    host: 'nabil.im',
    image: asset('/projects/nabil.webp'),
  },
  {
    slug: 'parfum',
    name: 'Parfum',
    summary: {
      ar: 'متجر عطور بصفحة دفع واحدة، مع Tabby و Tamara للدفع بالتقسيط.',
      en: 'A perfume store with a single-page checkout and Tabby and Tamara split payments.',
    },
    context: { ar: 'تجارة إلكترونية', en: 'E-commerce' },
    stack: ['Laravel', 'Inertia.js', 'React'],
    url: 'https://parfum.sa/',
    host: 'parfum.sa',
    image: asset('/projects/parfum.webp'),
  },
  {
    slug: '2me',
    name: '2ME Sport',
    summary: {
      ar: 'متجر مستلزمات رياضية: واجهة متجر وكتالوج وإدارة طلبات ومخزون.',
      en: 'A sports retailer: storefront, catalogue, orders and inventory.',
    },
    context: { ar: 'تجارة إلكترونية', en: 'E-commerce' },
    stack: ['Laravel', 'MySQL', 'JavaScript'],
    url: 'https://2me.com.eg/',
    host: '2me.com.eg',
    image: asset('/projects/2me.webp'),
  },
]

export type Job = {
  id: string
  role: Text
  company: Text
  url?: string
  period: Text
  meta: Text
  note?: Text
  current?: boolean
  bullets: Text<string[]>
}

export const experience: Job[] = [
  {
    id: 'growthstack',
    role: { ar: 'مهندس Full-Stack', en: 'Full-Stack Engineer' },
    company: { ar: 'GrowthStack', en: 'GrowthStack' },
    period: { ar: 'مارس 2026 – الآن', en: 'Mar 2026 – Present' },
    meta: { ar: 'دوام كامل، عن بُعد', en: 'Full-time, remote' },
    current: true,
    bullets: {
      ar: [
        'Azz: بنيت تطبيق سلة متعدد المستأجرين (Laravel و Inertia.js و React) حتى الإطلاق، وأتولى إصداراته وصيانته.',
        'عناصر لحظية في واجهة المتجر بلا إزاحة في التخطيط، ومعالجة غير متزامنة للوسائط على AWS S3.',
        'Collectly: بنيت تطبيق سلة للاستلام من الفرع بـ Laravel و React.',
      ],
      en: [
        'Azz: built a multi-tenant Salla app (Laravel, Inertia.js, React), took it through launch, and own its releases and maintenance.',
        'Real-time storefront widgets with no layout shift, and an asynchronous media pipeline on AWS S3.',
        'Collectly: built this Salla store-pickup app with Laravel and React.',
      ],
    },
  },
  {
    id: 'hash-studio',
    role: { ar: 'مطوّر Full-Stack', en: 'Full-Stack Developer' },
    company: { ar: 'Hash Studio Inc.', en: 'Hash Studio Inc.' },
    url: 'https://hashstudio.com/',
    period: { ar: 'سبتمبر 2024 – يناير 2026', en: 'Sep 2024 – Jan 2026' },
    meta: { ar: 'دوام كامل، من المقر، مصر', en: 'Full-time, onsite, Egypt' },
    note: {
      ar: 'سبقها تدريب في تطوير Backend بالشركة نفسها (سبتمبر 2023 – يناير 2024).',
      en: 'Previously Backend Development Intern here (Sep 2023 – Jan 2024).',
    },
    bullets: {
      ar: [
        'Gdawel: نظام ERP سحابي متعدد المستأجرين (Laravel و Vue.js): فوترة ZATCA، عزل البيانات، والدفع المقسّم.',
        'Basma HR: قاعدة بيانات مستقلة لكل حساب مؤسسي، و REST API لتطبيقي iOS و Android.',
        'لوحات إدارية بـ Filament و Livewire خفّضت عبء الإعدادات الداخلية 30%.',
      ],
      en: [
        'Gdawel: multi-tenant cloud ERP (Laravel, Vue.js) covering ZATCA e-invoicing, data isolation and split payments.',
        'Basma HR: a dedicated database per enterprise account and the REST API used by the iOS and Android apps.',
        'Admin portals with Filament and Livewire that cut internal configuration overhead by 30%.',
      ],
    },
  },
  {
    id: 'contract',
    role: { ar: 'مطوّر متعاقد', en: 'Contract Developer' },
    company: { ar: 'السعودية وتركيا', en: 'Saudi Arabia and Turkey' },
    period: { ar: 'سبتمبر 2024 – فبراير 2026', en: 'Sep 2024 – Feb 2026' },
    meta: { ar: 'دوام جزئي بجانب الوظيفة، عن بُعد', en: 'Part-time alongside the full-time role, remote' },
    bullets: {
      ar: [
        'المنصة الرقمية (السعودية): زمن استجابة الـ API أسرع 35%، وزمن الاستعلامات أقل 40% على أنظمة حيّة عالية الحركة.',
        'Filein: منصة أرشفة مستندات بصلاحيات وصول وتخزين مشفّر وسجل تدقيق وبحث OCR.',
        'ACWAD (تركيا): REST APIs بتبادل بيانات مشفّر لعملاء في أكثر من دولة.',
      ],
      en: [
        'Al-Mansa Al-Raqmeya (Saudi Arabia): API responses 35% faster and query latency 40% lower on high-traffic live systems.',
        'Filein: document archiving SaaS with access control, encrypted storage, an audit log and OCR search.',
        'ACWAD (Turkey): REST APIs with encrypted data exchange for cross-border clients.',
      ],
    },
  },
  {
    id: 'pure-soft',
    role: { ar: 'متدرب تطوير Backend', en: 'Backend Development Intern' },
    company: { ar: 'Pure Soft', en: 'Pure Soft' },
    period: { ar: 'أبريل 2023 – أغسطس 2023', en: 'Apr 2023 – Aug 2023' },
    meta: { ar: 'مصر', en: 'Egypt' },
    bullets: {
      ar: ['أعدت هيكلة مخططات قواعد بيانات قديمة وعالجت اختناقات الأداء في تطبيقات Laravel.'],
      en: ['Refactored legacy database schemas and fixed performance bottlenecks in Laravel applications.'],
    },
  },
]

export const skills: { id: string; title: Text; items: Text<string[]> }[] = [
  {
    id: 'backend',
    title: { ar: 'الأنظمة الخلفية', en: 'Backend' },
    items: {
      ar: ['PHP', 'Laravel', 'CodeIgniter', 'Livewire', 'Filament', 'REST APIs', 'Queues', 'Webhooks', 'PHPUnit', 'Pest'],
      en: ['PHP', 'Laravel', 'CodeIgniter', 'Livewire', 'Filament', 'REST APIs', 'Queues', 'Webhooks', 'PHPUnit', 'Pest'],
    },
  },
  {
    id: 'frontend',
    title: { ar: 'الواجهات والجوال', en: 'Frontend and mobile' },
    items: {
      ar: ['React', 'React Native', 'Inertia.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
      en: ['React', 'React Native', 'Inertia.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    },
  },
  {
    id: 'databases',
    title: { ar: 'قواعد البيانات', en: 'Databases' },
    items: {
      ar: ['MySQL', 'PostgreSQL', 'Redis', 'الفهرسة وضبط الاستعلامات', 'معمارية متعددة المستأجرين'],
      en: ['MySQL', 'PostgreSQL', 'Redis', 'Indexing and query tuning', 'Multi-tenant architecture'],
    },
  },
  {
    id: 'devops',
    title: { ar: 'التشغيل والنشر', en: 'DevOps' },
    items: {
      ar: ['Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'AWS (EC2, S3)', 'Linux', 'Git'],
      en: ['Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'AWS (EC2, S3)', 'Linux', 'Git'],
    },
  },
  {
    id: 'integrations',
    title: { ar: 'التكاملات', en: 'Integrations' },
    items: {
      ar: ['MyFatoorah', 'Tabby', 'Tamara', 'فوترة ZATCA', 'WhatsApp API', 'Salla', 'Zid', 'Shopify', 'Meta APIs', 'TikTok APIs'],
      en: ['MyFatoorah', 'Tabby', 'Tamara', 'ZATCA e-invoicing', 'WhatsApp API', 'Salla', 'Zid', 'Shopify', 'Meta APIs', 'TikTok APIs'],
    },
  },
]

export const education: { title: Text; org: Text; period: Text; note?: Text }[] = [
  {
    title: { ar: 'بكالوريوس علوم الحاسب', en: 'B.Sc. in Computer Science' },
    org: { ar: 'جامعة المنوفية، كلية الحاسبات والمعلومات', en: 'Menoufia University, Faculty of Computers and Information' },
    period: { ar: '2020 – 2024', en: '2020 – 2024' },
    note: { ar: 'التقدير: جيد جدًا', en: 'Grade: Very Good' },
  },
  {
    title: { ar: 'معسكر تطوير الويب المتقدم', en: 'Advanced Web Development Bootcamp' },
    org: { ar: 'معهد تكنولوجيا المعلومات (ITI)', en: 'Information Technology Institute (ITI)' },
    period: { ar: 'فبراير 2023', en: 'Feb 2023' },
  },
]

export const languages: { name: Text; level: Text }[] = [
  { name: { ar: 'العربية', en: 'Arabic' }, level: { ar: 'اللغة الأم', en: 'Native' } },
  { name: { ar: 'الإنجليزية', en: 'English' }, level: { ar: 'إجادة مهنية', en: 'Professional working proficiency' } },
]
