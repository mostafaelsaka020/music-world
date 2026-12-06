/* =========================================================
   MUSIC WORLD - APP (السلوك المشترك لكل الصفحات)
   ---------------------------------------------------------
   الملف ده بيشتغل في كل صفحات الموقع، وكل جزء بيشتغل بس لو العنصر بتاعه موجود في الصفحة.
========================================================= */

// رقم الواتساب (بصيغة دولية من غير +)
const WHATSAPP_NUMBER = '971562203929';

// الإيميل اللي بتوصله التسجيلات (عن طريق FormSubmit المجاني)
// أول تسجيل تجريبي هيبعتلك إيميل تأكيد، دوس على اللينك مرة واحدة بس
const FORM_EMAIL = 'mostafaelsaka020@gmail.com';

// رابط الـ AI Worker بعد ما تنشره على Cloudflare (شوف ai-worker/worker.js)
// لو سيبته فاضي، المساعد بيشتغل بقاعدة المعلومات الجاهزة (من غير AI ومن غير أي تكلفة)
const AI_ENDPOINT = '';

const STORAGE_KEY = 'musicWorldRegistration';
const PAGE = document.body.getAttribute('data-page') || '';

function whatsappUrl(text) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');
}

/* ---------- TEXT HELPERS ---------- */

// بيطبّع النص عشان البحث يشتغل بالعربي والإنجليزي بدون حساسية للتشكيل أو الهمزات
function normalizeText(text) {
    return String(text)
        .toLowerCase()
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[\u0623\u0625\u0622]/g, '\u0627')
        .replace(/\u0629/g, '\u0647')
        .replace(/\u0649/g, '\u064A')
        .trim();
}

/* ---------- HEADER / MOBILE MENU ---------- */

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const siteHeader = document.querySelector('.header');

if (menuToggle && navLinks) {

    function setMenu(open) {
        navLinks.classList.toggle('active', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        menuToggle.querySelector('i').className = open
            ? 'fa-solid fa-xmark'
            : 'fa-solid fa-bars';
    }

    menuToggle.addEventListener('click', () => {
        setMenu(!navLinks.classList.contains('active'));
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1180) setMenu(false);
    });
}

if (siteHeader) {
    const onScroll = () => siteHeader.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* ---------- INSTRUMENT CARDS + INFO POPUP ---------- */

renderInstrumentCards();

const instrumentModal = document.getElementById('instrumentModal');
const modalClose = document.getElementById('modalClose');
const modalBook = document.getElementById('modalBook');
const modalWhatsapp = document.getElementById('modalWhatsapp');

let modalOpener = null;

function openModal(key, opener) {
    const info = instrumentInfo[key];
    if (!info) return;

    const modalImg = document.getElementById('modalImg');
    const modalVisual = document.getElementById('modalVisual');

    if (info.img) {
        modalImg.onerror = () => {
            modalImg.hidden = true;
            modalVisual.textContent = info.emoji;
            modalVisual.hidden = false;
        };
        modalImg.src = info.img;
        modalImg.alt = info.title;
        modalImg.hidden = false;
        modalVisual.hidden = true;
    } else {
        modalImg.hidden = true;
        modalVisual.textContent = info.emoji;
        modalVisual.hidden = false;
    }

    document.getElementById('modalTitle').textContent = info.title + ' Lessons at Your Home';
    document.getElementById('modalDesc').textContent = info.desc;
    document.getElementById('modalTip').textContent = info.tip;

    const list = document.getElementById('modalLearn');
    list.innerHTML = '';
    info.learn.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
    });

    modalOpener = opener;
    modalBook.href = 'register.html?instrument=' + encodeURIComponent(key);
    modalWhatsapp.href = whatsappUrl('Hello Music World, I would like to know more about ' + info.title + ' lessons at home.');

    instrumentModal.hidden = false;
    document.body.classList.add('modal-open');
    instrumentModal.querySelector('.modal-box').scrollTop = 0;
    modalClose.focus();
}

function closeModal() {
    if (instrumentModal.hidden) return;
    instrumentModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (modalOpener) modalOpener.focus({ preventScroll: true });
}

document.querySelectorAll('.instrument-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.instrument, card));
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(card.dataset.instrument, card);
        }
    });
});

modalClose.addEventListener('click', closeModal);

instrumentModal.addEventListener('click', e => {
    if (e.target === instrumentModal) closeModal();
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

// أي زرار في الصفحة عليه data-open-instrument بيفتح نافذة المعلومات بتاعت الآلة
document.querySelectorAll('[data-open-instrument]').forEach(el => {
    el.addEventListener('click', e => {
        e.preventDefault();
        openModal(el.getAttribute('data-open-instrument'), el);
    });
});

/* ---------- INSTRUMENT SEARCH (instruments page) ---------- */

const searchInput = document.getElementById('instrumentSearch');
const searchEmpty = document.getElementById('searchEmpty');
const resetFilterBtn = document.getElementById('resetFilter');

function filterInstruments() {
    if (!searchInput) return;

    const query = normalizeText(searchInput.value);
    let visible = 0;

    document.querySelectorAll('.instrument-card').forEach(card => {
        const haystack = normalizeText(
            card.dataset.keywords + ' ' + card.querySelector('h3').textContent + ' ' + card.querySelector('p').textContent
        );
        const match = !query || haystack.includes(query);
        card.hidden = !match;
        if (match) visible++;
    });

    if (searchEmpty) searchEmpty.hidden = visible !== 0;
    if (resetFilterBtn) resetFilterBtn.hidden = !query;
}

if (searchInput) {
    searchInput.addEventListener('input', filterInstruments);

    // لو جاي من أشكال الهيرو أو من لينك فيه ?q=guitar
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) {
        searchInput.value = q;
        filterInstruments();
    }
}

if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
        searchInput.value = '';
        filterInstruments();
        searchInput.focus();
    });
}

/* ---------- MUSIC ADVISOR ---------- */

const advisorToggle = document.getElementById('advisorToggle');
const advisorPanel = document.getElementById('advisorPanel');
const advisorClose = document.getElementById('advisorClose');
const advisorLangBtn = document.getElementById('advisorLang');
const advisorSub = document.getElementById('advisorSub');
const advisorMessages = document.getElementById('advisorMessages');
const advisorChips = document.getElementById('advisorChips');
const advisorForm = document.getElementById('advisorForm');
const advisorInput = document.getElementById('advisorInput');
const advisorCta = document.getElementById('advisorCta');

let advisorLang = 'en';
const advisorState = { age: null, range: null, goal: null, name: '', started: false };
const advisorHistory = [];
let chipsBuilder = () => [];

/* ----- texts (English / Arabic) ----- */

