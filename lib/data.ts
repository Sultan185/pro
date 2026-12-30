import type { LucideIcon } from 'lucide-react'
import {
  Server,
  MonitorSmartphone,
  ShoppingBag,
  Database,
  CreditCard,
  Cloud,
} from 'lucide-react'
import type { Text } from './locale'

/** Public files live under the base path on GitHub Pages and at the root elsewhere. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`

// Facts about the person and the work. They follow the CV (public/Mohamed_Ashraf_Sultan_CV.pdf):
// when the CV changes, change them here and in cv/cv-ar.html.
// Anything a visitor reads is a { en, ar } pair. Product and technology names stay in Latin
// script in both languages; brands with an Arabic name of their own (سلة، تابي) use it in Arabic.

/** A dot between two phrases in Arabic. The marks keep Latin words on both sides in reading order. */
const dot = ' \u200F·\u200F '

export const profile = {
  name: { en: 'Mohamed Ashraf Sultan', ar: 'محمد أشرف سلطان' } as Text,
  role: { en: 'Full-Stack Developer', ar: 'مطوّر Full-Stack' } as Text,
  // \u00A0 keeps "React Native" on one line where the hero label wraps on a phone.
  tagline: { en: 'Laravel, React, React\u00A0Native, Node.js', ar: 'Laravel و React و React\u00A0Native و Node.js' } as Text,
  /** Short line under the name on the portrait. */
  stack: 'Laravel · React · Node.js',
  location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' } as Text,
  availability: { en: 'Open to remote roles · KSA & GCC', ar: 'متاح للعمل عن بُعد · السعودية ودول الخليج' } as Text,
  email: 'mohamedsoltan1852@gmail.com',
  phone: '+20 10 9979 3552',
  phoneHref: 'tel:+201099793552',
  whatsapp: 'https://wa.me/201099793552',
  github: 'https://github.com/Sultan185',
  githubHandle: 'Sultan185',
  linkedin: 'https://linkedin.com/in/mohamed-sultan-dev',
  linkedinHandle: 'mohamed-sultan-dev',
  // The Arabic file is printed from cv/cv-ar.html (python3 cv/build.py).
  cv: { en: asset('/Mohamed_Ashraf_Sultan_CV.pdf'), ar: asset('/Mohamed_Ashraf_Sultan_CV_AR.pdf') } as Text,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mohamed-sultan.mohamedsoltan1852.workers.dev',
  // 1000px WebP made from profile.jpeg (magick profile.jpeg -resize 1000x1000 -quality 78 profile.webp).
  photo: asset('/profile.webp'),
  intro: {
    en: 'Full-stack developer with 3+ years on Laravel and React. I take a feature from the database schema to the deployed UI: multi-tenant systems, REST APIs, payment integrations and mobile releases on Google Play.',
    ar: 'مطوّر Full-Stack بخبرة أكثر من 3 سنوات مع Laravel و React. أنفّذ الميزة من مخطط قاعدة البيانات حتى الواجهة: أنظمة متعددة المستأجرين، REST APIs، تكاملات الدفع، وإصدارات الجوال على Google Play.',
  } as Text,
}

export const stats: { value: number; suffix: string; label: Text }[] = [
  { value: 3, suffix: '+', label: { en: 'Years of hands-on experience', ar: 'سنوات من الخبرة العملية' } },
  { value: 100, suffix: '+', label: { en: 'Stores using Azz', ar: 'متجر يستخدم Azz' } },
  { value: 2000, suffix: '+', label: { en: 'Voice and video reviews collected by Azz', ar: 'تقييم صوتي ومرئي جمعها Azz' } },
  { value: 35, suffix: '%', label: { en: 'Faster API responses on a live system', ar: 'استجابة أسرع للـ API على نظام حي' } },
]

