import { Link, useParams } from "wouter";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@shared/schema";
import GurbPrivacyPolicy from "./gurb-privacy-policy";

function useContactEmail() {
  return CONTACT_EMAIL;
}

interface PrivacySection {
  title: string;
  content: string | string[];
  subsections?: { title: string; items: string[] }[];
  bold?: string;
  /** Optional link shown at the end of the section. */
  link?: { text: string; url: string };
}

interface PrivacyData {
  appNameArabic: string;
  appNameEnglish: string;
  slug: string;
  lastUpdated: string;
  lastUpdatedAr: string;
  sectionsAr: PrivacySection[];
  sectionsEn: PrivacySection[];
}

const PRIVACY_DATA: Record<string, PrivacyData> = {
  hikmah: {
    appNameArabic: "لعبة حكمة",
    appNameEnglish: "Hikmah Game",
    slug: "hikmah",
    lastUpdated: "",
    lastUpdatedAr: "",
    sectionsAr: [],
    sectionsEn: []
  },
  "house-closet": {
    appNameArabic: "خزانة المنزل",
    appNameEnglish: "House Closet",
    slug: "house-closet",
    lastUpdated: "",
    lastUpdatedAr: "",
    sectionsAr: [],
    sectionsEn: []
  },
  "startup-account": {
    appNameArabic: "حساب الشركة الناشئة",
    appNameEnglish: "Startup Account",
    slug: "startup-account",
    lastUpdated: "",
    lastUpdatedAr: "",
    sectionsAr: [],
    sectionsEn: []
  },
  "arbad": {
    appNameArabic: "أربد",
    appNameEnglish: "Arbad",
    slug: "arbad",
    lastUpdated: "",
    lastUpdatedAr: "",
    sectionsAr: [],
    sectionsEn: []
  },
  "hexa-out": {
    // Checked against the game code (nuqatapp/hexaoutv2, build 1.4.0 (16)) on 30 Dec 2026.
    // If the game changes what it saves, sends or shows (ads, consent question,
    // purchases, analytics), update both languages here and the two dates below.
    appNameArabic: "هيكسا آوت",
    appNameEnglish: "Hexa Out",
    slug: "hexa-out",
    lastUpdated: "December 30, 2026",
    lastUpdatedAr: "30 ديسمبر 2026",
    sectionsAr: [
      {
        title: "1) النطاق",
        content: "توضح هذه السياسة كيف تتعامل لعبة هيكسا آوت مع المعلومات عندما تلعبها على جوالك، في أي بلد."
      },
      {
        title: "2) بدون حساب، بدون تسجيل دخول",
        content: "لا تتطلب هيكسا آوت إنشاء حساب أو تسجيل دخول. يمكنك اللعب بدون حساب. لا تطلب اللعبة اسمك أو بريدك الإلكتروني أو موقعك أو الكاميرا أو الميكروفون أو صورك أو جهات اتصالك."
      },
      {
        title: "3) المعلومات التي تتعامل معها اللعبة",
        content: "صُممت هيكسا آوت لتستخدم أقل قدر ممكن من البيانات. هذا ما تتعامل معه:",
        subsections: [
          {
            title: "أ) معلومات قد تصلنا",
            items: [
              "إذا راسلتنا بالبريد الإلكتروني لطلب الدعم، يصلنا عنوان بريدك وما تكتبه.",
              "إذا وافقت في إعدادات جوالك على مشاركة تقارير التطبيقات مع المطورين، فقد ترسل لنا Apple أو Google تقارير أعطال لا تذكر اسمك.",
            ]
          },
          {
            title: "ب) بيانات اللعب، محفوظة على جوالك فقط",
            items: [
              "المراحل التي أنهيتها، والنجوم، وأفضل عدد حركات، والتلميحات المستخدمة، والعملات، والمساعدات، والإعدادات مثل الصوت والاهتزاز واللغة.",
              "تبقى هذه البيانات على جوالك. لا ترسلها اللعبة إلينا، ولا يمكننا رؤيتها.",
              "تُشترى المساعدات بعملات من داخل اللعبة. لا يوجد في هيكسا آوت أي شراء بمال حقيقي.",
            ]
          },
          {
            title: "ج) بيانات تصل إلى Google من أجل الإعلانات",
            items: [
              "تحتوي هيكسا آوت على Google AdMob، وهي خدمة من Google لعرض الإعلانات. قد تتصل اللعبة بخدمة Google عند فتحها وعندما تطلب إعلانًا، حتى لو لم يظهر أي إعلان. وقد تجمع Google عندها:",
              "معرّفات الجهاز أو التطبيق. على iPhone، لا تطلب اللعبة إذن تتبعك، لذلك لا تحصل Google منها على معرّف الإعلانات الخاص بجهاز iPhone. على Android، قد يشمل ذلك معرّف الإعلانات.",
              "عنوان IP، وقد يدل على موقعك التقريبي.",
              "طريقة استخدامك للتطبيق وإعلاناته، مثل فتح التطبيق ومشاهدة إعلان أو النقر عليه.",
              "معلومات الجهاز، مثل نوع الجهاز وإصدار النظام واللغة.",
              "بيانات الأعطال والأداء.",
            ]
          },
        ],
        bold: "تطلب هيكسا آوت من Google إعلانات غير مخصصة فقط. لا يتم اختيار هذه الإعلانات بناءً على نشاطك السابق. وقد تستخدم Google البيانات المذكورة أعلاه لعرض الإعلانات وقياسها، والحد من تكرار الإعلان نفسه، ومنع الاحتيال، وتحسين خدماتها.",
        link: { text: "كيف تستخدم Google هذه البيانات", url: "https://policies.google.com/technologies/partner-sites?hl=ar" }
      },
      {
        title: "4) كيفية استخدام المعلومات",
        content: [
          "نستخدم المعلومات من أجل:",
          "تشغيل اللعبة وحفظ تقدمك على جوالك.",
          "الرد على رسائل الدعم.",
          "عرض إعلانات غير مخصصة وقياسها وتحقيق دخل منها.",
          "الحفاظ على أمان اللعبة ومنع الاحتيال في الإعلانات.",
        ]
      },
      {
        title: "5) الأساس النظامي ونظام حماية البيانات الشخصية السعودي",
        content: [
          "ينطبق نظام حماية البيانات الشخصية في المملكة العربية السعودية على تعاملنا مع البيانات الشخصية. إذا كنت تعيش في بلد آخر، فقد يحميك أيضًا نظام الخصوصية في بلدك. نتعامل مع البيانات الشخصية للأسباب التالية:",
          "لنقدم لك ما طلبته، مثل الرد على رسالتك.",
          "لمصالحنا المشروعة: إبقاء اللعبة مجانية من خلال الإعلانات، وآمنة، ومحمية من الاحتيال.",
          "للالتزام بالأنظمة عندما تتطلب ذلك.",
        ]
      },
      {
        title: "6) الإعلانات وخياراتك",
        content: [
          "لديك هذه الخيارات:",
          "يمكنك اللعب بدون إنترنت. لا يتم تحميل الإعلانات بدون اتصال بالإنترنت.",
          "على iPhone، لا تطلب اللعبة أبدًا إذنًا لتتبعك عبر التطبيقات والمواقع الأخرى.",
          "على Android، يمكنك حذف معرّف الإعلانات أو إعادة تعيينه من إعدادات جوالك.",
        ]
      },
      {
        title: "7) مشاركة المعلومات",
        content: [
          "نحن لا نبيع بياناتك الشخصية. قد تصل المعلومات إلى جهات أخرى في الحالات التالية فقط:",
          "Google، من خلال خدمة الإعلانات، كما هو موضح في القسم 3.",
          "Google، بصفتها مزود بريدنا الإلكتروني، عندما تراسلنا.",
          "إذا تطلب ذلك النظام أو أمر رسمي صحيح.",
          "لحماية حقوق الناس وسلامتهم، ومنع الاحتيال أو إساءة الاستخدام.",
        ],
        bold: "باستثناء خدمة إعلانات Google، لا توجد في اللعبة أي خدمة للتحليلات أو لتقارير الأعطال."
      },
      {
        title: "8) مدة الاحتفاظ بالبيانات",
        content: [
          "مدة الاحتفاظ بالبيانات هي:",
          "تبقى بيانات اللعب على جوالك إلى أن تحذف التطبيق أو تمسح بياناته. إذا كان جوالك يحفظ نسخًا احتياطية، فقد تبقى نسخة في نسختك الاحتياطية الخاصة.",
          "خيار «مسح كل التقدم» في الإعدادات يمسح المراحل التي أنهيتها ونجومك، ويُبقي عملاتك ومساعداتك.",
          "نحتفظ برسائل الدعم للمدة اللازمة للرد عليك والالتزام بالمتطلبات النظامية.",
          "تحتفظ Google ببيانات الإعلانات وفقًا لسياساتها.",
        ]
      },
      {
        title: "9) نقل البيانات بين الدول",
        content: "قد تعالج Google البيانات على خوادم في دول أخرى، بما في ذلك خارج المملكة العربية السعودية. عند حدوث ذلك، تنطبق المتطلبات النظامية ذات الصلة وضوابط Google."
      },
      {
        title: "10) خصوصية الأطفال",
        content: "هيكسا آوت غير موجهة للأطفال دون 13 سنة. لا نجمع عن علم بيانات شخصية من الأطفال دون 13 سنة. إذا كنت تعتقد أن طفلًا أرسل لنا بيانات شخصية، تواصل معنا وسنحذفها.",
        bold: "تطلب هيكسا آوت من Google إعلانات غير مخصصة فقط، لكل اللاعبين."
      },
      {
        title: "11) حقوقك",
        content: [
          "بحسب النظام المطبق في بلدك، ومنه نظام حماية البيانات الشخصية السعودي، قد يكون من حقك:",
          "معرفة البيانات الشخصية التي لدينا عنك وكيف نستخدمها.",
          "الحصول على نسخة منها.",
          "أن تطلب منا تصحيحها.",
          "أن تطلب منا حذفها.",
          "سحب موافقتك، إذا كنا نعتمد عليها.",
          "تقديم شكوى إلى الجهة المختصة بحماية البيانات في بلدك. في السعودية هي الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).",
        ],
        bold: "لاستخدام هذه الحقوق، راسلنا بالبريد الإلكتروني. ليس لدينا سوى الرسائل التي ترسلها لنا. بيانات لعبك موجودة على جوالك، وبيانات الإعلانات لدى Google."
      },
      {
        title: "12) الأمن",
        content: "نطبق تدابير تقنية وتنظيمية معقولة لحماية المعلومات. لا توجد طريقة نقل أو تخزين آمنة تمامًا."
      },
      {
        title: "13) تحديثات السياسة",
        content: "قد نقوم بتحديث هذه السياسة. النسخة الأحدث موجودة دائمًا في هذه الصفحة، وتاريخ آخر تحديث في أعلاها. يمكنك أيضًا فتحها من الإعدادات داخل اللعبة."
      },
      {
        title: "14) إخلاء المسؤولية",
        content: [
          "إلى أقصى حد يسمح به النظام المعمول به في المملكة العربية السعودية:",
          "الاستخدام على مسؤوليتك: يتم توفير هيكسا آوت كما هي وحسب التوفر. استخدامك للعبة يكون على مسؤوليتك الخاصة.",
          "عدم تقديم ضمانات: نخلي مسؤوليتنا عن أي ضمانات صريحة أو ضمنية، بما في ذلك ضمانات الرواج التجاري، والملاءمة لغرض معين، وعدم التعدي، إلا إذا كان استبعاد هذه الضمانات غير مسموح به نظاما.",
          "عدم المسؤولية عن الأضرار غير المباشرة: لا نتحمل أي مسؤولية عن الأضرار غير المباشرة أو العرضية أو الخاصة أو التبعية أو العقابية، أو عن أي خسارة في الأرباح أو الإيرادات أو السمعة أو توقف الأعمال أو فقدان البيانات أو تلف الجهاز.",
          "حد المسؤولية: إذا ثبتت مسؤوليتنا، فإن إجمالي مسؤوليتنا لا يتجاوز المبلغ الذي دفعته خلال الاثني عشر شهرا السابقة. إذا لم تدفع أي مبلغ، فإن إجمالي مسؤوليتنا لا يتجاوز 100 ريال سعودي.",
          "خدمات الأطراف الثالثة: لسنا مسؤولين عن خدمات أو محتوى أو مواقع الأطراف الثالثة، بما في ذلك شبكات الإعلانات مثل Google.",
          "الاستثناءات: لا يحد هذا الإخلاء من المسؤولية عن الاحتيال أو سوء السلوك العمدي، أو أي مسؤولية لا يجوز استبعادها بموجب الأنظمة المعمول بها.",
          "حقوقك في بلدك: إذا كنت تعيش خارج المملكة العربية السعودية، فهذا القسم لا يلغي أي حق يمنحك إياه نظام بلدك.",
        ]
      },
      {
        title: "15) التواصل",
        content: "المطور: Nuqat.app | الموقع: https://nuqat.app/"
      }
    ],
    sectionsEn: [
      {
        title: "1) Scope",
        content: "This Privacy Policy explains how Hexa Out handles information when you play the game on your phone, in any country."
      },
      {
        title: "2) No Account, No Sign In",
        content: "Hexa Out does not require registration, sign up, or sign in. You can play without creating an account. The game does not ask for your name, email, location, camera, microphone, photos, or contacts."
      },
      {
        title: "3) Information the Game Handles",
        content: "Hexa Out is designed to use as little data as possible. This is what it handles:",
        subsections: [
          {
            title: "A) Information we may receive",
            items: [
              "If you email us for support, we receive your email address and what you write.",
              "If you agreed in your phone's settings to share app reports with developers, Apple or Google may send us crash reports that do not name you.",
            ]
          },
          {
            title: "B) Game data, saved only on your phone",
            items: [
              "Finished levels, stars, best moves, hints used, coins, boosters, and settings such as sound, vibration, and language.",
              "This data stays on your phone. The game does not send it to us, and we cannot see it.",
              "Boosters are bought with coins from the game. Hexa Out has no purchases with real money.",
            ]
          },
          {
            title: "C) Data that goes to Google for ads",
            items: [
              "Hexa Out contains Google AdMob, a Google service that shows ads. The game may connect to Google when you open it and when it asks for an ad, even if no ad appears. Google may then collect:",
              "Device or app identifiers. On iPhone, the game does not ask to track you, so Google does not get the iPhone's advertising identifier from it. On Android, this can include the Advertising ID.",
              "IP address, which can show your approximate location.",
              "How you use the app and its ads, such as opening the app and seeing or tapping an ad.",
              "Device information, such as device type, system version, and language.",
              "Crash and performance data.",
            ]
          },
        ],
        bold: "Hexa Out asks Google for non-personalized ads only. These ads are not chosen based on your past activity. Google may still use the data above to show and measure ads, limit how often an ad repeats, prevent fraud, and improve its services.",
        link: { text: "How Google uses this data", url: "https://policies.google.com/technologies/partner-sites?hl=en" }
      },
      {
        title: "4) How We Use Information",
        content: [
          "We use information to:",
          "Run the game and save your progress on your phone.",
          "Answer your support messages.",
          "Show non-personalized ads, measure them, and earn income from them.",
          "Keep the game safe and prevent ad fraud.",
        ]
      },
      {
        title: "5) Legal Basis and Saudi PDPL",
        content: [
          "Saudi Arabia's Personal Data Protection Law (PDPL) applies to how we handle personal data. If you live in another country, its privacy law may also protect you. We handle personal data for these reasons:",
          "To give you what you asked for, such as an answer to your message.",
          "For our legitimate interests: keeping the game free through ads, safe, and protected from fraud.",
          "To follow the law when it requires us to.",
        ]
      },
      {
        title: "6) Ads and Your Choices",
        content: [
          "You have these choices:",
          "You can play offline. Ads do not load without an internet connection.",
          "On iPhone, the game never asks for permission to track you across other apps and websites.",
          "On Android, you can delete or reset the Advertising ID in your phone's settings.",
        ]
      },
      {
        title: "7) Sharing of Information",
        content: [
          "We do not sell your personal data. Information can reach others only in these cases:",
          "Google, through its ads service, as explained in section 3.",
          "Google, as our email provider, when you email us.",
          "If the law or a valid legal order requires it.",
          "To protect people's rights and safety, and to prevent fraud or abuse.",
        ],
        bold: "Apart from Google's ads service, the game has no analytics or crash reporting service."
      },
      {
        title: "8) Data Retention",
        content: [
          "How long data is kept:",
          "Game data stays on your phone until you delete the app or clear its data. If your phone makes backups, a copy may stay in your own backup.",
          "Reset All Progress in Settings clears your finished levels and stars, but keeps your coins and boosters.",
          "We keep support emails for as long as we need to answer you and meet legal obligations.",
          "Google keeps ads data according to its own policies.",
        ]
      },
      {
        title: "9) International Transfers",
        content: "Google may process data on servers in other countries, including outside Saudi Arabia. When that happens, applicable legal requirements and Google's safeguards apply."
      },
      {
        title: "10) Children's Privacy",
        content: "Hexa Out is not intended for children under 13. We do not knowingly collect personal data from children under 13. If you believe a child sent us personal data, contact us and we will delete it.",
        bold: "Hexa Out asks Google for non-personalized ads only, for every player."
      },
      {
        title: "11) Your Rights",
        content: [
          "Depending on the law where you live, including Saudi Arabia's PDPL, you may have the right to:",
          "Know what personal data we hold about you and how we use it.",
          "Get a copy of it.",
          "Ask us to correct it.",
          "Ask us to delete it.",
          "Withdraw your consent, where we rely on it.",
          "Complain to the data protection authority in your country. In Saudi Arabia, this is SDAIA.",
        ],
        bold: "To use these rights, email us. We hold only the messages you send us. Your game data is on your phone, and Google holds the ads data."
      },
      {
        title: "12) Security",
        content: "We use reasonable technical and organizational measures to protect information. No method of transmission or storage is fully secure."
      },
      {
        title: "13) Changes to This Policy",
        content: "We may update this policy. The latest version is always on this page, with the date of the last update at the top. You can also open it from Settings in the game."
      },
      {
        title: "14) Liability Disclaimer",
        content: [
          "To the maximum extent permitted by applicable law in the Kingdom of Saudi Arabia:",
          "Use at your own risk: Hexa Out is provided on an as is and as available basis. Your use of the game is at your own risk.",
          "No warranties: We disclaim all warranties, express or implied, including implied warranties of merchantability, fitness for a particular purpose, and non infringement, except where such disclaimers are not permitted under applicable law.",
          "No liability for indirect losses: We will not be liable for any indirect, incidental, special, consequential, exemplary, or punitive damages, or any loss of profits, revenue, goodwill, business interruption, data loss, or device damage.",
          "Liability cap: If we are found liable, our total aggregate liability will not exceed the amount you paid in the twelve months before the event. If you did not pay any amount, our total liability will not exceed 100 SAR.",
          "Third party services: We are not responsible for third party services, content, or websites, including advertising networks such as Google.",
          "Exceptions: Nothing in this disclaimer limits liability for fraud, intentional misconduct, or any liability that cannot be excluded under applicable law.",
          "Your local rights: If you live outside Saudi Arabia, this section does not take away any right that your local law gives you.",
        ]
      },
      {
        title: "15) Contact",
        content: "Developer: Nuqat.app | Website: https://nuqat.app/"
      }
    ]
  }
};