const UI = {
    en: {
        sub: 'Find the right instrument',
        langLabel: 'عربي',
        placeholder: 'Ask anything about learning music...',
        greet: 'Hi! I am the Music Advisor of Music World.\n\nI can help you pick the right instrument for lessons at your home, and answer your questions about learning music.\n\nHow can I help you?',
        menuAsk: 'What would you like to do?',
        chipChoose: 'Choose an instrument by age',
        chipTopics: 'Browse music topics',
        askAge: ['How old is the student?', 'Sure! How old is the student?', 'Let us start with the age. How old is the student?'],
        goalAsk: ['Nice! What does the student enjoy or want to do with music?', 'Got it. And what kind of music or playing does the student enjoy?', 'Great. What would the student love to do with music?'],
        matching: ['Great, let me match that with the age...', 'Perfect, give me a second to think about it...', 'Okay, let me see what fits best...'],
        adult: 'an adult student',
        aged: 'a student aged ',
        suggest: 'Here is what I would suggest for ',
        best: 'Best match',
        details: 'Details',
        book: 'Book ',
        bookLesson: 'Book a lesson',
        closing: 'Every student is different. At the first lesson at your home, our teacher will check the student and help you finalize the choice.',
        whatsapp: 'Chat on WhatsApp',
        startOver: 'Start over',
        topicsPick: 'Pick a topic:',
        questionPick: 'Choose a question:',
        backTopics: 'All topics',
        mainMenu: 'Main menu',
        noMatch: ['I am not sure about that one. You can pick a topic below, or ask our team on WhatsApp.', 'Hmm, I do not have a good answer for that. Pick a topic below, or our team can help you directly on WhatsApp.'],
        ageUnder3: 'Our registration starts from age 3. For younger children, please message us on WhatsApp and we will advise you.',
        aiError: 'Sorry, I could not answer right now. You can reach us on WhatsApp: +971 56 220 3929',
        switched: 'Okay, we will continue in English.',
        askQuestion: 'Ask a question',
        years: ' years',
        waChoose: 'Hello Music World, I would like help choosing an instrument.',
        waAsk: 'Hello Music World, I have a question.',
        suggestName: '{name}, here is what I would suggest for ',
        stGreet: ['Hi there! How can I help you today?', 'Hello! Nice to have you here. How can I help?'],
        stGreetName: 'Hi {name}! How can I help you today?',
        stHow: 'I am doing great, thank you for asking! How can I help you with music today?',
        stThanks: ['You are welcome! Anything else I can help with?', 'My pleasure! Let me know if you have more questions.'],
        stBye: 'Goodbye! Hope to see you in a lesson soon.',
        stWho: 'I am the automated Music Advisor of Music World, not a real person. I can help you choose an instrument and answer music questions, and for anything personal our team is on WhatsApp.',
        stName: 'Nice to meet you, {name}! How can I help you today?'
    },
    ar: {
        sub: 'اختار الآلة المناسبة',
        langLabel: 'English',
        placeholder: 'اسأل أي حاجة عن تعلّم الموسيقى...',
        greet: 'أهلاً! أنا مستشار الموسيقى في Music World.\n\nأقدر أساعدك تختار الآلة المناسبة لدروس في بيتك، وأجاوب على أسئلتك عن تعلّم الموسيقى.\n\nأقدر أساعدك بإيه؟',
        menuAsk: 'تحب تعمل إيه؟',
        chipChoose: 'اختار آلة حسب السن',
        chipTopics: 'تصفّح موضوعات الموسيقى',
        askAge: ['كام سن الطالب؟', 'تمام، كام سن الطالب؟', 'نبدأ بالسن. الطالب عمره كام؟'],
        goalAsk: ['تمام! الطالب بيحب إيه أو عايز يعمل إيه بالموسيقى؟', 'فهمت. وإيه نوع الموسيقى أو العزف اللي الطالب بيحبه؟', 'حلو. الطالب نفسه يعمل إيه بالموسيقى؟'],
        matching: ['حلو، هطابق ده مع السن...', 'تمام، ثواني أفكر في الأنسب...', 'ماشي، خليني أشوف إيه الأنسب...'],
        adult: 'لطالب بالغ',
        aged: 'لطالب عمره ',
        suggest: 'ده اللي أرشحه ',
        best: 'الأفضل',
        details: 'تفاصيل',
        book: 'احجز ',
        bookLesson: 'احجز درس',
        closing: 'كل طالب مختلف. في أول درس في بيتك، المدرس هيتعرّف على الطالب ويساعدك تحسم الاختيار.',
        whatsapp: 'كلمنا على واتساب',
        startOver: 'ابدأ من جديد',
        topicsPick: 'اختار موضوع:',
        questionPick: 'اختار سؤال:',
        backTopics: 'كل الموضوعات',
        mainMenu: 'القائمة الرئيسية',
        noMatch: ['مش متأكد من ده. تقدر تختار موضوع من تحت، أو تسأل فريقنا على واتساب.', 'همم، معنديش إجابة كويسة على ده. اختار موضوع من تحت، أو فريقنا يساعدك مباشرة على واتساب.'],
        ageUnder3: 'التسجيل عندنا بيبدأ من سن 3 سنين. للأطفال الأصغر، ابعتلنا على واتساب ونفيدك.',
        aiError: 'آسف، مقدرتش أرد دلوقتي. تقدر تكلمنا على واتساب: +971 56 220 3929',
        switched: 'تمام، هنكمل بالعربي.',
        askQuestion: 'اسأل سؤال',
        years: ' سنة',
        waChoose: 'Hello Music World, I would like help choosing an instrument.',
        waAsk: 'Hello Music World, I have a question.',
        suggestName: '{name}، ده اللي أرشحه ',
        stGreet: ['أهلاً وسهلاً! أقدر أساعدك بإيه؟', 'مرحباً بيك! تحب أساعدك في إيه؟'],
        stGreetName: 'أهلاً {name}! أقدر أساعدك بإيه؟',
        stHow: 'الحمد لله تمام، شكراً على سؤالك! أقدر أساعدك بإيه في الموسيقى؟',
        stThanks: ['العفو! تحب أساعدك في حاجة تانية؟', 'تحت أمرك! لو عندك أي سؤال تاني أنا موجود.'],
        stBye: 'مع السلامة! نتمنى نشوفك في أقرب درس.',
        stWho: 'أنا المستشار الآلي لـ Music World، مش شخص حقيقي. أقدر أساعدك تختار الآلة وأجاوب على أسئلة الموسيقى، ولأي حاجة شخصية فريقنا موجود على واتساب.',
        stName: 'تشرفنا يا {name}! أقدر أساعدك بإيه؟'
    }
};

// لو النص عبارة عن قايمة (array) بيختار واحد عشوائي، عشان الردود متبقاش مكررة
function t(key) {
    const v = UI[advisorLang][key];
    return Array.isArray(v) ? v[Math.floor(Math.random() * v.length)] : v;
}

const AGE_OPTIONS = [
    { age: 4,  en: '3 - 5 years',   ar: 'من 3 إلى 5 سنوات' },
    { age: 7,  en: '6 - 8 years',   ar: 'من 6 إلى 8 سنوات' },
    { age: 10, en: '9 - 12 years',  ar: 'من 9 إلى 12 سنة' },
    { age: 15, en: '13 - 17 years', ar: 'من 13 إلى 17 سنة' },
    { age: 25, en: 'Adult (18+)',   ar: 'بالغ (18+)' }
];

const GOAL_OPTIONS = [
    { key: 'songs',     en: 'Playing songs & singing along', ar: 'عزف أغاني والغنا معاها' },
    { key: 'classical', en: 'Classical music',               ar: 'الموسيقى الكلاسيكية' },
    { key: 'oriental',  en: 'Arabic / oriental music',       ar: 'الموسيقى العربية والشرقية' },
    { key: 'rhythm',    en: 'Rhythm & energy',               ar: 'الإيقاع والطاقة' },
    { key: 'band',      en: 'Playing in a band',             ar: 'العزف في فرقة' },
    { key: 'unsure',    en: 'Not sure yet',                  ar: 'لسه مش متأكد' }
];

const GOAL_BONUS = {
    songs:     ['classical', 'piano', 'vocal', 'keyboard'],
    classical: ['piano', 'violin', 'classical'],
    oriental:  ['violin', 'keyboard', 'accordion', 'cajon', 'vocal', 'mandolin'],
    rhythm:    ['drums', 'cajon', 'bass'],
    band:      ['electric', 'bass', 'drums', 'keyboard'],
    unsure:    []
};