export type Project = {
  slug: string
  name: string
  /** What it is, or who it was for: a few words above the name. */
  kicker: Text
  /** Two sentences at most: what the product does, then what I did on it. */
  description: Text
  tags: string[]
  /** Leave out when there is no public page to open. */
  url?: string
  /** 1200×750 WebP in public/projects. */
  image: string
  year: string
  accent: string
}

export const projects: Project[] = [
  {
    slug: 'azz',
    name: 'Azz',
    kicker: { en: 'Salla app · GrowthStack', ar: `تطبيق سلة${dot}GrowthStack` },
    description: {
      en: 'Turns customer reviews into social proof on the storefront: 2,000+ voice and video reviews collected for 100+ stores. I built it and own its releases.',
      ar: 'يحوّل تقييمات العملاء إلى إثبات اجتماعي في واجهة المتجر، وجمع أكثر من 2,000 تقييم صوتي ومرئي لأكثر من 100 متجر. بنيته وأتولّى إصداراته.',
    },
    tags: ['Laravel', 'Inertia.js', 'React', 'AWS S3'],
    url: 'https://useazz.com/',
    image: asset('/projects/azz.webp'),
    year: '2026',
    accent: '#7d40e4',
  },
  {
    slug: 'collectly',
    name: 'Collectly',
    kicker: { en: 'Salla app · GrowthStack', ar: `تطبيق سلة${dot}GrowthStack` },
    description: {
      en: 'Runs store-pickup orders for Salla merchants, from the order coming in to handing it over. I built it with a Laravel backend and a React frontend.',
      ar: 'يشغّل طلبات الاستلام من الفرع لمتاجر سلة، من وصول الطلب حتى تسليمه. بنيته بـ Laravel في الخلفية و React في الواجهة.',
    },
    tags: ['Laravel', 'React', 'Salla'],
    url: 'https://usecollectly.com/',
    image: asset('/projects/collectly.webp'),
    year: '2026',
    accent: '#3ecf8e',
  },
  {
    slug: 'alnaqel',
    name: 'AlNaqel',
    kicker: { en: 'Mobile app · Freelance', ar: `تطبيق جوال${dot}عمل حر` },
    description: {
      en: 'Transport vehicle booking app with 1,000+ downloads on Google Play. I took it over, upgraded it to React Native 0.88, redesigned most of its screens and automated the iOS builds.',
      ar: 'تطبيق لحجز مركبات النقل تجاوز 1,000 تحميل على Google Play. استلمته ورقّيته إلى React Native 0.88، وأعدت تصميم أغلب شاشاته، وجعلت بناء نسخة iOS آليًا.',
    },
    tags: ['React Native', 'Laravel', 'GitHub Actions'],
    url: 'https://play.google.com/store/apps/details?id=com.alnaqel',
    image: asset('/projects/alnaqel.webp'),
    year: '2026',
    accent: '#4c6ef5',
  },
  {
    slug: 'gdawel',
    name: 'Gdawel',
    kicker: { en: 'Cloud ERP · Hash Studio', ar: `نظام ERP سحابي${dot}Hash Studio` },
    description: {
      en: 'Multi-tenant cloud ERP. I worked on its ZATCA e-invoicing, data isolation between accounts and split payments.',
      ar: 'نظام ERP سحابي متعدد المستأجرين. عملت على الفوترة الإلكترونية (ZATCA) وعزل بيانات الحسابات والدفع المقسّم.',
    },
    tags: ['Laravel', 'Vue.js', 'MySQL', 'ZATCA'],
    url: 'https://gdawel.app/',
    image: asset('/projects/gdawel.webp'),
    year: '2024 – 2026',
    accent: '#e0a526',
  },
  {
    slug: 'basma',
    name: 'Basma HR',
    kicker: { en: 'HR platform · Hash Studio', ar: `موارد بشرية${dot}Hash Studio` },
    description: {
      en: 'HR platform. I provisioned a dedicated database for each enterprise account and built the REST API used by its iOS and Android apps.',
      ar: 'منصة موارد بشرية. خصّصت قاعدة بيانات مستقلة لكل حساب مؤسسي، وبنيت الـ REST API الذي تعتمد عليه تطبيقات iOS و Android.',
    },
    tags: ['Laravel', 'MySQL', 'REST API'],
    url: 'https://pasma.hashstudio.dev',
    image: asset('/projects/basma.webp'),
    year: '2024 – 2025',
    accent: '#2f3b8f',
  },
  {
    slug: 'filein',
    name: 'Filein',
    kicker: { en: 'Document archiving · Saudi Arabia', ar: `أرشفة مستندات${dot}السعودية` },
    description: {
      en: 'Document archiving SaaS for Al-Mansa Al-Raqmeya, with access control, encrypted storage, an audit log and OCR search inside scanned documents.',
      ar: 'منصة SaaS لأرشفة المستندات لصالح المنصة الرقمية: صلاحيات وصول، تخزين مشفّر، سجل تدقيق، وبحث OCR داخل المستندات الممسوحة ضوئيًا.',
    },
    tags: ['Laravel', 'AWS S3', 'OCR'],
    url: 'https://filein.cloud/',
    image: asset('/projects/filein.webp'),
    year: '2025 – 2026',
    accent: '#4f7cf0',
  },
  {
    slug: 'azzlab',
    name: 'Azz Lab',
    kicker: { en: 'Salla app · A/B testing', ar: `تطبيق سلة${dot}اختبارات A/B` },
    description: {
      en: 'Merchants test prices, offers and content on their Salla store. I restructured the app into feature modules and built its embedded Salla sign-in and storefront tracking.',
      ar: 'يختبر التاجر الأسعار والعروض والمحتوى في متجره على سلة. أعدت تنظيم التطبيق إلى وحدات حسب الميزة، وبنيت تسجيل الدخول المضمّن من سلة وتتبّع واجهة المتجر.',
    },
    tags: ['Node.js', 'Express', 'PostgreSQL', 'React', 'TypeScript'],
    url: 'https://lab.useazz.com/',
    image: asset('/projects/azzlab.webp'),
    year: '2026',
    accent: '#3b82f6',
  },
  {
    slug: 'sorrah',
    name: 'Sorrah',
    kicker: { en: 'Branch locator with maps', ar: 'دليل نقاط البيع على الخريطة' },
    description: {
      en: 'Shoppers find the nearest point of sale for Sorrah spices. I restructured the Node.js and React code, improved the nearest-point search and set up its deployment.',
      ar: 'يعثر المتسوّق على أقرب نقطة بيع لتوابل صُرّة. أعدت هيكلة كود Node.js و React، وحسّنت البحث عن أقرب نقطة، وجهّزت النشر.',
    },
    tags: ['Node.js', 'React', 'Maps'],
    url: 'https://locations.sorrah.sa/',
    image: asset('/projects/sorrah.webp'),
    year: '2026',
    accent: '#d4a72c',
  },
  {
    slug: 'ansheta',
    name: 'Ansheta',
    kicker: { en: 'Live classroom activities', ar: 'أنشطة صفّية مباشرة' },
    description: {
      en: 'Students join an activity by link or QR code and compete in teams with instant scoring.',
      ar: 'ينضم الطلاب إلى النشاط برابط أو رمز QR ويتنافسون في فرق مع احتساب فوري للنقاط.',
    },
    tags: ['Laravel', 'Inertia.js', 'React'],
    image: asset('/projects/ansheta.webp'),
    year: '2026',
    accent: '#b56de0',
  },
  {
    slug: 'mediflow',
    name: 'MediFlow Clinics',
    kicker: { en: 'Clinic booking and management', ar: 'حجز وإدارة العيادات' },
    description: {
      en: 'Patients pick a doctor and a free slot online. The clinic side handles patient records, prescriptions, invoices and WhatsApp notifications.',
      ar: 'يختار المريض الطبيب والموعد المتاح عبر الإنترنت، وتدير العيادة ملفات المرضى والوصفات والفواتير وإشعارات واتساب.',
    },
    tags: ['Laravel', 'Inertia.js', 'React', 'WhatsApp API'],
    url: 'https://clinic.namowsecure.com/',
    image: asset('/projects/clinic.webp'),
    year: '2026',
    accent: '#19b5a1',
  },
  {
    slug: 'nabil',
    name: 'Nabil.im',
    kicker: { en: 'Personal site and content dashboard', ar: 'موقع شخصي ولوحة محتوى' },
    description: {
      en: 'Bilingual personal site. Its owner publishes posts, pages and media from a Filament dashboard, with a draft step before publishing.',
      ar: 'موقع شخصي بلغتين. ينشر صاحبه المقالات والصفحات والوسائط من لوحة Filament، مع مسودة قبل النشر.',
    },
    tags: ['Laravel', 'Filament', 'Livewire'],
    url: 'https://nabil.im/',
    image: asset('/projects/nabil.webp'),
    year: '2025',
    accent: '#ff6a00',
  },
]

