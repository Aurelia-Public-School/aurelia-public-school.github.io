// Aurelia Public School - Main JavaScript (Bilingual EN / ML + WhatsApp Enquiry)

const TRANSLATIONS = {
  en: {
    brandName: 'Aurelia',
    brandSub: 'Public School • Edavannappara',
    navHighlights: 'Highlights',
    navPedagogy: 'Learning Blend',
    navFees: 'Fees',
    navLocation: 'Location',
    navBrochure: 'Brochure',
    navAdmissions: 'Admissions 2027–28',

    heroBadge: 'Admissions Open 2027–28 • Pre-KG to 2nd Std.',
    heroTitle: 'Where Learning Meets <span>Character.</span>',
    heroQuote: '“The first nine years shape the next ninety.”',
    heroDesc: 'A CBSE curriculum school at Edavannappara near Elamaram, inspired by Japan & Finland’s finest early-childhood traditions. Grounded in 24 years of educational leadership, we nurture excellence with humanity.',
    heroCtaPrimary: 'Enquire for Admissions',
    heroCtaLocation: 'Campus Location',

    visionLabel: 'Our Vision',
    visionText: 'To Nurture Excellence with Humanity.',
    missionLabel: 'Our Mission',
    missionText: 'To Educate the Mind, Enrich the Heart, and Empower the Future.',

    hlBadge: 'Key Highlights',
    hlTitle: 'A Strong Foundation for Life',
    hlSub: 'CBSE Curriculum • Pre-KG to 2nd Std. — combining modern learning spaces, wholesome nutrition, and values-centred education.',
    hl1Title: 'Japan & Finland Inspired Pedagogy',
    hl1Desc: 'Holistic Pre-KG to 2nd Grade CBSE curriculum blending Japanese habits of cleanliness, calm classrooms, and discipline with Finland’s joyful, pressure-free learning.',
    hl2Title: 'Creative & Experiential Learning',
    hl2Desc: 'Activity-based modern classrooms encouraging curiosity, hands-on exploration, early literacy through phonics, and independent thinking.',
    hl3Title: 'Nutritious Food',
    hl3Desc: 'Healthy, freshly prepared balanced meals provided daily at school—taking away the morning lunchbox rush while building mindful dining habits.',
    hl4Title: 'AC Classrooms',
    hl4Desc: 'Fully air-conditioned, bright, and calm modern learning spaces designed for children’s comfort and focused attention through Kerala’s warm seasons.',
    hl5Title: 'Madrasa Education',
    hl5Desc: 'Value-based moral studies and religious education integrated within the school setting—two pathways in one convenient, peaceful campus.',
    hl6Title: 'Individual Attention & Care',
    hl6Desc: 'Guided by 24 years of educational leadership, including 17 years as a CBSE Principal—recognising every child’s uniqueness and supporting their pace.',

    pedBadge: 'Pedagogical Blend',
    pedTitle: "Synthesizing the World's Finest Traditions",
    pedSub: 'A thoughtful educational model combining structure with creativity and joy.',
    p1Title: 'CBSE Curriculum',
    p1Desc: 'Structured academic frameworks, clear milestones, and deep conceptual grounding.',
    p2Title: 'British Early Literacy',
    p2Desc: 'Synthetic phonics, early syllable mastery, and conversational English immersion.',
    p3Title: 'Finnish Joy',
    p3Desc: 'Pressure-free learning, emotional well-being, and nurturing natural childhood curiosity.',
    p4Title: 'Japanese Schooling',
    p4Desc: 'Orderly daily routines, shared cleanliness, punctuality, and mutual respect.',
    p5Title: 'Montessori & Froebel',
    p5Desc: 'Tactile sensory play, manipulative tools, and self-directed early exploration.',

    mealBadge: 'Parent-Friendly Innovation',
    mealTitle: 'Stress-Free Mornings with Daily Nutritious Meals',
    mealDesc: 'Modern parents face an exhausting morning rush trying to prepare and pack lunchboxes before school. Aurelia Public School provides wholesome, freshly prepared meals at school every day.',
    mealLi1: 'No early-morning panic to plan, cook, and pack lunchboxes',
    mealLi2: 'Fresh, balanced, hygienic nutrition tailored for growing children',
    mealLi3: 'Communal dining instills table etiquette, gratitude, and mindful eating',
    mealLi4: 'Promotes equality and eliminates peer food comparison',
    cohortTitle: 'Small, Attentive Cohort',
    cohortDesc: 'Intentionally scaled so every child in Pre-KG to 2nd Std. is personally known, closely observed, and supported with warmth in Edavannappara.',

    feeBadge: 'Transparent Pricing • 2027–28',
    feeTitle: 'Fee Structure',
    feeSub: 'Pre-KG to 2nd Std. — simple, equal 4-term installments with books included.',
    feeColCat: 'Category',
    feeColT1: '1st Term',
    feeColT2: '2nd Term',
    feeColT3: '3rd Term',
    feeColT4: '4th Term',
    feeColTotal: 'Annual Total',
    feeWithFood: 'With Food',
    feeWithFoodNote: 'Tuition + Books + Daily Meals',
    feeWithoutFood: 'Without Food',
    feeWithoutFoodNote: 'Tuition + Books',
    feeNote1: '<strong>₹45,000 / year</strong> includes Tuition Fee, Books, and freshly prepared daily nutritious meals (~₹75/school day).',
    feeNote2: '<strong>₹30,000 / year</strong> includes Tuition Fee and Books.',
    feeNote3: 'Paid in 4 equal quarterly installments. Uniforms and optional school transport are charged separately as applicable.',

    locBadge: 'Visit Our Campus',
    locTitle: 'Find Us in Edavannappara',
    locSub: 'Conveniently located on Elamaram Road, Edavannappara, Vazhakkad — come visit and meet our team.',
    locCardTitle: 'Aurelia Public School',
    locAddress: 'Elamaram Road, Edavannappara,<br>Vazhakkad, Kerala 673640, India',
    locAdmissionsLabel: 'Admissions 2027–28',
    locGradesVal: 'Pre-KG to 2nd Std. (CBSE)',
    locPhoneLabel: 'Call for Admissions',
    locEmailLabel: 'Email',
    locDirectionsBtn: 'Open in Google Maps ↗',

    ctaBadge: 'Admissions Open 2027–28',
    ctaTitle: "Begin Your Child's Journey at Aurelia",
    ctaDesc: 'Now welcoming enquiries for Pre-KG, LKG, UKG, 1st Std., and 2nd Std. Fill in your details below to connect directly with our admissions desk on WhatsApp.',
    phName: 'Parent / Guardian Name',
    phGrade: "Child's Age / Proposed Grade (Pre-KG – 2nd Std.)",
    phMsg: 'Specific questions or message (optional)',
    ctaBtn: 'Send Enquiry via WhatsApp',
    ctaOrCall: 'Or call us directly:',

    footerAbout: 'Where learning meets character.<br>CBSE Curriculum • Japan & Finland Inspired Education in Edavannappara, Kerala.',
    footerNavTitle: 'Navigation',
    footerContactTitle: 'Contact & Location',
    footerAddr: '<strong>Campus:</strong> Elamaram Road, Edavannappara, Vazhakkad, Kerala 673640',
    footerMotto: 'Where learning meets character'
  },

  ml: {
    brandName: 'ഒറീലിയ',
    brandSub: 'പബ്ലിക് സ്കൂൾ • എടവണ്ണപ്പാറ',
    navHighlights: 'സവിശേഷതകൾ',
    navPedagogy: 'പഠനരീതി',
    navFees: 'ഫീസ്',
    navLocation: 'ലൊക്കേഷൻ',
    navBrochure: 'ബ്രോഷർ',
    navAdmissions: 'അഡ്മിഷൻ 2027–28',

    heroBadge: 'അഡ്മിഷൻ ആരംഭിച്ചു 2027–28 • Pre-KG മുതൽ 2-ാം ക്ലാസ് വരെ',
    heroTitle: 'കുട്ടികളുടെ അടിത്തറ ഭദ്രമാക്കൂ — <span>ജീവിതത്തിലെ ഏറ്റവും മികച്ച തുടക്കം ഒറീലിയയിലൂടെ!</span>',
    heroQuote: '“ആദ്യത്തെ ഒൻപത് വർഷങ്ങൾ അടുത്ത തൊണ്ണൂറ് വർഷങ്ങളെ രൂപപ്പെടുത്തുന്നു.”',
    heroDesc: 'എടവണ്ണപ്പാറ എളമരത്തിന് സമീപം, ജപ്പാൻ & ഫിൻലാൻഡ് വിദ്യാഭ്യാസ രീതികളിൽ പ്രചോദനം ഉൾക്കൊണ്ട CBSE സ്കൂൾ. 24 വർഷത്തെ വിദ്യാഭ്യാസ പരിചയത്തിന്റെ കരുത്തോടെ, അറിവും മൂല്യങ്ങളും ഒത്തുചേരുന്ന മികച്ച പഠനാന്തരീക്ഷം.',
    heroCtaPrimary: 'അഡ്മിഷൻ അന്വേഷിക്കുക',
    heroCtaLocation: 'സ്കൂൾ ലൊക്കേഷൻ',

    visionLabel: 'ഞങ്ങളുടെ ദർശനം (Vision)',
    visionText: 'മനുഷ്യത്വത്തോടുകൂടിയ മികവ് വളർത്തിയെടുക്കുക.',
    missionLabel: 'ഞങ്ങളുടെ ലക്ഷ്യം (Mission)',
    missionText: 'മനസ്സിനെ പ്രബുദ്ധമാക്കുക, ഹൃദയത്തെ സമ്പന്നമാക്കുക, ഭാവിയെ ശാക്തീകരിക്കുക.',

    hlBadge: 'പ്രധാന സവിശേഷതകൾ',
    hlTitle: 'ജീവിതത്തിന് കരുത്തുറ്റ അടിത്തറ',
    hlSub: 'CBSE കരിക്കുലം • Pre-KG മുതൽ 2-ാം ക്ലാസ് വരെ — ആധുനിക ക്ലാസ്മുറികളും പോഷകാഹാരവും മൂല്യാധിഷ്ഠിത വിദ്യാഭ്യാസവും ഒരുമിച്ച്.',
    hl1Title: 'ജപ്പാൻ & ഫിൻലാൻഡ് പ്രചോദിത പഠനരീതി',
    hl1Desc: 'ജാപ്പനീസ് അച്ചടക്കവും വൃത്തിയും ശാന്തമായ ക്ലാസ്മുറികളും ഫിൻലാൻഡിന്റെ സന്തോഷകരവും സമ്മർദ്ദരഹിതവുമായ പഠനരീതിയും സംയോജിപ്പിച്ച സമഗ്ര CBSE പാഠ്യപദ്ധതി.',
    hl2Title: 'ക്രിയേറ്റീവ് & എക്സ്പീരിയൻഷ്യൽ ലേണിംഗ്',
    hl2Desc: 'കുട്ടികളുടെ ജിജ്ഞാസയും സർഗ്ഗാത്മകതയും സ്വതന്ത്ര ചിന്തയും വളർത്തുന്ന ആക്റ്റിവിറ്റി അധിഷ്ഠിത ആധുനിക ക്ലാസ്മുറികൾ.',
    hl3Title: 'പോഷകസമൃദ്ധമായ ഭക്ഷണം',
    hl3Desc: 'വളരുന്ന കുട്ടികൾക്കായി സ്കൂളിൽ തന്നെ ദിവസേന തയ്യാറാക്കുന്ന ആരോഗ്യകരവും സമീകൃതവുമായ ഭക്ഷണം.',
    hl4Title: 'AC ക്ലാസ്മുറികൾ',
    hl4Desc: 'കുട്ടികൾക്ക് സുഖകരവും ഏകാഗ്രവുമായ പഠനാനുഭവം നൽകുന്ന പൂർണ്ണമായും എയർ കണ്ടീഷൻ ചെയ്ത ആധുനിക ക്ലാസ്മുറികൾ.',
    hl5Title: 'മദ്രസ വിദ്യാഭ്യാസം',
    hl5Desc: 'സ്കൂൾ അന്തരീക്ഷത്തിൽ തന്നെ സംയോജിപ്പിച്ച മൂല്യാധിഷ്ഠിത ധാർമ്മിക-മത പഠന സൗകര്യം — രണ്ട് പഠനമാർഗ്ഗങ്ങളും ഒരിടത്ത്.',
    hl6Title: 'വ്യക്തിഗത ശ്രദ്ധയും കരുതലും',
    hl6Desc: '17 വർഷം CBSE പ്രിൻസിപ്പലായിരുന്നതുൾപ്പെടെ 24 വർഷത്തെ വിദ്യാഭ്യാസ നേതൃത്വത്തിന്റെ പിൻബലത്തോടെ ഓരോ കുട്ടിക്കും പ്രത്യേക ശ്രദ്ധ.',

    pedBadge: 'പഠനരീതിയുടെ സംയോജനം',
    pedTitle: 'ലോകത്തിലെ മികച്ച വിദ്യാഭ്യാസ മാതൃകകളുടെ സമന്വയം',
    pedSub: 'അക്കാദമിക് മികവും സർഗ്ഗാത്മകതയും സന്തോഷവും ഒത്തുചേരുന്ന പഠനമാതൃക.',
    p1Title: 'CBSE കരിക്കുലം',
    p1Desc: 'വ്യക്തമായ പാഠ്യഘടനയും ശക്തമായ അടിസ്ഥാന ആശയങ്ങളും.',
    p2Title: 'ബ്രിട്ടീഷ് ഏർളി ലിറ്ററസി',
    p2Desc: 'ഫോണിക്സിലൂടെയുള്ള വായനാശേഷിയും സ്വാഭാവിക ഇംഗ്ലീഷ് ആശയവിനിമയവും.',
    p3Title: 'ഫിന്നിഷ് ആനന്ദപഠനം',
    p3Desc: 'സമ്മർദ്ദമില്ലാത്ത പഠനവും വൈകാരിക വളർച്ചയും ജിജ്ഞാസയും.',
    p4Title: 'ജാപ്പനീസ് സ്കൂൾ സംസ്കാരം',
    p4Desc: 'വൃത്തി, കൃത്യനിഷ്ഠ, പരസ്പര ബഹുമാനം, നല്ല ശീലങ്ങൾ.',
    p5Title: 'മോണ്ടിസോറി & ഫ്രോബൽ',
    p5Desc: 'കളിയിലൂടെയും അനുഭവത്തിലൂടെയുമുള്ള പ്രാരംഭ പഠനം.',

    mealBadge: 'രക്ഷിതാക്കൾക്ക് ആശ്വാസം',
    mealTitle: 'സമ്മർദ്ദരഹിത പ്രഭാതങ്ങൾ — സ്കൂളിൽ തന്നെ പോഷകാഹാരം',
    mealDesc: 'രാവിലെ ടിഫിൻ ബോക്സ് തയ്യാറാക്കാനുള്ള തിരക്ക് രക്ഷിതാക്കൾക്ക് വലിയ വെല്ലുവിളിയാണ്. ഒറീലിയയിൽ ദിവസേന ശുചിത്വത്തോടെ തയ്യാറാക്കുന്ന സമീകൃത ഭക്ഷണം ലഭ്യമാക്കുന്നു.',
    mealLi1: 'രാവിലെ ലഞ്ച് ബോക്സ് തയ്യാറാക്കാനുള്ള തിരക്കില്ല',
    mealLi2: 'കുട്ടികളുടെ വളർച്ചയ്ക്ക് അനുയോജ്യമായ പോഷകസമൃദ്ധവും ശുചിത്വമുള്ളതുമായ ഭക്ഷണം',
    mealLi3: 'ഒരുമിച്ചിരുന്ന് ഭക്ഷണം കഴിക്കുന്നതിലൂടെ നല്ല ശീലങ്ങളും നന്ദിബോധവും',
    mealLi4: 'കുട്ടികൾക്കിടയിൽ സമത്വബോധം വളർത്തുന്നു',
    cohortTitle: 'ഓരോ കുട്ടിക്കും പ്രത്യേക ശ്രദ്ധ',
    cohortDesc: 'Pre-KG മുതൽ 2-ാം ക്ലാസ് വരെയുള്ള ഓരോ കുട്ടിയെയും അടുത്തറിഞ്ഞ് സ്നേഹത്തോടെയും കരുതലോടെയും വളർത്തുന്ന അന്തരീക്ഷം.',

    feeBadge: 'സുതാര്യമായ ഫീസ് ഘടന • 2027–28',
    feeTitle: 'ഫീസ് വിവരങ്ങൾ',
    feeSub: 'Pre-KG മുതൽ 2-ാം ക്ലാസ് വരെ — പുസ്തകങ്ങൾ ഉൾപ്പെടെ 4 തുല്യ തവണകളായി അടയ്ക്കാം.',
    feeColCat: 'വിഭാഗം',
    feeColT1: '1-ാം ടേം',
    feeColT2: '2-ാം ടേം',
    feeColT3: '3-ാം ടേം',
    feeColT4: '4-ാം ടേം',
    feeColTotal: 'ആകെ (വാർഷികം)',
    feeWithFood: 'ഭക്ഷണം സഹിതം',
    feeWithFoodNote: 'ട്യൂഷൻ + പുസ്തകങ്ങൾ + ദിവസേന ഭക്ഷണം',
    feeWithoutFood: 'ഭക്ഷണം കൂടാതെ',
    feeWithoutFoodNote: 'ട്യൂഷൻ + പുസ്തകങ്ങൾ',
    feeNote1: '<strong>₹45,000 / വർഷം</strong> — ട്യൂഷൻ ഫീസ്, പുസ്തകങ്ങൾ, സ്കൂളിൽ തയ്യാറാക്കുന്ന ദിവസേനയുള്ള പോഷകാഹാരം എന്നിവ ഉൾപ്പെടുന്നു.',
    feeNote2: '<strong>₹30,000 / വർഷം</strong> — ട്യൂഷൻ ഫീസും പുസ്തകങ്ങളും ഉൾപ്പെടുന്നു.',
    feeNote3: '4 തുല്യ തവണകളായി അടയ്ക്കാം. യൂണിഫോമും ഓപ്ഷണൽ സ്കൂൾ ട്രാൻസ്പോർട്ടും ആവശ്യാനുസരണം പ്രത്യേകം.',

    locBadge: 'ക്യാമ്പസ് സന്ദർശിക്കൂ',
    locTitle: 'എടവണ്ണപ്പാറയിലെ ഞങ്ങളുടെ ക്യാമ്പസ്',
    locSub: 'എളമരം റോഡ്, എടവണ്ണപ്പാറ, വാഴക്കാട് — നേരിട്ട് സന്ദർശിച്ച് ഞങ്ങളോട് സംസാരിക്കൂ.',
    locCardTitle: 'ഒറീലിയ പബ്ലിക് സ്കൂൾ',
    locAddress: 'എളമരം റോഡ്, എടവണ്ണപ്പാറ,<br>വാഴക്കാട്, കേരളം 673640',
    locAdmissionsLabel: 'അഡ്മിഷൻ 2027–28',
    locGradesVal: 'Pre-KG മുതൽ 2-ാം ക്ലാസ് വരെ (CBSE)',
    locPhoneLabel: 'അഡ്മിഷന് വിളിക്കുക',
    locEmailLabel: 'ഇമെയിൽ',
    locDirectionsBtn: 'Google Maps-ൽ തുറക്കുക ↗',

    ctaBadge: 'അഡ്മിഷൻ ആരംഭിച്ചു 2027–28',
    ctaTitle: 'നിങ്ങളുടെ കുഞ്ഞിന്റെ മികച്ച തുടക്കം ഒറീലിയയിലൂടെ',
    ctaDesc: 'Pre-KG, LKG, UKG, 1-ാം ക്ലാസ്, 2-ാം ക്ലാസ് എന്നിവയിലേക്ക് അഡ്മിഷൻ അന്വേഷിക്കാം. താഴെ വിവരങ്ങൾ നൽകി WhatsApp-ലൂടെ നേരിട്ട് ബന്ധപ്പെടൂ.',
    phName: 'രക്ഷിതാവിന്റെ പേര്',
    phGrade: 'കുട്ടിയുടെ പ്രായം / ക്ലാസ് (Pre-KG – 2nd Std.)',
    phMsg: 'ചോദ്യങ്ങളോ സന്ദേശമോ (നിർബന്ധമില്ല)',
    ctaBtn: 'WhatsApp-ലൂടെ അന്വേഷിക്കുക',
    ctaOrCall: 'നേരിട്ട് വിളിക്കാൻ:',

    footerAbout: 'അറിവും സ്വഭാവരൂപീകരണവും ഒത്തുചേരുന്നിടം.<br>CBSE കരിക്കുലം • ജപ്പാൻ & ഫിൻലാൻഡ് പ്രചോദിത വിദ്യാഭ്യാസം, എടവണ്ണപ്പാറ.',
    footerNavTitle: 'ലിങ്കുകൾ',
    footerContactTitle: 'ബന്ധപ്പെടാൻ',
    footerAddr: '<strong>ക്യാമ്പസ്:</strong> എളമരം റോഡ്, എടവണ്ണപ്പാറ, വാഴക്കാട്, കേരളം 673640',
    footerMotto: 'Where learning meets character'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Language Switcher (supports ?lang=ml or ?lang=en + localStorage)
  let currentLang = 'en';
  const langButtons = document.querySelectorAll('.lang-btn');

  function applyLanguage(lang, persist = true) {
    if (!TRANSLATIONS[lang]) lang = 'en';
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = TRANSLATIONS[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    langButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    if (persist) {
      try {
        localStorage.setItem('aurelia_lang', lang);
      } catch (_) {}
      const url = new URL(window.location.href);
      if (lang === 'ml') {
        url.searchParams.set('lang', 'ml');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState({}, '', url);
    }
  }

  // Detect initial language from URL param first, then localStorage
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = urlParams.get('lang');
  let savedLang = null;
  try {
    savedLang = localStorage.getItem('aurelia_lang');
  } catch (_) {}

  const initialLang = (urlLang === 'ml' || urlLang === 'en')
    ? urlLang
    : (savedLang === 'ml' ? 'ml' : 'en');
  applyLanguage(initialLang, false);

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'), true);
    });
  });

  // Mobile Nav Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });
  }

  // Smooth Scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          if (mainNav && mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
          }
        }
      }
    });
  });

  // WhatsApp Admissions Inquiry Form Handler
  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const parentName = document.getElementById('parentName')?.value.trim() || '';
      const childGrade = document.getElementById('childGrade')?.value.trim() || '';
      const parentMessage = document.getElementById('parentMessage')?.value.trim() || '';

      let text = currentLang === 'ml'
        ? 'നമസ്കാരം ഒറീലിയ പബ്ലിക് സ്കൂൾ,\n2027–28 അഡ്മിഷനെക്കുറിച്ച് അറിയാൻ താല്പര്യമുണ്ട്.'
        : 'Hello Aurelia Public School,\nI would like to enquire about Admissions 2027–28.';

      if (parentName) {
        text += currentLang === 'ml'
          ? `\n\n• രക്ഷിതാവിന്റെ പേര്: ${parentName}`
          : `\n\n• Parent / Guardian: ${parentName}`;
      }
      if (childGrade) {
        text += currentLang === 'ml'
          ? `\n• കുട്ടിയുടെ പ്രായം / ക്ലാസ്: ${childGrade}`
          : `\n• Child's Age / Proposed Grade: ${childGrade}`;
      }
      if (parentMessage) {
        text += currentLang === 'ml'
          ? `\n• സന്ദേശം: ${parentMessage}`
          : `\n• Note: ${parentMessage}`;
      }

      const whatsappUrl = `https://wa.me/919745483774?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
    });
  }
});