// الدرجات من 0 لـ 3 حسب مناسبة الآلة للسن
const AGE_SCORES = {
    '3-5':   { piano: 3, keyboard: 3, vocal: 2, cajon: 2, violin: 2, drums: 1, recorder: 1, classical: 0, electric: 0, bass: 0, mandolin: 0, accordion: 0 },
    '6-8':   { piano: 3, keyboard: 3, recorder: 3, cajon: 3, vocal: 2, violin: 2, classical: 2, drums: 2, electric: 1, mandolin: 1, accordion: 1, bass: 0 },
    '9-12':  { piano: 3, keyboard: 3, vocal: 3, cajon: 3, classical: 3, electric: 3, drums: 3, recorder: 2, violin: 2, bass: 2, mandolin: 2, accordion: 2 },
    '13-17': { piano: 3, keyboard: 3, vocal: 3, cajon: 3, classical: 3, electric: 3, drums: 3, violin: 3, bass: 3, mandolin: 2, accordion: 2, recorder: 1 },
    'adult': { piano: 3, vocal: 3, cajon: 3, classical: 3, electric: 3, bass: 3, keyboard: 2, drums: 2, violin: 2, mandolin: 2, accordion: 2, recorder: 1 }
};

// الأسماء مأخوذة من instruments.js
const INSTRUMENT_NAMES = {};
Object.keys(instrumentInfo).forEach(key => {
    INSTRUMENT_NAMES[key] = { en: instrumentInfo[key].title, ar: instrumentInfo[key].ar };
});

const REASONS = {
    electric: {
        en: 'The sound of rock, pop and blues. Thin strings are easier on the fingers, and you can play riffs and solos soon.',
        ar: 'صوت الروك والبوب والبلوز. أوتاره الرفيعة أريح للصوابع، وتقدر تعزف ريفات وسولو بسرعة.'
    },
    classical: {
        en: 'Nylon strings are gentle on the fingers, so it is a great start for songs, chords and classical pieces.',
        ar: 'أوتار النايلون ألطف على الصوابع، فهو بداية ممتازة للأغاني والأكوردات والمقطوعات الكلاسيكية.'
    },
    bass: {
        en: 'The backbone of a band: it connects rhythm and harmony, and simple bass lines are quick to learn.',
        ar: 'عمود الفرقة: بيربط الإيقاع بالهارموني، وخطوط الباس البسيطة سريعة التعلّم.'
    },
    violin: {
        en: 'Beautiful classical and oriental sound that builds a great ear and discipline. It needs a little patience at the beginning.',
        ar: 'صوت كلاسيكي وشرقي جميل بيبني سمع كويس وانضباط. ومحتاج شوية صبر في البداية.'
    },
    piano: {
        en: 'Easy to start (every note is laid out in front of you) and it builds a strong music foundation for any other instrument.',
        ar: 'سهل في البداية (كل النغمات قدامك مرتبة) وبيبني أساس موسيقي قوي لأي آلة تانية.'
    },
    keyboard: {
        en: 'Flexible and affordable: many sounds and rhythms, volume control with headphones, and the skills transfer to piano.',
        ar: 'مرن وفي المتناول: أصوات وإيقاعات كتير، وتحكم في الصوت مع سماعات، والمهارات بتتنقل للبيانو.'
    },
    mandolin: {
        en: 'A small, bright-sounding plucked instrument, tuned like the violin and great for melodies.',
        ar: 'آلة وترية صغيرة بصوت ساطع، مضبوطة زي الكمان، وممتازة للألحان.'
    },
    accordion: {
        en: 'A rich, expressive sound that plays melody and accompaniment together, loved in many folk and oriental styles.',
        ar: 'صوت غني ومعبّر بيعزف اللحن والمصاحبة مع بعض، ومحبوب في أنماط شعبية وشرقية كتير.'
    },
    recorder: {
        en: 'A simple, affordable wind instrument that teaches breath control, finger coordination and note reading.',
        ar: 'آلة نفخ بسيطة ورخيصة بتعلّم التحكم في النفس وتناسق الصوابع وقراءة النوتة.'
    },
    cajon: {
        en: 'Easy to start, quieter than a drum kit, and great for keeping the rhythm with songs.',
        ar: 'سهل في البداية، أهدى من طقم الدرامز، وممتاز لضبط الإيقاع مع الأغاني.'
    },
    drums: {
        en: 'Builds rhythm, timing and coordination, and it is a fun way to release energy.',
        ar: 'بينمّي الإيقاع والتوقيت والتناسق، وطريقة ممتعة تفرّغ بيها طاقتك.'
    },
    vocal: {
        en: 'Builds a clear, confident voice with breathing, pitch and ear training, and it goes with every other instrument.',
        ar: 'بيبني صوت واضح وواثق بالتنفس وضبط النغمة وتدريب السمع، وبيتماشى مع أي آلة تانية.'
    }
};

const AGE_NOTES = {
    '3-5:classical': {
        en: 'Usually a better fit from around 6 - 7 years, once the fingers are stronger.',
        ar: 'غالباً بيبقى أنسب من حوالي 6 - 7 سنين، لما الصوابع تقوى.'
    },
    '3-5:recorder': {
        en: 'Usually a better fit from around 6 - 7 years, when breath and finger control develop.',
        ar: 'غالباً بيبقى أنسب من حوالي 6 - 7 سنين، لما التحكم في النفس والصوابع يتطور.'
    },
    '3-5:violin': {
        en: 'Small-size violins make an early start possible, with a patient teacher.',
        ar: 'كمانات المقاسات الصغيرة بتخلّي البداية المبكرة ممكنة، مع مدرس صبور.'
    },
    '3-5:drums': {
        en: 'At this age lessons focus on rhythm games and a practice pad.',
        ar: 'في السن ده الدروس بتركز على ألعاب الإيقاع وعلى الـ practice pad.'
    },
    '3-5:vocal': {
        en: 'At this age it is singing games and listening, not formal technique.',
        ar: 'في السن ده بتبقى ألعاب غنا وسمع، مش تكنيك رسمي.'
    },
    '3-5:cajon': {
        en: 'Simple hand-drumming games work well at this age.',
        ar: 'ألعاب الإيقاع البسيطة بالإيد مناسبة جداً للسن ده.'
    },
    '6-8:classical': {
        en: 'A smaller guitar with soft strings makes the start easier.',
        ar: 'جيتار أصغر بأوتار ناعمة بيسهّل البداية.'
    },
    '6-8:violin': {
        en: 'Smaller violin sizes are available for young students.',
        ar: 'فيه مقاسات كمان أصغر للطلاب الصغيرين.'
    },
    '6-8:electric': {
        en: 'A short-scale guitar can make it easier for small hands.',
        ar: 'الجيتار القصير (short-scale) بيسهّل على الإيد الصغيرة.'
    },
    '6-8:accordion': {
        en: 'Smaller accordion sizes are available for young students.',
        ar: 'فيه مقاسات أكورديون أصغر للطلاب الصغيرين.'
    },
    '6-8:mandolin': {
        en: 'Fretting needs finger precision, so it may feel easier a bit later.',
        ar: 'الضغط على الأوتار محتاج دقة في الصوابع، فممكن يبقى أسهل بعد شوية.'
    },
    '9-12:bass': {
        en: 'A short-scale bass is easier for smaller hands.',
        ar: 'الباس القصير (short-scale) أسهل على الإيد الصغيرة.'
    },
    '9-12:vocal': {
        en: 'Lessons stay light and healthy while the voice is still developing.',
        ar: 'الدروس بتفضل خفيفة وصحية لأن الصوت لسه بيتطور.'
    }
};