export type Experience = {
  company: Text
  role: Text
  period: Text
  meta: Text
  bullets: Text<string[]>
  url?: string
  note?: Text
}

export const experience: Experience[] = [
  {
    company: { en: 'GrowthStack', ar: 'GrowthStack' },
    role: { en: 'Full-Stack Engineer', ar: 'مهندس Full-Stack' },
    period: { en: 'Mar 2026 – Present', ar: 'مارس 2026 – الآن' },
    meta: { en: 'Full-time · Remote', ar: 'دوام كامل · عن بُعد' },
    bullets: {
      en: [
        'Built Azz, a multi-tenant Salla app (Laravel, Inertia.js, React) that has collected 2,000+ voice and video reviews for 100+ stores. I own its releases and maintenance.',
        'Built its real-time storefront widgets with no layout shift, and an asynchronous media pipeline on AWS S3.',
        'Built Collectly, a Salla store-pickup app, with a Laravel backend and a React frontend.',
      ],
      ar: [
        'بنيت Azz، تطبيق سلة متعدد المستأجرين (Laravel و Inertia.js و React) جمع أكثر من 2,000 تقييم صوتي ومرئي لأكثر من 100 متجر، وأتولّى إصداراته وصيانته.',
        'بنيت عناصره اللحظية في واجهة المتجر بلا إزاحة في تخطيط الصفحة، ومعالجة غير متزامنة للوسائط على AWS S3.',
        'بنيت Collectly، تطبيق سلة للاستلام من الفرع، بـ Laravel في الخلفية و React في الواجهة.',
      ],
    },
  },
  {
    company: { en: 'AlNaqel', ar: 'الناقل' },
    role: { en: 'Freelance Mobile and Backend Developer', ar: 'مطوّر جوال و Backend مستقل' },
    period: { en: 'Oct 2026 – Present', ar: 'أكتوبر 2026 – الآن' },
    meta: { en: 'Freelance · Remote', ar: 'عمل حر · عن بُعد' },
    url: 'https://play.google.com/store/apps/details?id=com.alnaqel',
    bullets: {
      en: [
        'Took over a transport vehicle booking app with 1,000+ Google Play downloads, upgraded it to React Native 0.88 and redesigned most of its screens.',
        "Released its Google Play updates, met the store's photo permission policy and automated iOS builds to TestFlight with GitHub Actions.",
        'Added password reset by WhatsApp code and account deletion on the Laravel backend.',
      ],
      ar: [
        'استلمت تطبيقًا لحجز مركبات النقل تجاوز 1,000 تحميل على Google Play، ورقّيته إلى React Native 0.88 وأعدت تصميم أغلب شاشاته.',
        'أصدرت تحديثاته على Google Play، واستوفيت سياسة المتجر لصلاحية الصور، وجعلت بناء نسخة iOS إلى TestFlight آليًا عبر GitHub Actions.',
        'أضفت استعادة كلمة المرور برمز واتساب وحذف الحساب في نظام Laravel الخلفي.',
      ],
    },
  },
  {
    company: { en: 'Hash Studio Inc.', ar: 'Hash Studio Inc.' },
    role: { en: 'Full-Stack Developer', ar: 'مطوّر Full-Stack' },
    period: { en: 'Sep 2024 – Jan 2026', ar: 'سبتمبر 2024 – يناير 2026' },
    meta: { en: 'Full-time · Onsite · Egypt', ar: 'دوام كامل · من المقر · مصر' },
    url: 'https://hashstudio.com/',
    note: {
      en: 'Previously Backend Development Intern here (Sep 2023 – Jan 2024)',
      ar: 'سبقها تدريب في تطوير Backend بالشركة نفسها (سبتمبر 2023 – يناير 2024)',
    },
    bullets: {
      en: [
        'Gdawel: worked on this multi-tenant cloud ERP (Laravel, Vue.js) throughout my time there, covering ZATCA e-invoicing, data isolation and split payments.',
        'Basma HR: provisioned a dedicated database per enterprise account and built the REST API used by the iOS and Android apps.',
        'Built admin portals with Filament and Livewire that cut internal configuration overhead by 30%.',
      ],
      ar: [
        'Gdawel: عملت على هذا النظام السحابي (ERP) متعدد المستأجرين (Laravel و Vue.js) طوال فترتي في الشركة: الفوترة الإلكترونية ZATCA وعزل البيانات والدفع المقسّم.',
        'Basma HR: خصّصت قاعدة بيانات مستقلة لكل حساب مؤسسي، وبنيت الـ REST API الذي تعتمد عليه تطبيقات iOS و Android.',
        'بنيت لوحات إدارية بـ Filament و Livewire خفّضت عبء الإعدادات الداخلية بنسبة 30%.',
      ],
    },
  },
  {
    company: { en: 'Clients in Saudi Arabia and Turkey', ar: 'عملاء في السعودية وتركيا' },
    role: { en: 'Contract Developer', ar: 'مطوّر متعاقد' },
    period: { en: 'Sep 2024 – Feb 2026', ar: 'سبتمبر 2024 – فبراير 2026' },
    meta: { en: 'Part-time · Remote', ar: 'دوام جزئي · عن بُعد' },
    bullets: {
      en: [
        'Al-Mansa Al-Raqmeya (Saudi Arabia): improved API response times by 35% and cut query latency by 40% on high-traffic live systems.',
        'Filein, also for Al-Mansa Al-Raqmeya: document archiving SaaS with access control, encrypted storage, an audit log and OCR search.',
        'ACWAD (Turkey): designed REST APIs with encrypted data exchange for cross-border clients.',
      ],
      ar: [
        'المنصة الرقمية (السعودية): حسّنت زمن استجابة الـ API بنسبة 35% وخفّضت زمن الاستعلامات بنسبة 40% على أنظمة حيّة عالية الحركة.',
        'Filein، للمنصة الرقمية أيضًا: منصة SaaS لأرشفة المستندات بصلاحيات وصول وتخزين مشفّر وسجل تدقيق وبحث OCR.',
        'ACWAD (تركيا): صمّمت واجهات REST API بتبادل بيانات مشفّر لعملاء في أكثر من دولة.',
      ],
    },
  },
  {
    company: { en: 'Pure Soft', ar: 'Pure Soft' },
    role: { en: 'Backend Development Intern', ar: 'متدرب تطوير Backend' },
    period: { en: 'Apr 2023 – Aug 2023', ar: 'أبريل 2023 – أغسطس 2023' },
    meta: { en: 'Egypt', ar: 'مصر' },
    bullets: {
      en: ['Refactored legacy database schemas and fixed performance bottlenecks in Laravel applications.'],
      ar: ['أعدت هيكلة مخططات قواعد بيانات قديمة وعالجت اختناقات الأداء في تطبيقات Laravel.'],
    },
  },
]

