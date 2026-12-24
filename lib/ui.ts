import type { Text } from './locale'

/** Interface copy: everything on the page that is not a fact about a person or a project. */
export const ui = {
  meta: {
    description: {
      ar: 'محمد أشرف سلطان، مطوّر Full-Stack (Laravel و React). يبني منتجات SaaS متعددة المستأجرين للسوق السعودي: تطبيقات سلة، فوترة ZATCA، وربط بوابات الدفع.',
      en: 'Mohamed Ashraf Sultan, Full-Stack Developer (Laravel, React). Builds multi-tenant SaaS for the Saudi market: Salla apps, ZATCA e-invoicing and payment integrations.',
    } as Text,
    keywords: {
      ar: ['مطور Laravel', 'مطور Full-Stack', 'تطبيقات سلة', 'React', 'Inertia.js', 'SaaS متعدد المستأجرين', 'ZATCA', 'السعودية', 'عمل عن بعد'],
      en: ['Laravel developer', 'Full-Stack Developer', 'Salla apps', 'React', 'Inertia.js', 'Multi-tenant SaaS', 'ZATCA', 'Saudi Arabia', 'Remote'],
    } as Text<string[]>,
    ogAlt: { ar: 'تطبيق Azz لمتاجر سلة', en: 'Azz, an app for Salla stores' } as Text,
  },

  nav: {
    work: { ar: 'الأعمال', en: 'Work' } as Text,
    experience: { ar: 'الخبرة', en: 'Experience' } as Text,
    skills: { ar: 'المهارات', en: 'Skills' } as Text,
    contact: { ar: 'تواصل', en: 'Contact' } as Text,
    cv: { ar: 'السيرة الذاتية', en: 'CV' } as Text,
    openMenu: { ar: 'فتح القائمة', en: 'Open menu' } as Text,
    closeMenu: { ar: 'إغلاق القائمة', en: 'Close menu' } as Text,
    /** The link to the other language, written in that language. */
    switchTo: { ar: 'English', en: 'العربية' } as Text,
  },

  hero: {
    whatsapp: { ar: 'تواصل عبر واتساب', en: 'Message me on WhatsApp' } as Text,
    cv: { ar: 'تحميل السيرة الذاتية', en: 'Download CV' } as Text,
    now: { ar: 'الآن', en: 'Now' } as Text,
    photoAlt: { ar: 'صورة محمد أشرف سلطان', en: 'Portrait of Mohamed Ashraf Sultan' } as Text,
  },

  work: {
    title: { ar: 'الأعمال', en: 'Work' } as Text,
    lede: { ar: 'منتجات حيّة، يمكنك زيارة كل واحد منها.', en: 'Live products. You can visit every one of them.' } as Text,
    more: { ar: 'أعمال أخرى', en: 'More work' } as Text,
    shot: { ar: 'لقطة من', en: 'Screenshot of' } as Text,
    visit: { ar: 'زيارة', en: 'Visit' } as Text,
  },

  experience: { title: { ar: 'الخبرة', en: 'Experience' } as Text, current: { ar: 'الحالي', en: 'Current' } as Text },
  skills: { title: { ar: 'المهارات', en: 'Skills' } as Text },
  education: { title: { ar: 'التعليم', en: 'Education' } as Text, languages: { ar: 'اللغات', en: 'Languages' } as Text },

  contact: {
    title: { ar: 'لديك منتج تريد بناءه أو توسيعه؟', en: 'Have a product to build or scale?' } as Text,
    body: { ar: 'راسلني، وأردّ خلال يوم واحد.', en: 'Message me. I reply within a day.' } as Text,
    whatsapp: { ar: 'واتساب', en: 'WhatsApp' } as Text,
    email: { ar: 'البريد الإلكتروني', en: 'Email' } as Text,
    phone: { ar: 'الهاتف', en: 'Phone' } as Text,
    backToTop: { ar: 'العودة إلى الأعلى', en: 'Back to top' } as Text,
  },

  /** The assistant only appears when NEXT_PUBLIC_ASSISTANT_URL is set (see assistant/README.md). */
  assistant: {
    open: { ar: 'اسأل عن أعمالي', en: 'Ask about my work' } as Text,
    title: { ar: 'مساعد محمد', en: "Mohamed's assistant" } as Text,
    notice: {
      ar: 'مساعد ذكاء اصطناعي يجيب من سيرة محمد وأعماله. قد يخطئ، فتأكد من محمد مباشرة في ما يهمك.',
      en: "An AI assistant that answers from Mohamed's CV and work. It can be wrong, so confirm anything important with him.",
    } as Text,
    at: { ar: 'أنت الآن عند', en: 'You are looking at' } as Text,
    placeholder: { ar: 'اكتب سؤالك', en: 'Type your question' } as Text,
    send: { ar: 'إرسال', en: 'Send' } as Text,
    close: { ar: 'إغلاق المساعد', en: 'Close the assistant' } as Text,
    thinking: { ar: 'يكتب الإجابة', en: 'Writing the answer' } as Text,
    listen: { ar: 'استمع للإجابة', en: 'Listen to the answer' } as Text,
    stopListening: { ar: 'إيقاف القراءة', en: 'Stop reading' } as Text,
    /** Shown in place of an answer. `error` is followed by a WhatsApp link. */
    error: { ar: 'تعذّر الوصول إلى المساعد الآن. أعد المحاولة، أو راسل محمد مباشرة:', en: 'The assistant could not be reached. Try again, or message Mohamed directly:' } as Text,
    limit: { ar: 'أسئلة كثيرة في وقت قصير. انتظر دقيقة ثم أعد المحاولة.', en: 'Too many questions in a short time. Wait a minute and try again.' } as Text,
    declined: { ar: 'لا أستطيع المساعدة في هذا الطلب. اسألني عن محمد وأعماله.', en: "I can't help with that request. Ask me about Mohamed and his work." } as Text,
    /** Where the visitor is, as named to them. Projects and jobs are shown by their own names. */
    places: {
      top: { ar: 'المقدمة', en: 'the introduction' },
      work: { ar: 'الأعمال', en: 'the work' },
      experience: { ar: 'الخبرة', en: 'the experience' },
      skills: { ar: 'المهارات', en: 'the skills' },
      contact: { ar: 'التواصل', en: 'the contact details' },
    } as Record<string, Text>,
    /** Suggested questions. {name} is the project the visitor is looking at; "this role" is resolved by the worker. */
    ask: {
      top: { ar: ['من هو محمد باختصار؟', 'ما الذي يعمل عليه الآن؟', 'هل هو متاح للعمل؟'], en: ['Who is Mohamed, briefly?', 'What is he working on now?', 'Is he available for work?'] },
      project: { ar: ['اشرح لي {name} باختصار', 'ما دور محمد في {name}؟', 'ما التقنيات المستخدمة في {name}؟'], en: ['Explain {name} briefly', "What was Mohamed's part in {name}?", 'What is {name} built with?'] },
      job: { ar: ['ماذا أنجز محمد في هذه الوظيفة؟', 'لخّص خبرته في سطرين'], en: ['What did Mohamed deliver in this role?', 'Sum up his experience in two lines'] },
      skills: { ar: ['هل عمل بـ Docker و Kubernetes؟', 'ما خبرته في بوابات الدفع؟'], en: ['Has he worked with Docker and Kubernetes?', 'What is his experience with payment gateways?'] },
      contact: { ar: ['كيف أتواصل مع محمد؟', 'هل يعمل بنظام التعاقد؟'], en: ['How do I reach Mohamed?', 'Does he take contract work?'] },
    } as Record<string, Text<string[]>>,
  },

  error: {
    title: { ar: 'تعذّر تحميل الصفحة', en: 'The page failed to load' } as Text,
    body: { ar: 'ما زال بإمكانك التواصل معي:', en: 'You can still reach me:' } as Text,
    reload: { ar: 'إعادة التحميل', en: 'Reload' } as Text,
  },
}