function ageBucket(age) {
    if (age <= 5) return '3-5';
    if (age <= 8) return '6-8';
    if (age <= 12) return '9-12';
    if (age <= 17) return '13-17';
    return 'adult';
}

function ageText() {
    if (advisorState.range) return advisorState.range[advisorLang];
    return advisorState.age + t('years');
}

/* ----- chat building blocks ----- */

function advisorScroll() {
    advisorMessages.scrollTop = advisorMessages.scrollHeight;
}

function addBubble(role, text) {
    const div = document.createElement('div');
    div.className = 'advisor-msg ' + role;
    div.setAttribute('dir', 'auto');
    div.textContent = text;
    advisorMessages.appendChild(div);
    advisorScroll();
    advisorHistory.push({ role: role === 'bot' ? 'assistant' : 'user', content: text });
    return div;
}

function addTyping() {
    const div = document.createElement('div');
    div.className = 'advisor-msg bot advisor-typing';
    div.innerHTML = '<span></span><span></span><span></span>';
    advisorMessages.appendChild(div);
    advisorScroll();
    return div;
}

function addActions(actions) {
    const wrap = document.createElement('div');
    wrap.className = 'advisor-actions';

    actions.forEach(a => {
        let el;
        if (a.href) {
            el = document.createElement('a');
            el.href = a.href;
            el.target = '_blank';
            el.rel = 'noopener noreferrer';
        } else {
            el = document.createElement('button');
            el.type = 'button';
            el.addEventListener('click', a.onClick);
        }
        el.textContent = a.label;
        if (a.primary) el.className = 'primary';
        wrap.appendChild(el);
    });

    advisorMessages.appendChild(wrap);
    advisorScroll();
}

// الأزرار بتتبني من function عشان تتحدّث لما اللغة تتغيّر
function setChips(builder) {
    chipsBuilder = builder;
    renderChips();
}

function renderChips() {
    advisorChips.innerHTML = '';
    chipsBuilder().forEach(item => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = item.label;
        b.addEventListener('click', item.onClick);
        advisorChips.appendChild(b);
    });
}

// بيقسّم الرد لرسايل قصيرة (كل فقرة رسالة) مع "بيكتب..." بمدة تناسب طول الرسالة، عشان الكلام يبقى زي المحادثة العادية
function chunkDelay(text) {
    return Math.min(450 + text.length * 9, 1700);
}

async function botSay(text, delay) {
    const parts = String(text).split(/\n{2,}/).map(p => p.trim()).filter(Boolean);

    for (const part of parts) {
        const typing = addTyping();
        const wait = (delay !== undefined && parts.length === 1) ? delay : chunkDelay(part);
        await new Promise(resolve => setTimeout(resolve, wait));
        typing.remove();
        addBubble('bot', part);
    }
}

function whatsappLink(text) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
}

function bookInstrument(key) {
    closeAdvisor();
    window.location.href = 'register.html' + (key && instrumentInfo[key] ? '?instrument=' + encodeURIComponent(key) : '');
}

/* ----- language ----- */

function applyLangUI() {
    advisorPanel.dir = advisorLang === 'ar' ? 'rtl' : 'ltr';
    advisorInput.placeholder = t('placeholder');
    advisorSub.textContent = t('sub');
    advisorLangBtn.textContent = t('langLabel');
}

function setLang(lang, silent) {
    if (lang === advisorLang) return;
    advisorLang = lang;
    applyLangUI();
    renderChips();
    if (!silent) botSay(t('switched'), 200);
}

advisorLangBtn.addEventListener('click', () => {
    setLang(advisorLang === 'en' ? 'ar' : 'en', false);
});

/* ----- main menu ----- */

function mainMenuChips() {
    return [
        { label: t('chipChoose'), onClick: () => { addBubble('user', t('chipChoose')); startAgeFlow(); } },
        { label: t('chipTopics'), onClick: () => { addBubble('user', t('chipTopics')); showCategories(); } }
    ];
}

async function mainMenu() {
    setChips(() => []);
    await botSay(t('menuAsk'));
    setChips(mainMenuChips);
}

/* ----- guided flow: choose instrument by age ----- */

async function startAgeFlow() {
    advisorState.age = null;
    advisorState.range = null;
    advisorState.goal = null;
    setChips(() => []);
    await botSay(t('askAge'));
    setChips(() => AGE_OPTIONS.map(o => ({
        label: o[advisorLang],
        onClick: () => chooseAge(o)
    })));
}

async function chooseAge(option) {
    advisorState.age = option.age;
    advisorState.range = option;
    addBubble('user', option[advisorLang]);
    askGoal();
}

async function askGoal() {
    setChips(() => []);
    await botSay(t('goalAsk'));
    setChips(() => GOAL_OPTIONS.map(o => ({
        label: o[advisorLang],
        onClick: () => chooseGoal(o)
    })));
}

async function chooseGoal(goal) {
    advisorState.goal = goal.key;
    addBubble('user', goal[advisorLang]);
    setChips(() => []);
    await botSay(t('matching'), 600);
    showRecommendations();
}

