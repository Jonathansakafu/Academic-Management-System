import type { Locale } from "./config";

export type GuideSection = {
  heading: string;
  body: string[];
};

export type GuideContent = {
  title: string;
  intro: string;
  sections: GuideSection[];
};

const en: GuideContent = {
  title: "User Guide",
  intro:
    "Academic Management System (AMS) brings attendance, coursework, exam results, timetables, fees and announcements into one platform, with a dedicated dashboard for each role. This guide walks through what each role can do and where to find it.",
  sections: [
    {
      heading: "Getting started",
      body: [
        "New students can create their own account from the Register page — just fill in your details and pick your class from the list, which is matched against the classes the school administrator has already set up.",
        "Teachers, parents and administrators are added by the school administrator from the Admin dashboard — they do not self-register.",
        "Use the EN / SW toggle in the top bar of any page to switch the interface language between English and Swahili at any time. Your choice is remembered.",
        "If you ever get stuck, the AMS Assistant chat bubble in the bottom-right corner can answer common questions instantly.",
      ],
    },
    {
      heading: "For Students",
      body: [
        "Attendance — see your daily attendance history and overall attendance rate.",
        "Notes — open study notes your teachers have shared for your class.",
        "Assignments — view coursework, open any attached resource link, and submit your own work by pasting a link (e.g. to a Google Drive or Google Docs file). You can update your submission any time before it's graded.",
        "Results — see your marks, grade and remarks for every exam/CAT recorded for you.",
        "Timetable — see your class's weekly schedule of subjects, times and rooms.",
        "Fees — check what you owe, what's been paid, and the full payment history for each term.",
        "Announcements — read updates posted to everyone or specifically to students.",
      ],
    },
    {
      heading: "For Teachers",
      body: [
        "Attendance — pick a class and date to mark every student Present, Absent, Late or Excused in one go. Re-opening the same class/date lets you correct it.",
        "Assignments — create coursework for any class/subject you teach, with a due date and an optional resource link, then review and grade every submission from one screen.",
        "Notes — share a study note (as a link) with a class you teach.",
        "Exam Results — pick an exam and one of your class/subject assignments, then enter marks, grade and remarks for the whole class at once.",
        "Timetable — view your own weekly teaching schedule.",
      ],
    },
    {
      heading: "For Admins",
      body: [
        "Students & Teachers — full CRUD: create accounts, edit details, assign a class, or remove an account.",
        "Classes & Subjects — set up classes per academic year and the subjects taught, then assign a teacher to each class/subject pair.",
        "Timetable — build the weekly schedule for every class.",
        "Fees — create a fee record per student per term, and record payments as they come in; balances and status update automatically.",
        "Announcements — post updates to everyone, or target a specific role and/or class.",
        "Exams & Results — create exams and review recorded results across the school (marks are entered by teachers).",
        "Parents — create parent accounts and link them to their children so parents can follow their progress.",
        "The dashboard's charts give a quick read on attendance trends and fee collection status.",
      ],
    },
    {
      heading: "For Parents",
      body: [
        "Your dashboard shows each linked child's attendance rate, fee balance and recent exam results at a glance, plus the latest announcements relevant to you.",
        "If you can't see a child, ask the school administrator to link your account to them from Admin > Parents.",
      ],
    },
    {
      heading: "Need more help?",
      body: [
        "Use the AMS Assistant chat bubble for quick answers, or contact your school administrator for anything account-related, like a forgotten password.",
      ],
    },
  ],
};

