import type { Headline, Text } from './locale'

/** Interface copy: everything on the page that is not a fact about a person or a project. */
export const ui = {
  /**
   * Separator between two phrases. The Arabic one carries right-to-left marks: without them,
   * Latin words on both sides of the dot ("Full-Stack · Laravel") swap places on screen.
   */
  sep: { en: '·', ar: '\u200F·\u200F' } as Text,

  meta: {
    description: {
      en: 'Full-Stack Developer in Cairo with 3+ years building production SaaS on Laravel and React: multi-tenant systems, REST APIs, payment integrations and React Native apps.',
      ar: 'مطوّر Full-Stack في القاهرة بخبرة أكثر من 3 سنوات في بناء منتجات SaaS بـ Laravel و React: أنظمة متعددة المستأجرين، REST APIs، تكاملات الدفع، وتطبيقات React Native.',
    } as Text,
    keywords: {
      en: ['Full-Stack Developer', 'Laravel developer', 'React', 'React Native', 'Node.js', 'Inertia.js', 'Multi-tenant SaaS', 'Salla apps', 'Saudi Arabia', 'Egypt', 'Remote'],
      ar: ['مطور Full-Stack', 'مطور Laravel', 'React', 'React Native', 'Node.js', 'Inertia.js', 'SaaS متعدد المستأجرين', 'تطبيقات سلة', 'السعودية', 'مصر', 'عمل عن بعد'],
    } as Text<string[]>,
    ogAlt: { en: 'Azz, a reviews app for Salla stores', ar: 'Azz، تطبيق تقييمات لمتاجر سلة' } as Text,
  },

  nav: {
    work: { en: 'Work', ar: 'الأعمال' } as Text,
    experience: { en: 'Experience', ar: 'الخبرات' } as Text,
    skills: { en: 'Skills', ar: 'المهارات' } as Text,
    contact: { en: 'Contact', ar: 'تواصل' } as Text,
    resume: { en: 'Résumé', ar: 'السيرة الذاتية' } as Text,
    downloadResume: { en: 'Download résumé', ar: 'تحميل السيرة الذاتية' } as Text,
    openMenu: { en: 'Open menu', ar: 'فتح القائمة' } as Text,
    closeMenu: { en: 'Close menu', ar: 'إغلاق القائمة' } as Text,
    /** Shown on each page as the link to the other language, written in that language. */
    switchTo: { en: 'العربية', ar: 'English' } as Text,
  },

  hero: {
    headline: {
      en: ['I build and run ', 'SaaS products', '.'],
      ar: ['أبني منتجات SaaS ', 'وأتولّى تشغيلها', '.'],
    } as Headline,
    seeWork: { en: 'See the work', ar: 'شاهد الأعمال' } as Text,
    downloadCv: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' } as Text,
    basedIn: { en: 'based in', ar: 'مقيم في' } as Text,
    email: { en: 'Email', ar: 'البريد الإلكتروني' } as Text,
    linkedinProfile: { en: 'LinkedIn profile', ar: 'حساب LinkedIn' } as Text,
    scroll: { en: 'Scroll', ar: 'مرّر للأسفل' } as Text,
  },

  statement: {
    eyebrow: { en: 'About', ar: 'نبذة' } as Text,
    body: {
      en: 'I work at GrowthStack on Azz and Collectly, two apps for Salla stores. Before that I worked on ERP, HR and document archiving systems for companies in Egypt, Saudi Arabia and Turkey.',
      ar: 'أعمل في GrowthStack على Azz و Collectly، وهما تطبيقان لمتاجر سلة. قبل ذلك عملت على أنظمة ERP وموارد بشرية وأرشفة مستندات لشركات في مصر والسعودية وتركيا.',
    } as Text,
  },

  projects: {
    eyebrow: { en: 'Selected work', ar: 'أعمال مختارة' } as Text,
    title: {
      en: ['Products I have ', 'worked on', '.'],
      ar: ['منتجات ', 'عملت عليها', '.'],
    } as Headline,
    scroll: { en: 'Scroll', ar: 'مرّر' } as Text,
    next: { en: 'Next', ar: 'التالي' } as Text,
    /** Followed by the next project number. */
    yours: {
      en: ['Yours could be ', 'number '],
      ar: ['مشروعك قد يكون ', 'رقم '],
    } as Text<[string, string]>,
    screenshot: { en: 'screenshot', ar: 'لقطة شاشة' } as Text,
    /** Label inside the cursor ring while hovering a project. */
    open: { en: 'open', ar: 'افتح' } as Text,
  },

  experience: {
    eyebrow: { en: 'Experience', ar: 'الخبرات' } as Text,
    title: {
      en: ['Jobs and contracts, ', '2023 to today', '.'],
      ar: ['وظائف وعقود، ', 'من 2023 إلى اليوم', '.'],
    } as Headline,
    blurb: {
      en: 'Full-time at GrowthStack since March 2026, with freelance mobile work alongside.',
      ar: 'دوام كامل في GrowthStack منذ مارس 2026، مع عمل حر في تطبيقات الجوال.',
    } as Text,
  },

  skills: {
    eyebrow: { en: 'Skills', ar: 'المهارات' } as Text,
    title: {
      en: ['What I ', 'work with', '.'],
      ar: ['التقنيات التي ', 'أعمل بها', '.'],
    } as Headline,
    blurb: {
      en: 'Most of my work is Laravel and React. Node.js and React Native are part of my current projects.',
      ar: 'أغلب عملي بـ Laravel و React، وأستخدم Node.js و React Native في مشاريعي الحالية.',
    } as Text,
  },

  contact: {
    giant: {
      en: ["Let's build · Let's build", 'something fast · something fast'],
      // No vowel marks here: outlined at this size they turn into stray shapes.
      ar: ['لنصنع معا · لنصنع معا', 'منتجا سريعا · منتجا سريعا'],
    } as Text<[string, string]>,
    eyebrow: { en: 'Contact', ar: 'تواصل' } as Text,
    title: {
      en: ['Hiring, or have a project? ', 'Write to me', '.'],
      ar: ['لديك وظيفة أو مشروع؟ ', 'راسلني', '.'],
    } as Headline,
    body: {
      en: 'Open to remote roles and contract work in Saudi Arabia and the Gulf. I reply within a day.',
      ar: 'متاح لوظائف عن بُعد وللعمل بالتعاقد في السعودية ودول الخليج. أردّ خلال يوم.',
    } as Text,
    email: { en: 'Email', ar: 'البريد الإلكتروني' } as Text,
    whatsapp: { en: 'WhatsApp', ar: 'واتساب' } as Text,
    phone: { en: 'Phone', ar: 'الهاتف' } as Text,
    builtWith: { en: 'Built with Next.js, Tailwind and GSAP.', ar: 'بُني باستخدام Next.js و Tailwind و GSAP.' } as Text,
    backToTop: { en: 'Back to top', ar: 'العودة إلى الأعلى' } as Text,
  },

  preloader: {
    portfolio: { en: 'Portfolio', ar: 'معرض الأعمال' } as Text,
    loading: { en: 'Loading', ar: 'جارٍ التحميل' } as Text,
  },

  error: {
    eyebrow: { en: 'Something went wrong', ar: 'حدث خطأ ما' } as Text,
    body: {
      en: 'The page failed to load on this device, but you can still reach me.',
      ar: 'تعذّر تحميل الصفحة على هذا الجهاز، لكن ما زال بإمكانك التواصل معي.',
    } as Text,
    reload: { en: 'Reload', ar: 'إعادة التحميل' } as Text,
  },
}