function showRecommendations() {
    const bucket = ageBucket(advisorState.age);
    const bonus = GOAL_BONUS[advisorState.goal] || [];

    const ranked = Object.keys(AGE_SCORES[bucket])
        .map(key => ({
            key,
            score: AGE_SCORES[bucket][key] + (bonus.includes(key) ? 2 : 0)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

    const who = advisorState.age >= 18
        ? t('adult')
        : t('aged') + ageText();

    const lead = advisorState.name ? t('suggestName').replace('{name}', advisorState.name) : t('suggest');
    addBubble('bot', lead + who + ':');

    ranked.forEach((r, i) => {
        const card = document.createElement('div');
        card.className = 'advisor-rec';
        card.setAttribute('dir', 'auto');

        const h = document.createElement('h4');
        h.textContent = INSTRUMENT_NAMES[r.key][advisorLang];
        if (i === 0) {
            const badge = document.createElement('em');
            badge.textContent = t('best');
            h.appendChild(badge);
        }
        card.appendChild(h);

        const p = document.createElement('p');
        p.textContent = REASONS[r.key][advisorLang];
        card.appendChild(p);

        const note = AGE_NOTES[bucket + ':' + r.key];
        if (note) {
            const n = document.createElement('p');
            n.className = 'note';
            n.textContent = note[advisorLang];
            card.appendChild(n);
        }

        advisorMessages.appendChild(card);

        addActions([
            { label: t('details'), onClick: () => openModal(r.key, advisorToggle) },
            { label: t('book') + INSTRUMENT_NAMES[r.key][advisorLang], primary: true, onClick: () => bookInstrument(r.key) }
        ]);
    });

    addBubble('bot', t('closing'));

    addActions([
        { label: t('whatsapp'), href: whatsappLink(t('waChoose')) },
        { label: t('startOver'), onClick: () => { addBubble('user', t('startOver')); startAgeFlow(); } }
    ]);

    setChips(() => [
        { label: t('chipTopics'), onClick: () => { addBubble('user', t('chipTopics')); showCategories(); } },
        { label: t('mainMenu'), onClick: mainMenu }
    ]);
}

/* ----- knowledge base ----- */

// الدرجة = مجموع أطوال الكلمات المطابقة (العبارة الأطول أدق).
// كلمة الآلة لوحدها (about-*) بتاخد درجة أقل (40%) عشان أسئلة زي "ازاي ادوزن الجيتار" توصل لإجابة الضبط.
// لو الزائر كتب الكلمة بس (مثلاً "بيانو") بتاخد أفضلية.
const KB_STRONG = 5;
const KB_WEAK = 3;

function kbSearch(query) {
    const norm = normalizeText(arabicDigitsToLatin(query));
    const results = [];

    MUSIC_KB.forEach(entry => {
        let score = 0;
        let exact = false;

        entry.kw.forEach(k => {
            const nk = normalizeText(k);
            if (!nk) return;
            if (norm === nk) exact = true;
            if (norm.includes(nk)) score += nk.length;
        });

        if ((entry.instrument || entry.generic) && score > 0) score = Math.max(3, Math.floor(score * 0.4));
        if (exact) score += 10;

        if (score >= KB_WEAK) results.push({ entry, score });
    });

    results.sort((a, b) => b.score - a.score);
    return results;
}

function entryActions(entry) {
    const list = [];

    if (entry.instrument) {
        list.push({ label: t('details'), onClick: () => openModal(entry.instrument, advisorToggle) });
        list.push({ label: t('book') + INSTRUMENT_NAMES[entry.instrument][advisorLang], primary: true, onClick: () => bookInstrument(entry.instrument) });
    }

    (entry.actions || []).forEach(a => {
        if (a === 'book') {
            list.push({ label: t('bookLesson'), primary: true, onClick: () => bookInstrument(null) });
        }
        if (a === 'whatsapp') {
            list.push({ label: t('whatsapp'), href: whatsappLink(entry.waText || t('waAsk')) });
        }
    });

    return list;
}

function followUpChips(entry, extra) {
    const chips = [];
    const used = new Set([entry.id]);

    (extra || []).forEach(e => {
        if (!used.has(e.id) && chips.length < 2) {
            used.add(e.id);
            chips.push(e);
        }
    });

    const same = MUSIC_KB.filter(e => e.cat === entry.cat && !used.has(e.id));
    const start = same.length ? MUSIC_KB.indexOf(entry) % same.length : 0;

    for (let i = 0; i < same.length && chips.length < 4; i++) {
        chips.push(same[(start + i) % same.length]);
    }

    const list = chips.map(e => ({
        label: e.title[advisorLang],
        onClick: () => answerEntry(e, e.title[advisorLang])
    }));

    list.push({ label: t('backTopics'), onClick: () => { addBubble('user', t('backTopics')); showCategories(); } });
    list.push({ label: t('chipChoose'), onClick: () => { addBubble('user', t('chipChoose')); startAgeFlow(); } });

    return list;
}

async function answerEntry(entry, userText, extra) {
    if (userText) addBubble('user', userText);
    setChips(() => []);
    await botSay(entry[advisorLang]);

    const actions = entryActions(entry);
    if (actions.length) addActions(actions);

    setChips(() => followUpChips(entry, extra));
}

async function showCategories() {
    setChips(() => []);
    await botSay(t('topicsPick'));
    setChips(() => KB_CATEGORIES.map(c => ({
        label: c[advisorLang],
        onClick: () => showCategory(c)
    })).concat([{ label: t('mainMenu'), onClick: mainMenu }]));
}

async function showCategory(cat) {
    addBubble('user', cat[advisorLang]);
    setChips(() => []);
    await botSay(t('questionPick'));
    setChips(() => MUSIC_KB
        .filter(e => e.cat === cat.id)
        .map(e => ({
            label: e.title[advisorLang],
            onClick: () => answerEntry(e, e.title[advisorLang])
        }))
        .concat([{ label: t('backTopics'), onClick: () => { addBubble('user', t('backTopics')); showCategories(); } }]));
}

/* ----- free text ----- */

function arabicDigitsToLatin(text) {
    return text.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660));
}

function cleanReply(text) {
    return text.replace(/\*\*/g, '').replace(/^#+\s*/gm, '').trim();
}

async function askAI(text) {
    addBubble('user', text);
    setChips(() => []);
    const typing = addTyping();

    try {
        const res = await fetch(AI_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: advisorHistory.slice(-12) })
        });

        if (!res.ok) throw new Error('AI request failed');

        const data = await res.json();
        typing.remove();

        const parts = cleanReply(data.reply || '').split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
        if (!parts.length) parts.push(t('noMatch'));

        for (let i = 0; i < parts.length; i++) {
            if (i > 0) await new Promise(resolve => setTimeout(resolve, 600));
            addBubble('bot', parts[i]);
        }
    } catch (err) {
        typing.remove();
        addBubble('bot', t('aiError'));
        addActions([{ label: t('whatsapp'), href: whatsappLink(t('waAsk')), primary: true }]);
    }

    setChips(mainMenuChips);
}

function detectSmallTalk(text, norm) {
    const nameMatch = text.match(/(?:my name is|اسمي|انا اسمي|أنا اسمي)\s+([A-Za-z\u0600-\u06FF]{2,20})/i);
    if (nameMatch) return { type: 'name', name: nameMatch[1] };

    if (/(who are you|are you (a )?(bot|robot|human|real|ai|person)|انت مين|مين انت|انت بوت|انت روبوت|انت انسان|انت شخص|انت حقيقي|انت ذكاء)/.test(norm)) {
        return { type: 'who' };
    }
    if (norm.length <= 30 && /(how are you|how r u|كيف حالك|ازيك|عامل ايه|اخبارك|شلونك|كيفك)/.test(norm)) {
        return { type: 'how' };
    }
    if (norm.length <= 40 && /(thank|thx|شكرا|متشكر|تسلم|مشكور|يعطيك العافيه)/.test(norm)) {
        return { type: 'thanks' };
    }
    if (norm.length <= 25 && /(^|\s)(bye|goodbye|مع السلامه|باي|الي اللقاء|الى اللقاء)(\s|$)/.test(norm)) {
        return { type: 'bye' };
    }
    // تحية بس: لو بعد التحية كلام كتير (سؤال)، نسيبه لقاعدة المعلومات
    const greet = norm.match(/^(hi+|hello|hey|salam|السلام عليكم|سلام عليكم|مرحبا|اهلا|هلا|هاي|صباح الخير|مساء الخير|good morning|good evening)(?: ورحمه الله(?: وبركاته)?)?(?=\s|$|[!.,؟?])/);
    if (greet && norm.slice(greet[0].length).trim().length <= 8) {
        return { type: 'greet' };
    }
    return null;
}

async function handleSmallTalk(st, text) {
    addBubble('user', text);
    setChips(() => []);

    if (st.type === 'name') {
        advisorState.name = st.name;
        await botSay(t('stName').replace('{name}', st.name));
    } else if (st.type === 'who') {
        await botSay(t('stWho'));
        addActions([{ label: t('whatsapp'), href: whatsappLink(t('waAsk')) }]);
    } else if (st.type === 'how') {
        await botSay(t('stHow'));
    } else if (st.type === 'thanks') {
        await botSay(t('stThanks'));
    } else if (st.type === 'bye') {
        await botSay(t('stBye'));
    } else {
        await botSay(advisorState.name
            ? t('stGreetName').replace('{name}', advisorState.name)
            : t('stGreet'));
    }

    setChips(mainMenuChips);
}

