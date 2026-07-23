import type { Locale } from "@/lib/i18n/config";

type FaqEntry = {
  keywords: string[];
  answer: Record<Locale, string>;
};

export const faqEntries: FaqEntry[] = [
  {
    keywords: ["attendance", "mahudhurio", "present", "absent", "yupo"],
    answer: {
      en: "Teachers mark attendance from Teacher > Attendance by picking a class and date. Students and parents can see attendance history on their own dashboard under Attendance.",
      sw: "Walimu wanaweka mahudhurio kupitia Mwalimu > Attendance kwa kuchagua darasa na tarehe. Wanafunzi na wazazi wanaweza kuona historia ya mahudhurio kwenye dashibodi yao chini ya Attendance.",
    },
  },
  {
    keywords: ["fee", "ada", "payment", "malipo", "balance", "salio"],
    answer: {
      en: "Fee balances and payment history are under Fees on the student/parent dashboard. Admins record fees and payments from Admin > Fees.",
      sw: "Salio la ada na historia ya malipo vipo chini ya Ada kwenye dashibodi ya mwanafunzi/mzazi. Wasimamizi wanarekodi ada na malipo kupitia Msimamizi > Ada.",
    },
  },
  {
    keywords: ["assignment", "kazi", "homework", "submit", "tuma"],
    answer: {
      en: "Teachers post assignments from Teacher > Assignments. Students submit their work with a link from Student > Assignments, and teachers grade submissions from the same page.",
      sw: "Walimu wanaweka kazi za shule kupitia Mwalimu > Kazi za Shule. Wanafunzi wanatuma kazi zao kwa kiungo kupitia Mwanafunzi > Kazi za Shule, na walimu wanatoa alama kwenye ukurasa huo huo.",
    },
  },
  {
    keywords: ["result", "exam", "matokeo", "mtihani", "grade", "cat", "marks", "alama"],
    answer: {
      en: "Teachers enter exam/CAT marks from Teacher > Exam Results. Students see their results under Results, and admins manage exams from Admin > Exams & Results.",
      sw: "Walimu wanaingiza alama za mtihani/CAT kupitia Mwalimu > Matokeo ya Mitihani. Wanafunzi wanaona matokeo yao chini ya Matokeo, na wasimamizi wanasimamia mitihani kupitia Msimamizi > Mitihani na Matokeo.",
    },
  },
  {
    keywords: ["timetable", "ratiba", "schedule"],
    answer: {
      en: "The weekly timetable for each class is visible under Timetable on every dashboard. Admins manage it from Admin > Timetable.",
      sw: "Ratiba ya wiki ya kila darasa inaonekana chini ya Ratiba kwenye kila dashibodi. Wasimamizi wanaisimamia kupitia Msimamizi > Ratiba.",
    },
  },
  {
    keywords: ["note", "maelezo", "material"],
    answer: {
      en: "Teachers upload study notes from Teacher > Notes. Students can open them from Student > Notes.",
      sw: "Walimu wanapakia maelezo ya masomo kupitia Mwalimu > Maelezo. Wanafunzi wanaweza kuyafungua kupitia Mwanafunzi > Maelezo.",
    },
  },
  {
    keywords: ["announcement", "tangazo", "matangazo", "news"],
    answer: {
      en: "School-wide or targeted announcements are posted by admins from Admin > Announcements, and appear on every relevant dashboard.",
      sw: "Matangazo ya shule nzima au ya kundi maalum yanatumwa na wasimamizi kupitia Msimamizi > Matangazo, na yanaonekana kwenye dashibodi husika.",
    },
  },
  {
    keywords: ["register", "sajili", "sign up", "signup", "jisajili"],
    answer: {
      en: "New students can create their own account from the Register page — just pick your class from the list. Teacher, parent and admin accounts are created by the school administrator.",
      sw: "Wanafunzi wapya wanaweza kujiunga wenyewe kupitia ukurasa wa Jisajili — chagua tu darasa lako kwenye orodha. Akaunti za mwalimu, mzazi na msimamizi zinaundwa na msimamizi wa shule.",
    },
  },
  {
    keywords: ["login", "log in", "ingia", "sign in", "password", "forgot"],
    answer: {
      en: "Log in from the Login page with your email and password. If you forgot your password, contact your school administrator to reset it.",
      sw: "Ingia kupitia ukurasa wa Ingia kwa barua pepe na password yako. Ukisahau password, wasiliana na msimamizi wa shule ili aikurekebishe.",
    },
  },
  {
    keywords: ["parent", "mzazi", "child", "mtoto"],
    answer: {
      en: "Parents get a read-only view of their linked children's attendance, results, fees and announcements. Admins link a parent to their children from Admin > Parents.",
      sw: "Wazazi wanapata mwonekano wa kusoma tu wa mahudhurio, matokeo, ada na matangazo ya watoto wao walioungwa. Wasimamizi wanaunga mzazi na watoto wake kupitia Msimamizi > Wazazi.",
    },
  },
  {
    keywords: ["class", "darasa", "teacher assigned", "subject"],
    answer: {
      en: "Admins create classes and subjects, and assign a teacher to each class-subject pair from Admin > Classes.",
      sw: "Wasimamizi wanaunda madarasa na masomo, na kugawa mwalimu kwa kila jozi ya darasa-somo kupitia Msimamizi > Madarasa.",
    },
  },
];

export function findFaqAnswer(question: string, locale: Locale): string | null {
  const normalized = question.toLowerCase();
  for (const entry of faqEntries) {
    if (entry.keywords.some((k) => normalized.includes(k))) {
      return entry.answer[locale];
    }
  }
  return null;
}

export const suggestedQuestions: Record<Locale, string[]> = {
  en: ["How do I mark attendance?", "How do I check my fee balance?", "How do I submit an assignment?"],
  sw: ["Naweza kuwekaje mahudhurio?", "Naweza kuangaliaje salio la ada?", "Naweza kutumaje kazi ya shule?"],
};