export type SkillGroup = { title: Text; icon: LucideIcon; items: Text<string[]> }

// The same items as the CV. Its "Integrations" line is split in two so the grid stays even.
export const skills: SkillGroup[] = [
  {
    title: { en: 'Backend', ar: 'الأنظمة الخلفية' },
    icon: Server,
    items: {
      en: ['PHP', 'Laravel', 'Node.js', 'Express', 'CodeIgniter', 'Livewire', 'Filament', 'REST APIs', 'Queues', 'Webhooks', 'PHPUnit', 'Pest'],
      ar: ['PHP', 'Laravel', 'Node.js', 'Express', 'CodeIgniter', 'Livewire', 'Filament', 'REST APIs', 'الطوابير (Queues)', 'Webhooks', 'PHPUnit', 'Pest'],
    },
  },
  {
    title: { en: 'Frontend and mobile', ar: 'الواجهات والجوال' },
    icon: MonitorSmartphone,
    items: {
      en: ['React', 'React Native', 'Inertia.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
      ar: ['React', 'React Native', 'Inertia.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    },
  },
  {
    title: { en: 'Databases', ar: 'قواعد البيانات' },
    icon: Database,
    items: {
      en: ['MySQL', 'PostgreSQL', 'Redis', 'Indexing and query tuning', 'Multi-tenant architecture'],
      ar: ['MySQL', 'PostgreSQL', 'Redis', 'الفهرسة وضبط الاستعلامات', 'معمارية متعددة المستأجرين'],
    },
  },
  {
    title: { en: 'DevOps', ar: 'التشغيل والنشر' },
    icon: Cloud,
    items: {
      en: ['Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'AWS (EC2, S3)', 'Linux', 'Git'],
      ar: ['Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'AWS (EC2, S3)', 'Linux', 'Git'],
    },
  },
  {
    title: { en: 'Payments and invoicing', ar: 'المدفوعات والفوترة' },
    icon: CreditCard,
    items: {
      en: ['MyFatoorah', 'Tabby', 'Tamara', 'ZATCA e-invoicing'],
      ar: ['ماي فاتورة', 'تابي', 'تمارا', 'الفوترة الإلكترونية (ZATCA)'],
    },
  },
  {
    title: { en: 'Platforms and messaging', ar: 'المنصات والمراسلة' },
    icon: ShoppingBag,
    items: {
      en: ['Salla', 'Zid', 'Shopify', 'WhatsApp API', 'Firebase messaging', 'Meta APIs', 'TikTok APIs'],
      ar: ['سلة', 'زد', 'Shopify', 'WhatsApp API', 'Firebase messaging', 'Meta APIs', 'TikTok APIs'],
    },
  },
]

export const marquee = [
  'Laravel', 'React', 'React Native', 'Node.js', 'Inertia.js', 'Vue.js', 'TypeScript', 'MySQL', 'PostgreSQL',
  'Redis', 'Docker', 'AWS', 'Salla', 'Zid', 'Filament', 'Tabby', 'Tamara', 'MyFatoorah',
]

export const education: { title: Text; org: Text; period: Text; note?: Text }[] = [
  {
    title: { en: 'B.Sc. in Computer Science', ar: 'بكالوريوس علوم الحاسب' },
    org: {
      en: 'Menoufia University · Faculty of Computers and Information',
      ar: 'جامعة المنوفية · كلية الحاسبات والمعلومات',
    },
    period: { en: '2020 – 2024', ar: '2020 – 2024' },
    note: { en: 'Grade: Very Good', ar: 'التقدير: جيد جدًا' },
  },
  {
    title: { en: 'Advanced Web Development Bootcamp', ar: 'معسكر تطوير الويب المتقدم' },
    org: { en: 'Information Technology Institute (ITI)', ar: 'معهد تكنولوجيا المعلومات (ITI)' },
    period: { en: 'Feb 2023', ar: 'فبراير 2023' },
  },
]