async function handleText(text) {
    const norm = normalizeText(arabicDigitsToLatin(text));

    // 0) كلام عادي: سلام، شكراً، اسم، "إنت مين؟"
    const smallTalk = detectSmallTalk(text, norm);
    if (smallTalk) return handleSmallTalk(smallTalk, text);

    const results = kbSearch(text);
    const top = results[0];
    const ageMatch = norm.match(/\d{1,3}/);
    const extra = results.slice(1, 3).map(r => r.entry);

    // 1) سؤال واضح موجود في قاعدة المعلومات
    if (top && top.score >= KB_STRONG && !(ageMatch && top.entry.id === 'choose-first')) {
        return answerEntry(top.entry, text, extra);
    }

    // 2) المستخدم كتب السن
    if (ageMatch) {
        const age = parseInt(ageMatch[0], 10);

        if (age >= 3 && age <= 100) {
            addBubble('user', text);
            advisorState.age = age;
            advisorState.range = age >= 18 ? AGE_OPTIONS[4] : null;
            return askGoal();
        }

        if (age > 0 && age < 3) {
            addBubble('user', text);
            await botSay(t('ageUnder3'));
            addActions([{ label: t('whatsapp'), href: whatsappLink(t('waAsk')), primary: true }]);
            setChips(mainMenuChips);
            return;
        }
    }

    // 3) AI لو متفعّل
    if (AI_ENDPOINT) {
        return askAI(text);
    }

    // 4) أقرب معلومة (تطابق ضعيف)
    if (top) {
        return answerEntry(top.entry, text, extra);
    }

    // 5) مفيش نتيجة
    addBubble('user', text);
    setChips(() => []);
    await botSay(t('noMatch'));
    addActions([{ label: t('whatsapp'), href: whatsappLink(t('waAsk')) }]);
    setChips(mainMenuChips);
}

advisorForm.addEventListener('submit', e => {
    e.preventDefault();
    const text = advisorInput.value.trim();
    if (!text) return;
    advisorInput.value = '';

    if (/[\u0600-\u06FF]/.test(text)) {
        setLang('ar', true);
    } else if (/[a-z]{3}/i.test(text)) {
        setLang('en', true);
    }

    handleText(text);
});

/* ----- open / close ----- */

async function openAdvisor() {
    advisorPanel.hidden = false;
    advisorToggle.hidden = true;
    advisorToggle.setAttribute('aria-expanded', 'true');

    if (!advisorState.started) {
        advisorState.started = true;
        applyLangUI();
        await botSay(t('greet'));
        setChips(mainMenuChips);
    }

    advisorInput.focus();
}

function closeAdvisor() {
    advisorPanel.hidden = true;
    advisorToggle.hidden = false;
    advisorToggle.setAttribute('aria-expanded', 'false');
}

advisorToggle.addEventListener('click', openAdvisor);
advisorClose.addEventListener('click', closeAdvisor);

if (advisorCta) {
    advisorCta.addEventListener('click', openAdvisor);
}

// capture phase: يشتغل قبل قفل نافذة المعلومات، فـ Escape يقفل النافذة الأول بس
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && instrumentModal.hidden) closeAdvisor();
}, true);





/* =========================================================
   VISUAL EFFECTS (hero equalizer, marquee, scroll reveal)
========================================================= */

(function buildEqualizer() {
    const eq = document.getElementById('equalizer');
    if (!eq) return;

    for (let i = 0; i < 44; i++) {
        const bar = document.createElement('span');
        bar.style.setProperty('--h', (35 + Math.random() * 65).toFixed(0) + '%');
        bar.style.setProperty('--t', (0.9 + Math.random() * 1.1).toFixed(2) + 's');
        bar.style.setProperty('--d', (-Math.random() * 2).toFixed(2) + 's');
        eq.appendChild(bar);
    }
})();

(function buildMarquee() {
    const track = document.getElementById('marqueeTrack');
    if (!track) return;

    const names = Object.keys(instrumentInfo).map(key => instrumentInfo[key].title);

    for (let round = 0; round < 2; round++) {
        names.forEach(name => {
            const span = document.createElement('span');
            span.textContent = name;
            track.appendChild(span);
        });
    }
})();

(function setupReveal() {
    const selectors = [
        '.section-heading', '.about-image', '.about-content', '.search-box',
        '.instrument-card', '.step', '.price-card:not(.featured)', '.feature-card',
        '.age-card', '.city-card', '.timeline-item', '.store-card', '.contact-card',
        '.family-card', '.level-card', '.cta-band', '.stats-strip', '.table-wrap',
        '.gallery-item', '.learn-section'
    ];

    const items = document.querySelectorAll(selectors.join(','));
    if (!items.length) return;

    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    items.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.setProperty('--rd', ((i % 4) * 90) + 'ms');
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            el.classList.add('in');
            observer.unobserve(el);

            // بعد ما الحركة تخلص نشيل الكلاس عشان حركة الـ hover تشتغل عادي
            setTimeout(() => {
                el.classList.remove('reveal', 'in');
                el.style.removeProperty('--rd');
            }, 1400);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    items.forEach(el => observer.observe(el));
})();

/* =========================================================
   KNOWLEDGE-BASE PAGES (Learn, FAQ, home preview)
========================================================= */

// بيحوّل نص الإجابة (فقرات وقوايم بـ "- ") لعناصر HTML
function kbAnswerNodes(text) {
    const nodes = [];
    const blocks = String(text).split(/\n{2,}/);

    blocks.forEach(block => {
        const lines = block.split('\n');
        let list = null;
        let para = [];

        const flushPara = () => {
            if (!para.length) return;
            const p = document.createElement('p');
            p.textContent = para.join(' ');
            nodes.push(p);
            para = [];
        };

        lines.forEach(line => {
            if (line.indexOf('- ') === 0) {
                flushPara();
                if (!list) {
                    list = document.createElement('ul');
                    nodes.push(list);
                }
                const li = document.createElement('li');
                li.textContent = line.slice(2);
                list.appendChild(li);
            } else {
                list = null;
                para.push(line);
            }
        });

        flushPara();
    });

    return nodes;
}

function kbItem(entry, lang) {
    const item = document.createElement('details');
    item.className = 'faq-item';
    item.id = 'kb-' + entry.id;

    const summary = document.createElement('summary');
    summary.textContent = entry.title[lang];
    item.appendChild(summary);

    const body = document.createElement('div');
    body.className = 'faq-answer';
    kbAnswerNodes(entry[lang]).forEach(n => body.appendChild(n));

    const actions = [];
    if (entry.instrument) {
        actions.push({ label: lang === 'ar' ? 'احجز ' + instrumentInfo[entry.instrument].ar : 'Book ' + instrumentInfo[entry.instrument].title, href: 'register.html?instrument=' + entry.instrument, primary: true });
    }
    (entry.actions || []).forEach(a => {
        if (a === 'book') actions.push({ label: lang === 'ar' ? 'احجز درس' : 'Book a lesson', href: 'register.html', primary: true });
        if (a === 'whatsapp') actions.push({ label: lang === 'ar' ? 'كلمنا على واتساب' : 'Chat on WhatsApp', href: whatsappUrl(entry.waText || 'Hello Music World, I have a question.'), external: true });
    });

    if (actions.length) {
        const row = document.createElement('div');
        row.className = 'faq-actions';
        actions.forEach(a => {
            const link = document.createElement('a');
            link.className = 'btn ' + (a.primary ? 'btn-gold' : 'btn-outline');
            link.href = a.href;
            link.textContent = a.label;
            if (a.external) {
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            }
            row.appendChild(link);
        });
        body.appendChild(row);
    }

    item.appendChild(body);
    return item;
}

function kbById(id) {
    return MUSIC_KB.find(e => e.id === id);
}