const sw: GuideContent = {
  title: "Mwongozo wa Mtumiaji",
  intro:
    "Academic Management System (AMS) inaunganisha attendance, kazi za shule, matokeo ya mitihani, ratiba, ada na matangazo kwenye jukwaa moja, kila jukumu likiwa na dashibodi yake. Mwongozo huu unaeleza kila jukumu linaweza kufanya nini na wapi pa kulipata.",
  sections: [
    {
      heading: "Kuanza",
      body: [
        "Wanafunzi wapya wanaweza kujiundia akaunti wenyewe kupitia ukurasa wa Jisajili — jaza tu taarifa zako na uchague darasa lako kwenye orodha, ambayo inalingana na madarasa ambayo msimamizi wa shule tayari ameyaweka.",
        "Walimu, wazazi na wasimamizi wanaongezwa na msimamizi wa shule kupitia dashibodi ya Msimamizi — hawajisajili wenyewe.",
        "Tumia kitufe cha EN / SW kilichopo juu ya kila ukurasa kubadilisha lugha ya mfumo kati ya Kiingereza na Kiswahili wakati wowote. Chaguo lako linakumbukwa.",
        "Ukikwama, kiputo cha mazungumzo cha AMS Assistant kilichopo chini kulia kinaweza kukujibu maswali ya kawaida papo hapo.",
      ],
    },
    {
      heading: "Kwa Wanafunzi",
      body: [
        "Attendance — ona historia yako ya mahudhurio ya kila siku na kiwango cha jumla cha mahudhurio.",
        "Maelezo — fungua maelezo ya masomo ambayo walimu wako wameyaweka kwa darasa lako.",
        "Kazi za Shule — ona kazi za shule, fungua kiungo chochote kilichoambatanishwa, na tuma kazi yako kwa kuweka kiungo (mfano Google Drive au Google Docs). Unaweza kubadilisha kilichotumwa wakati wowote kabla ya kupewa alama.",
        "Matokeo — ona alama zako, gredi na maoni kwa kila mtihani/CAT iliyorekodiwa.",
        "Ratiba — ona ratiba ya wiki ya darasa lako ya masomo, muda na vyumba.",
        "Ada — angalia unachodaiwa, kilicholipwa, na historia kamili ya malipo kwa kila muhula.",
        "Matangazo — soma taarifa zilizotumwa kwa wote au mahususi kwa wanafunzi.",
      ],
    },
    {
      heading: "Kwa Walimu",
      body: [
        "Attendance — chagua darasa na tarehe kuweka kila mwanafunzi Yupo, Hayupo, Amechelewa au Ana ruhusa kwa mara moja. Kufungua tena darasa/tarehe hiyo kunakuruhusu kurekebisha.",
        "Kazi za Shule — unda kazi kwa darasa/somo lolote unalofundisha, na tarehe ya mwisho na kiungo cha hiari, kisha kagua na toa alama kwa kila kilichotumwa kutoka skrini moja.",
        "Maelezo — shiriki maelezo ya somo (kama kiungo) na darasa unalofundisha.",
        "Matokeo ya Mitihani — chagua mtihani na mojawapo ya mgawanyo wako wa darasa/somo, kisha ingiza alama, gredi na maoni kwa darasa lote kwa wakati mmoja.",
        "Ratiba — ona ratiba yako ya wiki ya kufundisha.",
      ],
    },
    {
      heading: "Kwa Wasimamizi",
      body: [
        "Wanafunzi na Walimu — CRUD kamili: unda akaunti, hariri taarifa, gawa darasa, au ondoa akaunti.",
        "Madarasa na Masomo — weka madarasa kwa kila mwaka wa masomo na masomo yanayofundishwa, kisha gawa mwalimu kwa kila jozi ya darasa/somo.",
        "Ratiba — jenga ratiba ya wiki kwa kila darasa.",
        "Ada — unda rekodi ya ada kwa kila mwanafunzi kwa kila muhula, na rekodi malipo yanapoingia; salio na hali zinasasika kiotomatiki.",
        "Matangazo — tuma taarifa kwa wote, au lenga jukumu maalum na/au darasa.",
        "Mitihani na Matokeo — unda mitihani na kagua matokeo yaliyorekodiwa shuleni kote (alama zinaingizwa na walimu).",
        "Wazazi — unda akaunti za wazazi na uwaunge na watoto wao ili wazazi wafuatilie maendeleo.",
        "Chati za dashibodi zinatoa muhtasari wa haraka wa mienendo ya mahudhurio na hali ya ukusanyaji wa ada.",
      ],
    },
    {
      heading: "Kwa Wazazi",
      body: [
        "Dashibodi yako inaonyesha kiwango cha mahudhurio, salio la ada na matokeo ya hivi karibuni ya kila mtoto aliyeungwa, pamoja na matangazo mapya yanayokuhusu.",
        "Ikiwa huoni mtoto, muombe msimamizi wa shule kuunga akaunti yako naye kupitia Msimamizi > Wazazi.",
      ],
    },
    {
      heading: "Unahitaji msaada zaidi?",
      body: [
        "Tumia kiputo cha mazungumzo cha AMS Assistant kwa majibu ya haraka, au wasiliana na msimamizi wa shule kwa lolote linalohusu akaunti, kama vile kusahau password.",
      ],
    },
  ],
};

const guides: Record<Locale, GuideContent> = { en, sw };

export function getGuideContent(locale: Locale): GuideContent {
  return guides[locale];
}