function renderSection(section: PrivacySection, isArabic: boolean) {
  const listDir = isArabic ? "pr-6" : "pl-6";

  return (
    <div key={section.title}>
      <h2 className={`text-xl font-semibold text-primary mt-8 mb-4 ${isArabic ? "font-arabic" : ""}`}>
        {section.title}
      </h2>
      {typeof section.content === "string" ? (
        <p className={isArabic ? "font-arabic" : ""}>{section.content}</p>
      ) : (
        <>
          <p className={isArabic ? "font-arabic" : ""}>{section.content[0]}</p>
          <ul className={`list-disc ${listDir} space-y-1 mt-2 ${isArabic ? "font-arabic" : ""}`}>
            {section.content.slice(1).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </>
      )}
      {section.subsections?.map((sub) => (
        <div key={sub.title} className="mt-4">
          <h3 className={`text-lg font-medium mb-2 ${isArabic ? "font-arabic" : ""}`}>{sub.title}</h3>
          <ul className={`list-disc ${listDir} space-y-1 ${isArabic ? "font-arabic" : ""}`}>
            {sub.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
      {section.bold && (
        <p className={`mt-2 font-semibold ${isArabic ? "font-arabic" : ""}`}>{section.bold}</p>
      )}
      {section.link && (
        <p className={`mt-2 ${isArabic ? "font-arabic" : ""}`}>
          <a href={section.link.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
            {section.link.text}
          </a>
        </p>
      )}
    </div>
  );
}

export function PrivacyPolicyAR() {
  const params = useParams<{ slug: string }>();
  const data = PRIVACY_DATA[params.slug];
  const contactEmail = useContactEmail();

  if (params.slug === "gurb") {
    return <GurbPrivacyPolicy language="ar" />;
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary mb-4 font-arabic">الصفحة غير موجودة</h1>
          <a href="/"><Button className="font-arabic gap-2"><ArrowRight className="w-4 h-4" />العودة للرئيسية</Button></a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8">
          <a href={`/${data.slug}`}>
            <Button variant="ghost" size="sm" className="gap-2 font-arabic" data-testid="button-back">
              <ArrowRight className="w-4 h-4" />
              العودة لصفحة التطبيق
            </Button>
          </a>
        </div>

        <article className="prose prose-slate max-w-none">
          <h1 className="text-3xl font-bold text-primary mb-2 font-arabic">
            سياسة الخصوصية وشروط الاستخدام لتطبيق {data.appNameArabic}
          </h1>

          {data.sectionsAr.length > 0 ? (
            <>
              <p className="text-muted-foreground mb-8 font-arabic">آخر تحديث: {data.lastUpdatedAr}</p>
              <p className="font-arabic">
                تنظم هذه الوثيقة استخدام تطبيق {data.appNameArabic}، وتوضح كيفية جمع البيانات واستخدامها وحمايتها.
              </p>
              {data.sectionsAr.map((section) => renderSection(section, true))}
              <h2 className="text-xl font-semibold text-primary mt-8 mb-4 font-arabic">معلومات التواصل</h2>
              {contactEmail && <p className="font-arabic">للاستفسارات: <a href={`mailto:${contactEmail}`} className="text-accent hover:underline">{contactEmail}</a></p>}
            </>
          ) : (
            <div className="mt-8 py-12 text-center">
              <p className="text-xl text-muted-foreground font-arabic">سياسة الخصوصية لتطبيق {data.appNameArabic} ستكون متاحة قريباً.</p>
              {contactEmail && <p className="text-muted-foreground mt-4 font-arabic">للاستفسارات: <a href={`mailto:${contactEmail}`} className="text-accent hover:underline">{contactEmail}</a></p>}
            </div>
          )}
        </article>

        {data.sectionsAr.length > 0 && (
          <div className="mt-8 pt-8 border-t border-border text-center">
            <Link href={`/${data.slug}/privacy-en`}>
              <Button variant="outline">View in English</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function PrivacyPolicyEN() {
  const params = useParams<{ slug: string }>();
  const data = PRIVACY_DATA[params.slug];
  const contactEmail = useContactEmail();

  if (params.slug === "gurb") {
    return <GurbPrivacyPolicy language="en" />;
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" dir="ltr">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary mb-4">Page Not Found</h1>
          <a href="/"><Button className="gap-2"><ArrowLeft className="w-4 h-4" />Back to Home</Button></a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="ltr">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8">
          <a href={`/${data.slug}`}>
            <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back">
              <ArrowLeft className="w-4 h-4" />
              Back to App
            </Button>
          </a>
        </div>

        <article className="prose prose-slate max-w-none">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Privacy Policy and Terms of Use for {data.appNameEnglish}
          </h1>

          {data.sectionsEn.length > 0 ? (
            <>
              <p className="text-muted-foreground mb-8">Last updated: {data.lastUpdated}</p>
              <p>
                This document governs the use of {data.appNameEnglish} and explains how personal data is handled.
              </p>
              {data.sectionsEn.map((section) => renderSection(section, false))}
              <h2 className="text-xl font-semibold text-primary mt-8 mb-4">Contact Information</h2>
              {contactEmail && <p>For questions: <a href={`mailto:${contactEmail}`} className="text-accent hover:underline">{contactEmail}</a></p>}
            </>
          ) : (
            <div className="mt-8 py-12 text-center">
              <p className="text-xl text-muted-foreground">The privacy policy for {data.appNameEnglish} will be available soon.</p>
              {contactEmail && <p className="text-muted-foreground mt-4">For inquiries: <a href={`mailto:${contactEmail}`} className="text-accent hover:underline">{contactEmail}</a></p>}
            </div>
          )}
        </article>

        {data.sectionsEn.length > 0 && (
          <div className="mt-8 pt-8 border-t border-border text-center">
            <Link href={`/${data.slug}/privacy-ar`}>
              <Button variant="outline" className="font-arabic">عرض بالعربية</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