// زرار تبديل اللغة (عربي / English) في صفحات المعلومات
const kbLangBtn = document.getElementById('kbLang');
let kbLang = 'en';

function kbSetLang(lang, rerender) {
    kbLang = lang;
    if (kbLangBtn) kbLangBtn.textContent = lang === 'en' ? 'عربي' : 'English';
    document.querySelectorAll('[data-kb-root]').forEach(root => {
        root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        root.setAttribute('lang', lang);
    });
    if (rerender) rerender();
}

/* --- home page: small FAQ preview --- */

document.querySelectorAll('.faq-list[data-faq]').forEach(list => {
    list.setAttribute('data-kb-root', '');
    list.getAttribute('data-faq').split(',').forEach(id => {
        const entry = kbById(id.trim());
        if (entry) list.appendChild(kbItem(entry, 'en'));
    });
});

/* --- FAQ page --- */

const FAQ_GROUPS = [
    { title: { en: 'Booking & lessons', ar: 'الحجز والدروس' }, icon: 'fa-calendar-check',
      ids: ['how-to-book', 'first-lesson', 'why-home', 'schedule', 'cities', 'lesson-length', 'intensive', 'home-setup', 'teachers-info'] },
    { title: { en: 'Prices & offers', ar: 'الأسعار والعروض' }, icon: 'fa-tag',
      ids: ['prices', 'discount', 'citizen-discount'] },
    { title: { en: 'Instruments', ar: 'الآلات' }, icon: 'fa-guitar',
      ids: ['other-instruments', 'choose-first', 'age-start', 'about-guitar', 'guitar-vs-piano', 'drums-noise', 'buy-accessories'] },
    { title: { en: 'Children & parents', ar: 'الأطفال والأهل' }, icon: 'fa-children',
      ids: ['young-kids', 'parent-role', 'child-lost-interest', 'homework-balance', 'benefits'] },
    { title: { en: 'Adult learners', ar: 'للكبار' }, icon: 'fa-user',
      ids: ['adults-late', 'busy-adults'] },
    { title: { en: 'About us', ar: 'عننا' }, icon: 'fa-circle-info',
      ids: ['about-us', 'contact'] }
];

const faqContent = document.getElementById('faqContent');

function renderFaq() {
    if (!faqContent) return;
    faqContent.innerHTML = '';

    FAQ_GROUPS.forEach(group => {
        const block = document.createElement('div');
        block.className = 'faq-group';

        const h = document.createElement('h2');
        h.innerHTML = '<i class="fa-solid ' + group.icon + '"></i> ';
        h.appendChild(document.createTextNode(group.title[kbLang]));
        block.appendChild(h);

        const list = document.createElement('div');
        list.className = 'faq-list';
        group.ids.forEach(id => {
            const entry = kbById(id);
            if (entry) list.appendChild(kbItem(entry, kbLang));
        });
        block.appendChild(list);

        faqContent.appendChild(block);
    });
}

if (faqContent) {
    faqContent.setAttribute('data-kb-root', '');
    renderFaq();
    if (kbLangBtn) kbLangBtn.addEventListener('click', () => kbSetLang(kbLang === 'en' ? 'ar' : 'en', renderFaq));
}

/* --- Learn page --- */

const learnContent = document.getElementById('learnContent');
const learnToc = document.getElementById('learnToc');
const learnSearch = document.getElementById('kbSearch');

function renderLearn() {
    if (!learnContent) return;

    const q = learnSearch ? normalizeText(learnSearch.value) : '';
    learnContent.innerHTML = '';
    if (learnToc) learnToc.innerHTML = '';

    let total = 0;

    KB_CATEGORIES.forEach(cat => {
        const entries = MUSIC_KB.filter(e => {
            if (e.cat !== cat.id) return false;
            if (!q) return true;
            const hay = normalizeText(e.title.en + ' ' + e.title.ar + ' ' + e.kw.join(' '));
            return hay.includes(q);
        });

        if (!entries.length) return;
        total += entries.length;

        const section = document.createElement('section');
        section.className = 'learn-section';
        section.id = cat.id;

        const h = document.createElement('h2');
        h.textContent = cat[kbLang];
        const count = document.createElement('span');
        count.className = 'learn-count';
        count.textContent = entries.length;
        h.appendChild(count);
        section.appendChild(h);

        const list = document.createElement('div');
        list.className = 'faq-list';
        entries.forEach(e => list.appendChild(kbItem(e, kbLang)));
        section.appendChild(list);

        learnContent.appendChild(section);

        if (learnToc) {
            const a = document.createElement('a');
            a.href = '#' + cat.id;
            a.textContent = cat[kbLang];
            const n = document.createElement('small');
            n.textContent = entries.length;
            a.appendChild(n);
            learnToc.appendChild(a);
        }
    });

    if (!total) {
        const empty = document.createElement('p');
        empty.className = 'search-empty';
        empty.innerHTML = '';
        empty.textContent = kbLang === 'ar'
            ? 'مفيش نتيجة. جرّب كلمة تانية، أو اسأل المساعد أو كلمنا على واتساب.'
            : 'No results. Try another word, ask the Music Advisor, or message us on WhatsApp.';
        learnContent.appendChild(empty);
    }
}

if (learnContent) {
    learnContent.setAttribute('data-kb-root', '');
    renderLearn();

    if (kbLangBtn) kbLangBtn.addEventListener('click', () => kbSetLang(kbLang === 'en' ? 'ar' : 'en', renderLearn));
    if (learnSearch) learnSearch.addEventListener('input', renderLearn);

    // لو جاي بلينك زي learn.html#theory نفتح القسم بعد الرسم
    if (location.hash) {
        const target = document.querySelector(location.hash);
        if (target) setTimeout(() => target.scrollIntoView(), 50);
    }
}

/* =========================================================
   REGISTRATION PAGE
========================================================= */

const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {

    const formMessage = document.getElementById('formMessage');
    const params = new URLSearchParams(window.location.search);

    // لو جاي من كارت آلة أو من باقة، نملا الفورم تلقائياً
    const preInstrument = params.get('instrument');
    if (preInstrument && instrumentInfo[preInstrument]) {
        document.getElementById('instrument').value = instrumentInfo[preInstrument].select;
    }

    const prePackage = params.get('package');
    if (prePackage) {
        document.getElementById('message').value = 'Package: ' + prePackage;
    }

    bookingForm.addEventListener('submit', async e => {
        e.preventDefault();

        const val = id => document.getElementById(id).value.trim();
        const submitBtn = bookingForm.querySelector('button[type="submit"]');

        const data = {
            name: val('studentName'),
            phone: val('studentPhone'),
            email: val('studentEmail'),
            instrument: val('instrument'),
            level: val('level'),
            age: val('age'),
            city: val('location'),
            notes: val('message')
        };

        formMessage.textContent = '';
        formMessage.classList.remove('error');

        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {
            const payload = {
                _subject: 'New lesson request - Music World',
                _template: 'table',
                _captcha: 'false',
                Name: data.name,
                Phone: data.phone,
                Instrument: data.instrument,
                Level: data.level,
                Age: data.age,
                City: data.city,
                Notes: data.notes || '-'
            };

            if (data.email) payload.email = data.email;

            const res = await fetch('https://formsubmit.co/ajax/' + FORM_EMAIL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error('Submit failed');

        } catch (err) {
            formMessage.classList.add('error');
            formMessage.textContent = 'Sorry, something went wrong. Please try again or contact us on WhatsApp: +971 56 220 3929';
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            return;
        }

        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (err) {
            // لو المتصفح منع التخزين، صفحة الشكر هتظهر رسالة عامة
        }

        window.location.href = 'thank-you.html';
    });
}

/* =========================================================
   THANK YOU PAGE
========================================================= */

const thanksTitle = document.getElementById('thanksTitle');

if (thanksTitle) {

    let data = null;

    try {
        data = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    } catch (err) {
        data = null;
    }

    if (data && data.name) {
        thanksTitle.textContent = 'Thank You, ' + data.name.split(' ')[0] + '!';

        const summary = document.getElementById('thanksSummary');
        [
            ['Instrument', data.instrument],
            ['Level', data.level],
            ['City', data.city],
            ['Phone', data.phone]
        ].forEach(([label, value]) => {
            if (!value) return;
            const p = document.createElement('p');
            const strong = document.createElement('strong');
            strong.textContent = label + ': ';
            p.appendChild(strong);
            p.appendChild(document.createTextNode(value));
            summary.appendChild(p);
        });
        summary.hidden = false;

        const whatsappBtn = document.getElementById('whatsappBtn');
        if (whatsappBtn) {
            whatsappBtn.href = whatsappUrl(
                'New lesson request - Music World\n' +
                'Name: ' + data.name + '\n' +
                'Phone: ' + data.phone + '\n' +
                'Email: ' + (data.email || '-') + '\n' +
                'Instrument: ' + data.instrument + '\n' +
                'Level: ' + data.level + '\n' +
                'Age: ' + data.age + '\n' +
                'City: ' + data.city + '\n' +
                'Notes: ' + (data.notes || '-')
            );
            whatsappBtn.hidden = false;
        }

        try {
            sessionStorage.removeItem(STORAGE_KEY);
        } catch (err) {}
    }
}

/* =========================================================
   CONTACT PAGE (message form opens WhatsApp)
========================================================= */

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();

        const name = document.getElementById('contactName').value.trim();
        const topic = document.getElementById('contactTopic').value;
        const message = document.getElementById('contactMessage').value.trim();

        const text =
            'Hello Music World,\n' +
            'Name: ' + name + '\n' +
            'Topic: ' + topic + '\n' +
            message;

        window.open(whatsappUrl(text), '_blank', 'noopener');
    });
}

/* =========================================================
   GALLERY PAGE (lightbox)
========================================================= */

const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

if (galleryItems.length) {

    const box = document.createElement('div');
    box.className = 'lightbox';
    box.hidden = true;
    box.innerHTML =
        '<button type="button" class="lightbox-close" aria-label="Close">&times;</button>' +
        '<button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>' +
        '<figure><img alt=""><figcaption></figcaption></figure>' +
        '<button type="button" class="lightbox-nav lightbox-next" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>';
    document.body.appendChild(box);

    const boxImg = box.querySelector('img');
    const boxCaption = box.querySelector('figcaption');
    let current = 0;

    function showItem(i) {
        current = (i + galleryItems.length) % galleryItems.length;
        const item = galleryItems[current];
        boxImg.src = item.getAttribute('data-large');
        boxImg.alt = item.getAttribute('data-caption');
        boxCaption.textContent = item.getAttribute('data-caption');
    }

    function openBox(i) {
        showItem(i);
        box.hidden = false;
        document.body.classList.add('modal-open');
    }

    function closeBox() {
        box.hidden = true;
        document.body.classList.remove('modal-open');
    }

    galleryItems.forEach((item, i) => item.addEventListener('click', () => openBox(i)));
    box.querySelector('.lightbox-close').addEventListener('click', closeBox);
    box.querySelector('.lightbox-prev').addEventListener('click', () => showItem(current - 1));
    box.querySelector('.lightbox-next').addEventListener('click', () => showItem(current + 1));
    box.addEventListener('click', e => { if (e.target === box) closeBox(); });

    document.addEventListener('keydown', e => {
        if (box.hidden) return;
        if (e.key === 'Escape') closeBox();
        if (e.key === 'ArrowLeft') showItem(current - 1);
        if (e.key === 'ArrowRight') showItem(current + 1);
    });
}

/* =========================================================
   STORE PAGE (products come from products.js)
========================================================= */

const productGrid = document.getElementById('productGrid');

if (productGrid && typeof STORE_PRODUCTS !== 'undefined') {

    const filters = document.getElementById('productFilters');
    const storeEmpty = document.getElementById('storeEmpty');
    let activeCategory = 'all';

    function renderProducts() {
        productGrid.innerHTML = '';

        const list = STORE_PRODUCTS.filter(p => activeCategory === 'all' || p.category === activeCategory);

        if (storeEmpty) storeEmpty.hidden = STORE_PRODUCTS.length > 0;
        if (filters) filters.hidden = STORE_PRODUCTS.length === 0;

        list.forEach(p => {
            const card = document.createElement('article');
            card.className = 'product-card';

            const visual = document.createElement(p.image ? 'img' : 'div');
            if (p.image) {
                visual.src = p.image;
                visual.alt = p.name;
                visual.loading = 'lazy';
            } else {
                visual.className = 'card-visual';
                const cat = STORE_CATEGORIES.find(c => c.id === p.category);
                visual.textContent = cat ? cat.emoji : '🎵';
            }
            card.appendChild(visual);

            const body = document.createElement('div');
            body.className = 'product-body';

            const cat = STORE_CATEGORIES.find(c => c.id === p.category);
            const tag = document.createElement('span');
            tag.className = 'product-tag';
            tag.textContent = cat ? cat.title : p.category;
            body.appendChild(tag);

            const name = document.createElement('h3');
            name.textContent = p.name;
            body.appendChild(name);

            if (p.description) {
                const d = document.createElement('p');
                d.textContent = p.description;
                body.appendChild(d);
            }

            if (p.price) {
                const price = document.createElement('div');
                price.className = 'product-price';
                price.textContent = p.price + ' AED';
                body.appendChild(price);
            }

            const btn = document.createElement('a');
            btn.className = 'btn btn-gold';
            btn.target = '_blank';
            btn.rel = 'noopener noreferrer';
            btn.href = whatsappUrl('Hello Music World, I am interested in: ' + p.name);
            btn.innerHTML = '<i class="fa-brands fa-whatsapp"></i> Ask about this item';
            body.appendChild(btn);

            card.appendChild(body);
            productGrid.appendChild(card);
        });
    }

    if (filters) {
        STORE_CATEGORIES.forEach(c => {
            const b = document.createElement('button');
            b.type = 'button';
            b.dataset.cat = c.id;
            b.textContent = c.title;
            filters.appendChild(b);
        });

        filters.addEventListener('click', e => {
            const b = e.target.closest('button');
            if (!b) return;
            activeCategory = b.dataset.cat;
            filters.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
            renderProducts();
        });
    }

    renderProducts();
}


/* =========================================================
   APP MODE (PWA): تثبيت الموقع كتطبيق على الموبايل
========================================================= */

// تسجيل الـ Service Worker (بيشتغل بس على https أو localhost)
if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    });
}

(function setupInstall() {
    const installBtn = document.getElementById('installApp');
    const iosHint = document.getElementById('iosHint');
    if (!installBtn) return;

    const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (standalone) return; // التطبيق مثبت أصلاً

    // أندرويد وكروم: زرار تثبيت حقيقي
    let deferredPrompt = null;

    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        deferredPrompt = e;
        installBtn.hidden = false;
    });

    installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.hidden = true;
    });

    window.addEventListener('appinstalled', () => {
        installBtn.hidden = true;
    });

    // آيفون: مفيش زرار تثبيت، فنعرض التعليمات
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos && iosHint) iosHint.hidden = false;
})();
