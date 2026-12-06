/* =========================================================
   MUSIC WORLD - KNOWLEDGE BASE (Arabic + English)
   ---------------------------------------------------------
   كل معلومة هنا بتتعرض في المساعد (Music Advisor) من غير AI ومن غير تكلفة.
   عشان تضيف معلومة جديدة: انسخ أي عنصر وغيّر:
     id      -> اسم فريد
     cat     -> القسم (choose / learn / practice / theory / buying / home / parents / adults)
     title   -> عنوان السؤال (en / ar)
     kw      -> كلمات بيكتبها الزائر عشان توصل للإجابة (عربي وإنجليزي)
     en / ar -> الإجابة
     actions -> (اختياري) أزرار تحت الإجابة: 'book' / 'whatsapp'
     instrument -> (اختياري) guitar / piano / violin / drums
========================================================= */

const KB_CATEGORIES = [
    { id: 'choose',   en: 'Choosing an instrument',  ar: 'اختيار الآلة' },
    { id: 'learn',    en: 'How learning works',      ar: 'إزاي بيتم التعلّم' },
    { id: 'practice', en: 'Practice tips',           ar: 'نصايح التمرين' },
    { id: 'theory',   en: 'Music theory basics',     ar: 'أساسيات النظرية الموسيقية' },
    { id: 'buying',   en: 'Buying & caring',         ar: 'الشراء والعناية بالآلة' },
    { id: 'home',     en: 'Lessons at home',         ar: 'الدروس في البيت' },
    { id: 'parents',  en: 'For parents',             ar: 'للأهل' },
    { id: 'adults',   en: 'Adult learners',          ar: 'للكبار' }
];

const MUSIC_KB = [

    /* ======================= CHOOSING AN INSTRUMENT ======================= */

    {
        id: 'choose-first', cat: 'choose',
        title: { en: 'Which instrument is best to start with?', ar: 'إيه أحسن آلة أبدأ بيها؟' },
        kw: ['best instrument', 'first instrument', 'which instrument', 'what instrument', 'easiest instrument', 'easy instrument', 'instrument for', 'احسن الة', 'اول الة', 'ابدا بايه', 'اسهل الة', 'اختار الة', 'ايه الة', 'اي الة', 'الة مناسبة', 'الة تناسب'],
        en: `There is no single best instrument. The best one is the one the student is excited about, because excitement is what keeps them practicing.

- Piano is often the easiest start: every note is laid out in front of you, and it builds a strong base for any other instrument.
- Guitar is great for songs and singing along.
- Drums suit people who love rhythm.
- Violin suits those who love the classical sound and can be patient at the beginning.

We also teach electric, classical and bass guitar, keyboard, mandolin, accordion, recorder, cajon and vocal training.

Tell me the age and I will suggest the best match.`,
        ar: `مفيش آلة أحسن من غيرها. أحسن آلة هي اللي الطالب متحمس لها، لأن الحماس هو اللي بيخلّيه يتمرن.

- البيانو غالباً أسهل بداية: كل النغمات قدامك مرتبة، وبيبني أساس قوي لأي آلة تانية.
- الجيتار حلو للأغاني والغنا معاها.
- الدرامز لمحبي الإيقاع.
- الكمان لمحبي الصوت الكلاسيكي ومعاه شوية صبر في البداية.

وبندرّس كمان جيتار إلكتريك وكلاسيك وبيز، وكيبورد ومندولين وأكورديون وريكوردر وكاخون وتدريب صوت.

قولّي السن وأرشحلك الأنسب.`
    },
    {
        id: 'age-start', cat: 'choose',
        title: { en: 'What is the best age to start?', ar: 'إيه أنسب سن للبداية؟' },
        kw: ['age to start', 'best age', 'start age', 'how old should', 'too young', 'minimum age', 'youngest', 'اي سن', 'انسب سن', 'سن البداية', 'سن البدايه', 'اصغر سن', 'ابدا من كام سنة', 'يبدا من كام'],
        en: `Many children start music around 4 to 7 years old, but it depends on the instrument.

- Ages 3-5: rhythm, singing and piano or keyboard exploration, in short and playful lessons.
- Ages 6-8: piano, violin (small size), drums and guitar (small size) all become possible.
- Ages 9 and up: any instrument works, so choose by interest.

The teacher checks the student's readiness in the first lesson.`,
        ar: `ناس كتير بتبدأ الموسيقى من حوالي 4 لـ 7 سنين، بس ده بيختلف حسب الآلة.

- من 3 لـ 5 سنين: إيقاع وغنا واستكشاف للبيانو أو الكيبورد، بدروس قصيرة ومرحة.
- من 6 لـ 8: البيانو والكمان (مقاس صغير) والدرامز والجيتار (مقاس صغير) كلها ممكنة.
- من 9 فوق: أي آلة تنفع، فاختار حسب الميول.

والمدرس بيقيّم جاهزية الطالب في أول درس.`,
        actions: ['book']
    },
    {
        id: 'guitar-vs-piano', cat: 'choose',
        title: { en: 'Guitar or piano?', ar: 'جيتار ولا بيانو؟' },
        kw: ['guitar or piano', 'piano or guitar', 'guitar vs piano', 'piano vs guitar', 'جيتار ولا بيانو', 'بيانو ولا جيتار', 'الفرق بين الجيتار والبيانو'],
        en: `Piano makes music theory easy to see, and it is great for reading notes and playing melody and harmony together.

Guitar is portable, great for chords and accompanying songs, and quick for joining friends who play.

Piano is a little easier at the very beginning. Guitar needs finger strength, and the fingertips can be sore for the first few weeks. Choose the sound you love more.`,
        ar: `البيانو بيخلّي النظرية الموسيقية واضحة قدام عينيك، وممتاز لقراءة النوتة وعزف اللحن والهارموني مع بعض.

الجيتار سهل الحمل، وممتاز للأكوردات ومصاحبة الأغاني.

البيانو أسهل شوية في أول الطريق. الجيتار محتاج قوة في الصوابع، وأطراف الصوابع ممكن توجعك في أول كام أسبوع. اختار الصوت اللي بتحبه أكتر.`
    },
    {
        id: 'piano-vs-keyboard', cat: 'choose',
        title: { en: 'Piano or keyboard to practice on?', ar: 'بيانو ولا كيبورد للتمرين؟' },
        kw: ['digital piano', 'keyboard or piano', 'piano or keyboard', 'acoustic piano', 'which keyboard', 'weighted keys', 'كيبورد ولا بيانو', 'بيانو ولا كيبورد', 'بيانو رقمي', 'بيانو كهربائي', 'اورج ولا'],
        en: `An acoustic piano has the best touch and sound, but it is big and expensive.

A digital piano with weighted keys is a great choice for most homes: it feels close to a real piano, works with headphones and never needs tuning.

To start, a keyboard with at least 61 full-size keys works, but weighted keys become important as the student progresses. Ask the teacher before you buy.`,
        ar: `البيانو الأكوستيك له أحسن إحساس وصوت، بس كبير وغالي.

البيانو الرقمي بمفاتيح تقيلة (weighted) اختيار ممتاز لمعظم البيوت: إحساسه قريب من البيانو الحقيقي، وبيشتغل بسماعات، ومبيحتاجش ضبط.

للبداية، كيبورد 61 مفتاح كاملة الحجم يمشّي الحال، لكن المفاتيح التقيلة بتبقى مهمة مع التقدم. اسأل المدرس قبل ما تشتري.`
    },
    {
        id: 'acoustic-vs-electric', cat: 'choose',
        title: { en: 'Classical or electric guitar to start?', ar: 'جيتار كلاسيك ولا إلكتريك للبداية؟' },
        kw: ['acoustic or electric', 'electric or acoustic', 'classical or electric', 'electric or classical', 'classical vs electric', 'electric vs classical', 'اكوستيك ولا الكتريك', 'الكتريك ولا اكوستيك', 'كلاسيك ولا الكتريك', 'الكتريك ولا كلاسيك'],
        en: `Both are great, so choose by the music you love.

- Classical guitar has soft nylon strings that are gentle on the fingers, so it is a very good start for children and beginners, and for songs, chords and classical pieces. It needs no extra equipment.
- Electric guitar has thin strings that are easy to press and gives the sound of rock, pop and blues. It needs an amplifier and a cable.

Not sure? Tell me the age and what music you enjoy, and I will suggest one.`,
        ar: `الاتنين ممتازين، فاختار حسب الموسيقى اللي بتحبها.

- الجيتار الكلاسيك أوتاره نايلون ناعمة وألطف على الصوابع، فهو بداية كويسة جداً للأطفال والمبتدئين، وللأغاني والأكوردات والمقطوعات الكلاسيكية. ومبيحتاجش أجهزة زيادة.
- الجيتار الإلكتريك أوتاره رفيعة وسهلة الضغط، وبيدّيك صوت الروك والبوب والبلوز. ومحتاج مضخم (أمب) وكابل.

مش متأكد؟ قولّي السن والموسيقى اللي بتحبها وأرشحلك.`
    },
    {
        id: 'violin-hard', cat: 'choose',
        title: { en: 'Is violin hard to learn?', ar: 'هل الكمان صعب؟' },
        kw: ['violin hard', 'violin difficult', 'hard instrument', 'difficult instrument', 'hardest instrument', 'الكمان صعب', 'كمان صعب', 'اصعب الة', 'صعوبة الكمان'],
        en: `Violin is one of the more demanding instruments at the beginning, because you create each pitch yourself, so the first months need patience.

With a good teacher, correct posture and short daily practice, students make steady progress. A sweet sound comes with time, so celebrate small steps.`,
        ar: `الكمان من الآلات الأصعب في البداية، لأنك بتحدد كل نغمة بنفسك، فأول شهور محتاجة صبر.

مع مدرس كويس ووضعية صحيحة وتمرين يومي قصير، الطالب بيتقدم بثبات. والصوت الحلو بييجي مع الوقت، فاحتفل بالخطوات الصغيرة.`
    },
    {
        id: 'drums-noise', cat: 'choose',
        title: { en: 'Drums at home: what about the noise?', ar: 'الدرامز في البيت: الصوت والإزعاج؟' },
        kw: ['drums noise', 'drum noise', 'noisy', 'loud drums', 'neighbors', 'neighbours', 'quiet drums', 'practice pad', 'electronic drum', 'صوت الدرامز', 'ازعاج', 'جيران', 'درامز هادي', 'درامز الكتروني', 'بتزعج'],
        en: `Acoustic drums are loud, but there are good quiet options.

- A practice pad with sticks lets you learn most technique and rhythm silently.
- Electronic drum kits and mesh heads reduce the volume a lot, and you can use headphones.

A beginner can start on a practice pad and move to a full kit later.`,
        ar: `الدرامز الأكوستيك صوته عالي، لكن فيه حلول هادية كويسة.

- الـ practice pad مع العصيان بتخليك تتعلم معظم التكنيك والإيقاع بهدوء.
- الدرامز الإلكتروني والجلود الشبكية (mesh) بيقللوا الصوت جداً، وتقدر تستخدم سماعات.

المبتدئ ممكن يبدأ بالـ practice pad وبعدين ينتقل لطقم كامل.`
    },
    {
        id: 'for-singing', cat: 'choose',
        title: { en: 'Which instrument for singing along?', ar: 'أنهي آلة تناسب الغنا معاها؟' },
        kw: ['singing', 'sing along', 'accompany', 'accompaniment', 'غنا', 'اغني', 'اغاني', 'مصاحبة', 'صوت حلو'],
        en: `Guitar and piano are the two best instruments for accompanying your voice. Both let you play chords while you sing.

Guitar is easy to carry. Piano makes the harmony easier to see.`,
        ar: `الجيتار والبيانو أحسن آلتين لمصاحبة الصوت. الاتنين بيخلّوك تعزف أكوردات وإنت بتغني.

الجيتار سهل الحمل، والبيانو بيخلّي الهارموني أوضح.`
    },
    {
        id: 'two-instruments', cat: 'choose',
        title: { en: 'Can I learn two instruments?', ar: 'ينفع أتعلم آلتين؟' },
        kw: ['two instruments', 'more than one instrument', 'second instrument', 'multiple instruments', 'switch instrument', 'change instrument', 'التين', 'اكتر من الة', 'الة تانية', 'اغير الة', 'غير الة'],
        en: `Yes. It is usually better to build a solid base on one instrument first (many people choose piano), then add a second one after a few months.

Learning two at once is possible if the student has time for short daily practice on each.`,
        ar: `ينفع. غالباً أفضل تبني أساس قوي في آلة واحدة الأول (ناس كتير بتختار البيانو)، وبعدها تضيف تانية بعد كام شهر.

تعلّم آلتين مع بعض ممكن لو عندك وقت لتمرين يومي قصير على كل واحدة.`
    },
    {
        id: 'other-instruments', cat: 'choose',
        title: { en: 'Which instruments do you teach?', ar: 'بتدرّسوا آلات إيه؟' },
        kw: ['other instruments', 'oud', 'flute', 'saxophone', 'ukulele', 'which instruments', 'what do you teach', 'instruments do you', 'what instruments', 'list of instruments', 'عود', 'ناي', 'ساكسفون', 'يوكوليلي', 'اي الات', 'ايه الات', 'بتدرسوا ايه', 'بتدرسو ايه', 'بتدرس ايه', 'تدرسوا ايه', 'الات بتدرسوها', 'قايمة الالات'],
        en: `We teach these instruments, always at your home:

- Electric guitar, classical guitar and bass guitar
- Violin (kamanja)
- Piano and keyboard
- Mandolin and accordion
- Recorder
- Drums and cajon
- Vocal training

Music theory is also available. For any other instrument, message us on WhatsApp and we will tell you what we can arrange.`,
        ar: `بندرّس الآلات دي، ودايماً في بيتك:

- جيتار إلكتريك وجيتار كلاسيك وجيتار بيز
- كمان (كمانجا)
- بيانو وكيبورد
- مندولين وأكورديون
- ريكوردر
- درامز وكاخون
- تدريب صوت

وفيه كمان نظرية الموسيقى. لأي آلة تانية، كلمنا على واتساب ونقولك إيه اللي نقدر ننظمه.`,
        actions: ['whatsapp']
    },
    {
        id: 'about-guitar', cat: 'choose', generic: true,
        title: { en: 'Which guitar: classical, electric or bass?', ar: 'أنهي جيتار: كلاسيك ولا إلكتريك ولا بيز؟' },
        kw: ['guitar', 'guitars', 'جيتار', 'غيتار'],
        en: `We teach three kinds of guitar:

- Classical guitar: soft nylon strings, gentle on the fingers, great for children, songs and classical pieces
- Electric guitar: rock, pop and blues, with riffs and solos
- Bass guitar: the backbone of the band, rhythm and groove

Tap one of them below, or tell me the age and I will suggest the best fit.`,
        ar: `بندرّس 3 أنواع جيتار:

- الجيتار الكلاسيك: أوتار نايلون ناعمة، ألطف على الصوابع، وممتاز للأطفال والأغاني والمقطوعات الكلاسيكية
- الجيتار الإلكتريك: روك وبوب وبلوز، مع ريفات وسولو
- جيتار البيز: عمود الفرقة، إيقاع وجروف

اختار واحد من تحت، أو قولّي السن وأرشحلك الأنسب.`
    },
    {
        id: 'about-classical', cat: 'choose', instrument: 'classical',
        title: { en: 'About classical guitar lessons', ar: 'عن دروس الجيتار الكلاسيك' },
        kw: ['classical guitar', 'nylon guitar', 'جيتار كلاسيك', 'جيتار كلاسيكي', 'كلاسيك جيتار', 'جيتار نايلون'],
        en: `Classical guitar uses soft nylon strings, so it is a gentle and warm way to start. It is a great choice for children and beginners, and for anyone who loves songs, chords and classical pieces.

You learn: posture and how to hold the guitar, chords and strumming patterns, fingerpicking technique, reading notes and basic tabs, and playing songs and classical pieces.

Music World teaches classical guitar professionally at your home, for all ages and levels.`,
        ar: `الجيتار الكلاسيك أوتاره نايلون ناعمة، فهو بداية لطيفة ودافية. اختيار ممتاز للأطفال والمبتدئين ولكل اللي بيحب الأغاني والأكوردات والمقطوعات الكلاسيكية.

هتتعلم: وضعية الجسم ومسكة الجيتار، الأكوردات وأنماط الضرب، تكنيك الفنجر بيكينج، قراءة النوتة والتابات الأساسية، وعزف أغاني ومقطوعات كلاسيكية.

Music World بتدرّس الجيتار الكلاسيك باحترافية في بيتك، لكل الأعمار والمستويات.`
    },
    {
        id: 'about-electric', cat: 'choose', instrument: 'electric',
        title: { en: 'About electric guitar lessons', ar: 'عن دروس الجيتار الإلكتريك' },
        kw: ['electric guitar', 'جيتار الكتريك', 'جيتار كهربائي', 'جيتار اليكتريك', 'الكتريك جيتار'],
        en: `Electric guitar is the sound of rock, pop and blues. Its thin strings are easier on the fingers, and lessons take you from your first chords to riffs and solos.

You learn: posture and using the pick, open chords and power chords, riffs and rhythm playing, scales and your first solos, and basic amplifier and sound settings.

You will need an amplifier and a cable. Ask the teacher before buying. Music World teaches electric guitar professionally at your home, for all ages and levels.`,
        ar: `الجيتار الإلكتريك هو صوت الروك والبوب والبلوز. أوتاره الرفيعة أريح للصوابع، والدروس بتاخدك من أول أكوردات لحد الريفات والسولو.

هتتعلم: الوضعية واستخدام الريشة، الأكوردات المفتوحة والباور كوردز، الريفات وعزف الإيقاع، السلالم وأول سولو، وإعدادات المضخم والصوت الأساسية.

هتحتاج مضخم (أمب) وكابل. اسأل المدرس قبل الشراء. Music World بتدرّس الجيتار الإلكتريك باحترافية في بيتك، لكل الأعمار والمستويات.`
    },
    {
        id: 'about-bass', cat: 'choose', instrument: 'bass',
        title: { en: 'About bass guitar lessons', ar: 'عن دروس جيتار البيز' },
        kw: ['bass guitar', 'bass', 'جيتار بيز', 'جيتار باس', 'باص جيتار', 'بيز'],
        en: `Bass guitar is the backbone of a band: it connects the rhythm of the drums with the harmony of the other instruments. Simple bass lines are quick to learn, so you can play along with songs early.

You learn: holding the bass and plucking, notes on the fretboard (4 strings: E A D G), rhythm and groove, playing along with songs and with a drummer, and reading bass tabs.

Music World teaches bass guitar professionally at your home, for all ages and levels.`,
        ar: `جيتار البيز هو عمود الفرقة: بيربط إيقاع الدرامز بهارموني باقي الآلات. خطوط الباس البسيطة سريعة التعلّم، فتقدر تعزف مع الأغاني بدري.

هتتعلم: مسكة البيز والعزف بالصوابع، النغمات على الذراع (4 أوتار: E A D G)، الإيقاع والجروف، العزف مع الأغاني ومع درامر، وقراءة تابات البيز.

Music World بتدرّس جيتار البيز باحترافية في بيتك، لكل الأعمار والمستويات.`
    },
    {
        id: 'about-piano', cat: 'choose', instrument: 'piano',
        title: { en: 'About piano lessons', ar: 'عن دروس البيانو' },
        kw: ['piano', 'بيانو'],
        en: `Piano builds a strong foundation for all of music, and every note is laid out in front of you.

You learn: hand position and the keyboard, reading notes and rhythm, scales, chords and finger technique, classical and modern pieces, and performance confidence.

Music World teaches piano professionally at your home, for all ages and levels.`,
        ar: `البيانو بيبني أساس قوي لكل الموسيقى، وكل النغمات قدامك مرتبة.

هتتعلم: وضعية اليد والكيبورد، قراءة النوتة والإيقاع، السلالم والأكوردات وتكنيك الصوابع، مقطوعات كلاسيكية وحديثة، وثقة الأداء.

Music World بتدرّس البيانو باحترافية في بيتك، لكل الأعمار والمستويات.`
    },
    {
        id: 'about-violin', cat: 'choose', instrument: 'violin',
        title: { en: 'About violin lessons', ar: 'عن دروس الكمان' },
        kw: ['violin', 'kamanja', 'kamanga', 'كمان', 'كمنجة', 'كمنجه', 'كمانجا', 'فيولين'],
        en: `The violin is the heart of classical music and a beautiful instrument to master.

You learn: holding the violin and bow correctly, producing a clear sound, intonation and ear training, reading music and playing melodies, and classical pieces and essential techniques.

Music World teaches violin professionally at your home, for all ages and levels.`,
        ar: `الكمان هو قلب الموسيقى الكلاسيكية وآلة جميلة جداً تتقنها.

هتتعلم: مسكة الكمان والقوس صح، إنتاج صوت واضح، ضبط النغمة وتدريب السمع، قراءة النوتة وعزف الألحان، ومقطوعات كلاسيكية وتكنيكات أساسية.

Music World بتدرّس الكمان باحترافية في بيتك، لكل الأعمار والمستويات.`
    },
    {
        id: 'about-drums', cat: 'choose', instrument: 'drums',
        title: { en: 'About drums lessons', ar: 'عن دروس الدرامز' },
        kw: ['drums', 'drum', 'درامز', 'دراميز', 'طبول', 'طبلة'],
        en: `Drums develop rhythm, coordination and timing, and they are a lot of fun.

You learn: sitting posture, stick grip and basic strokes, rhythm and coordination, basic beats and fills, reading drum notation, and playing along with your favorite songs.

Music World teaches drums professionally at your home, for all ages and levels.`,
        ar: `الدرامز بينمّي الإيقاع والتناسق والتوقيت، ومرحة جداً.

هتتعلم: وضعية الجلوس ومسكة العصيان والضربات الأساسية، الإيقاع والتناسق، البيتات والفيلز الأساسية، قراءة نوتة الدرامز، والعزف مع أغانيك المفضلة.

Music World بتدرّس الدرامز باحترافية في بيتك، لكل الأعمار والمستويات.`
    },

    {
        id: 'about-keyboard', cat: 'choose', instrument: 'keyboard',
        title: { en: 'About keyboard lessons', ar: 'عن دروس الكيبورد' },
        kw: ['keyboard', 'electronic keyboard', 'كيبورد', 'اورج', 'اورغ', 'اورجن'],
        en: `The keyboard is a flexible and fun way into music: it has many sounds and rhythms, you can control the volume and use headphones, and the skills you learn transfer to piano.

You learn: finding the notes and hand position, playing melodies and chords, using sounds, rhythms and accompaniment, reading notes and simple lead sheets, and playing the songs you love.

Music World teaches keyboard professionally at your home, for all ages and levels.`,
        ar: `الكيبورد طريقة مرنة وممتعة تدخل بيها الموسيقى: فيه أصوات وإيقاعات كتير، وتقدر تتحكم في الصوت وتستخدم سماعات، والمهارات اللي بتتعلمها بتتنقل للبيانو.

هتتعلم: إيجاد النغمات ووضعية اليد، عزف الألحان والأكوردات، استخدام الأصوات والإيقاعات والمصاحبة، قراءة النوتة والليد شيت البسيط، وعزف الأغاني اللي بتحبها.

Music World بتدرّس الكيبورد باحترافية في بيتك، لكل الأعمار والمستويات.`
    },
    {
        id: 'about-mandolin', cat: 'choose', instrument: 'mandolin',
        title: { en: 'About mandolin lessons', ar: 'عن دروس المندولين' },
        kw: ['mandolin', 'مندولين', 'مندلين', 'مندولينا'],
        en: `The mandolin is a small plucked string instrument with a bright, lively sound. It is tuned like the violin (G D A E), which makes it great for playing melodies, and it suits folk, classical and many world styles.

You learn: holding the mandolin and using the pick, notes on the fretboard, tremolo (the signature mandolin sound), scales and melodies, and simple chords and songs.

Music World teaches mandolin professionally at your home.`,
        ar: `المندولين آلة وترية صغيرة بتتعزف بالريشة، وصوتها ساطع وحيوي. مضبوطة زي الكمان (G D A E)، فهي ممتازة لعزف الألحان، وتناسب الموسيقى الشعبية والكلاسيكية وأنماط عالمية كتير.

هتتعلم: مسكة المندولين واستخدام الريشة، النغمات على الذراع، التريمولو (الصوت المميز للمندولين)، السلالم والألحان، والأكوردات والأغاني البسيطة.

Music World بتدرّس المندولين باحترافية في بيتك.`
    },
    {
        id: 'about-accordion', cat: 'choose', instrument: 'accordion',
        title: { en: 'About accordion lessons', ar: 'عن دروس الأكورديون' },
        kw: ['accordion', 'اكورديون', 'اوكورديون', 'اوكرديون', 'اكرديون', 'اكورديان'],
        en: `The accordion has a rich and expressive sound, and it lets you play melody and accompaniment together. It is loved in many folk and oriental styles.

You learn: posture and bellows control, right-hand melodies, left-hand basses and chords, simple songs and rhythm styles, and reading notes and playing by ear.

Full-size accordions are heavy, and smaller sizes exist for young students, so ask the teacher before buying. Music World teaches accordion professionally at your home.`,
        ar: `الأكورديون صوته غني ومعبّر، وبيخليك تعزف اللحن والمصاحبة مع بعض. ومحبوب في أنماط شعبية وشرقية كتير.

هتتعلم: الوضعية والتحكم في المنفاخ، ألحان اليد اليمين، باصات وأكوردات اليد الشمال، أغاني بسيطة وأنماط إيقاعية، وقراءة النوتة والعزف بالسمع.

الأكورديون كامل الحجم تقيل، وفيه مقاسات أصغر للطلاب الصغيرين، فاسأل المدرس قبل الشراء. Music World بتدرّس الأكورديون باحترافية في بيتك.`
    },
    {
        id: 'about-recorder', cat: 'choose', instrument: 'recorder',
        title: { en: 'About recorder lessons', ar: 'عن دروس الريكوردر' },
        kw: ['recorder', 'ريكوردر', 'ريكوردير', 'ريكورد', 'الريكوردر'],
        en: `The recorder is a simple, affordable wind instrument and a popular first step for children. It teaches breath control, finger coordination and note reading in a fun way.

You learn: holding the recorder and breathing correctly, producing a clear tone, notes and fingerings, reading music, and playing simple songs.

Music World teaches recorder professionally at your home.`,
        ar: `الريكوردر آلة نفخ بسيطة ورخيصة، وبداية مشهورة للأطفال. بتعلّم التحكم في النفس وتناسق الصوابع وقراءة النوتة بطريقة ممتعة.

هتتعلم: مسكة الريكوردر والتنفس الصح، إنتاج صوت واضح، النغمات ووضع الصوابع، قراءة النوتة، وعزف أغاني بسيطة.

Music World بتدرّس الريكوردر باحترافية في بيتك.`
    },
    {
        id: 'about-cajon', cat: 'choose', instrument: 'cajon',
        title: { en: 'About cajon lessons', ar: 'عن دروس الكاخون' },
        kw: ['cajon', 'كاخون', 'كاجون', 'كاهون', 'كخون'],
        en: `The cajon is a box-shaped percussion instrument that you sit on and play with your hands. It is easy to start, quieter than a drum kit, and great for keeping the rhythm with songs.

You learn: sitting posture and hand technique, bass and slap sounds, basic rhythms and patterns, accompanying songs, and timing and simple fills.

Music World teaches cajon professionally at your home.`,
        ar: `الكاخون آلة إيقاع على شكل صندوق، بتقعد عليه وتعزف بإيديك. سهل في البداية، وأهدى من طقم الدرامز، وممتاز لضبط الإيقاع مع الأغاني.

هتتعلم: وضعية الجلوس وتكنيك اليد، صوت الباص والسلاب، الإيقاعات والأنماط الأساسية، مصاحبة الأغاني، والتوقيت والفيلز البسيطة.

Music World بتدرّس الكاخون باحترافية في بيتك.`
    },
    {
        id: 'about-vocal', cat: 'choose', instrument: 'vocal',
        title: { en: 'About vocal training', ar: 'عن تدريب الصوت' },
        kw: ['vocal training', 'vocal lessons', 'singing lessons', 'voice training', 'voice lessons', 'vocal', 'تدريب صوت', 'تدريب الصوت', 'تدريب صوتي', 'دروس غنا', 'دروس غناء', 'تعلم الغناء'],
        en: `Vocal training helps you sing with a clearer, healthier and more confident voice. Lessons fit the student's age and level, from playful singing games for young children to technique and performance for older students.

You learn: posture and breathing, warm-ups and healthy singing habits, pitch and ear training, tone and vocal range, and singing songs with expression and confidence.

Music World teaches vocal training professionally at your home, and it goes well with any instrument.`,
        ar: `تدريب الصوت بيساعدك تغني بصوت أوضح وأصح وأكتر ثقة. الدروس بتناسب سن الطالب ومستواه، من ألعاب غنا ممتعة للأطفال الصغيرين لحد التكنيك والأداء للأكبر.

هتتعلم: الوضعية والتنفس، التسخين وعادات الغنا الصحية، ضبط النغمة وتدريب السمع، جودة الصوت ومداه، وغنا الأغاني بإحساس وثقة.

Music World بتدرّس تدريب الصوت باحترافية في بيتك، وبيتماشى مع أي آلة.`
    },

    /* ======================= HOW LEARNING WORKS ======================= */

    {
        id: 'how-long-learn', cat: 'learn',
        title: { en: 'How long until I can play songs?', ar: 'هاخد وقت قد إيه لحد ما أعزف أغاني؟' },
        kw: ['how long to learn', 'how long until', 'how fast', 'how many months', 'how soon', 'learn quickly', 'time to learn', 'هاخد قد ايه', 'اتعلم بسرعة', 'كام شهر', 'امتى اعزف', 'اتعلم في'],
        en: `It depends on the instrument, practice time and age, so there is no fixed answer. As a general idea, with regular short practice many beginners can play simple songs within a few weeks to a couple of months, and feel comfortable after a year or more.

Consistency beats long sessions: 15-30 minutes on most days is better than two hours once a week.`,
        ar: `بيختلف حسب الآلة ووقت التمرين والسن، فمفيش إجابة ثابتة. كفكرة عامة، مع تمرين قصير منتظم كتير من المبتدئين بيعزفوا أغاني بسيطة خلال كام أسبوع لشهرين، وبيرتاحوا أكتر بعد سنة أو أكتر.

الانتظام أهم من طول الجلسة: 15 لـ 30 دقيقة معظم الأيام أحسن من ساعتين مرة في الأسبوع.`
    },
    {
        id: 'read-music', cat: 'learn',
        title: { en: 'Do I need to read music notes?', ar: 'لازم أتعلم قراءة النوتة؟' },
        kw: ['read music', 'reading music', 'sheet music', 'notation', 'read notes', 'tabs', 'قراءة النوتة', 'النوتة', 'نوتة', 'اقرا نوتة', 'تابات'],
        en: `Not to start, but it helps a lot. Reading notes lets you learn new pieces on your own, and it is essential for piano and violin.

On guitar you can begin with chords and tabs and add note reading later. Learning to read gradually from the start makes everything easier.`,
        ar: `مش لازم عشان تبدأ، بس بتفرق جداً. قراءة النوتة بتخليك تتعلم مقطوعات جديدة لوحدك، وهي أساسية في البيانو والكمان.

في الجيتار تقدر تبدأ بالأكوردات والتابات وتضيف قراءة النوتة بعدين. والتدرّج في القراءة من الأول بيسهّل كل حاجة.`
    },
    {
        id: 'ear-training', cat: 'learn',
        title: { en: 'What is ear training?', ar: 'يعني إيه تدريب السمع؟' },
        kw: ['ear training', 'by ear', 'perfect pitch', 'absolute pitch', 'relative pitch', 'play by ear', 'تدريب السمع', 'اذن موسيقية', 'حس موسيقي', 'بالسمع'],
        en: `Ear training means learning to recognize notes, intervals, chords and rhythms by listening. It helps you play in tune, learn songs by ear and improvise.

Perfect (absolute) pitch is rare, but relative pitch, which is recognizing the distance between notes, can be improved a lot by most people with regular practice.`,
        ar: `تدريب السمع معناه إنك تتعلم تتعرف على النغمات والمسافات والأكوردات والإيقاعات بالسمع. وده بيساعدك تعزف مضبوط وتتعلم الأغاني بالسمع وتأدلب.

السمع المطلق (perfect pitch) نادر، لكن السمع النسبي، وهو إنك تعرف المسافة بين النغمات، أغلب الناس تقدر تحسّنه كتير بالتمرين المنتظم.`
    },
    {
        id: 'rhythm-timing', cat: 'learn',
        title: { en: 'How do I improve my rhythm and timing?', ar: 'أحسّن الإيقاع والتوقيت إزاي؟' },
        kw: ['rhythm', 'timing', 'keep time', 'steady beat', 'clap', 'إيقاع', 'ايقاع', 'توقيت', 'ضبط الوقت'],
        en: `Practice with a metronome, starting slowly. Clap or tap the rhythm before playing it, count out loud ("1 and 2 and"), and record yourself to hear where you rush or drag.

Playing along with songs is also a great way to feel the beat.`,
        ar: `تمرن على الميترونوم وابدأ ببطء. صفّق أو اضرب الإيقاع قبل ما تعزفه، وعدّ بصوت عالي ("1 و 2 و")، وسجّل نفسك عشان تسمع فين بتستعجل أو بتتأخر.

والعزف مع الأغاني كمان طريقة ممتازة تحس بيها بالـ beat.`
    },
    {
        id: 'first-lesson', cat: 'learn',
        title: { en: 'What happens in the first lesson?', ar: 'إيه اللي بيحصل في أول درس؟' },
        kw: ['first lesson', 'first class', 'what to expect', 'trial lesson', 'beginner lesson', 'اول درس', 'اول حصة', 'ايه اللي بيحصل'],
        en: `A good first lesson usually includes getting to know the student (age, level, goals and favorite music), then trying the basics together: posture, how to hold the instrument and a first simple sound or song, so the student leaves having played something.

At Music World, lessons are personalized to the student's level and goals, and the teacher builds the plan from there.`,
        ar: `الدرس الأول الكويس غالباً بيشمل التعرف على الطالب (السن والمستوى والأهداف والموسيقى المفضلة)، وبعدين تجربة الأساسيات مع بعض: الوضعية ومسكة الآلة وأول صوت أو أغنية بسيطة، عشان الطالب يمشي وهو عزف حاجة.

في Music World الدروس بتتفصّل على مستوى الطالب وأهدافه، والمدرس بيبني الخطة من هناك.`,
        actions: ['book']
    },
    {
        id: 'lesson-length', cat: 'learn',
        title: { en: 'How long and how often should lessons be?', ar: 'مدة الدرس وعدده في الأسبوع؟' },
        kw: ['lesson length', 'how long is a lesson', 'how often', 'lessons per week', 'once a week', 'twice a week', 'duration of lesson', 'مدة الدرس', 'كام مرة في الاسبوع', 'مرتين في الاسبوع', 'مدة الحصة', 'عدد الحصص'],
        en: `A common starting point is one lesson per week. Younger children (around 3-6) usually do best with shorter lessons of about 20-30 minutes, while older children, teenagers and adults often take 30-60 minutes.

Between lessons, short daily practice makes the real difference. Message us on WhatsApp to arrange what suits you.`,
        ar: `نقطة البداية الشائعة هي درس واحد في الأسبوع. الأطفال الأصغر (حوالي 3 لـ 6) غالباً بيستفيدوا أكتر من دروس أقصر حوالي 20 لـ 30 دقيقة، والأكبر والمراهقين والكبار غالباً 30 لـ 60 دقيقة.

بين الدروس، التمرين اليومي القصير هو اللي بيعمل الفرق الحقيقي. كلمنا على واتساب ننظم اللي يناسبك.`,
        actions: ['whatsapp']
    },
    {
        id: 'intensive', cat: 'learn',
        title: { en: 'Can I have more than one lesson per week?', ar: 'ينفع أخد أكتر من حصة في الأسبوع؟' },
        kw: ['intensive', 'more lessons', 'more than one lesson', 'two lessons a week', 'three lessons', 'extra lessons', 'crash course', 'faster progress', 'مكثف', 'تكثيف', 'اكتر من حصة', 'حصتين في الاسبوع', 'حصص اكتر', 'كورس مكثف', 'حصتين'],
        en: `Yes. The standard plan is one lesson per week, but an intensive schedule with more lessons per week is also available, for students who want faster progress or are preparing for something specific.

Tell us your goal and your availability on WhatsApp and we will arrange it.`,
        ar: `أيوه. الخطة العادية حصة كل أسبوع، لكن الجدول المكثف بحصص أكتر في الأسبوع متاح برضه، للطلاب اللي عايزين يتقدموا أسرع أو بيجهّزوا لحاجة معينة.

قولنا هدفك وأوقاتك المتاحة على واتساب ونظمه معاك.`,
        actions: ['whatsapp']
    },
    {
        id: 'plateau', cat: 'learn',
        title: { en: 'I feel stuck, what should I do?', ar: 'حاسس إني واقف مكاني، أعمل إيه؟' },
        kw: ['stuck', 'plateau', 'not improving', 'no progress', 'bored', 'frustrated', 'واقف مكاني', 'مفيش تقدم', 'زهقت', 'محبط', 'مش بتحسن'],
        en: `Plateaus are normal, and every musician goes through them. Try slowing down, break a hard passage into small parts, change your routine, learn a song you love, or record yourself to notice small progress.

Tell your teacher so they can adjust the plan.`,
        ar: `الوقوف في مكان شيء طبيعي وكل موسيقي بيمر بيه. جرّب تبطّأ، وقسّم الجزء الصعب لأجزاء صغيرة، وغيّر الروتين، وتعلّم أغنية بتحبها، أو سجّل نفسك عشان تلاحظ التقدم الصغير.

وقول لمدرسك عشان يعدّل الخطة.`
    },
    {
        id: 'stage-fright', cat: 'learn',
        title: { en: 'How to deal with performance anxiety?', ar: 'إزاي أتغلب على رهبة المسرح؟' },
        kw: ['nervous', 'stage fright', 'performance anxiety', 'recital', 'concert', 'afraid to play', 'رهبة', 'خوف', 'حفلة', 'مسرح', 'توتر', 'اعزف قدام'],
        en: `Nerves are normal. Play for family and friends often, start with short pieces you know well, and practice the whole performance from start to finish.

Slow deep breaths before you begin help, and remember that your listeners are on your side.`,
        ar: `التوتر طبيعي. اعزف لأهلك وأصحابك كتير، وابدأ بمقطوعات قصيرة بتعرفها كويس، وتمرن على الأداء كله من الأول للآخر.

تنفّس بعمق وببطء قبل ما تبدأ، وافتكر إن اللي بيسمعوك في صفّك.`
    },

    /* ======================= PRACTICE TIPS ======================= */

    {
        id: 'practice-how-long', cat: 'practice',
        title: { en: 'How long should I practice each day?', ar: 'أتمرن قد إيه كل يوم؟' },
        kw: ['practice', 'practic', 'how long to practice', 'daily practice', 'minutes a day', 'how much to practice', 'تمرن', 'تمرين', 'كام دقيقة', 'يوميا', 'اتمرن', 'كل يوم'],
        en: `A helpful guide, not a strict rule:

- Ages 3-6: 5-10 minutes, playful
- Ages 7-10: 15-20 minutes
- Ages 11 and up, and adults: 20-40 minutes

Short and regular is better than long and rare. As you advance, sessions naturally get longer.`,
        ar: `دليل مفيد مش قاعدة صارمة:

- من 3 لـ 6 سنين: 5 لـ 10 دقايق بشكل مرح
- من 7 لـ 10: 15 لـ 20 دقيقة
- من 11 فوق والكبار: 20 لـ 40 دقيقة

القصير المنتظم أحسن من الطويل النادر. ومع التقدم الجلسات بتطول طبيعي.`
    },
    {
        id: 'practice-tips', cat: 'practice',
        title: { en: 'How to practice effectively?', ar: 'إزاي أتمرن بفعالية؟' },
        kw: ['practice tips', 'effective practice', 'how to practice', 'practice better', 'improve faster', 'نصايح التمرين', 'تمرن ازاي', 'اتمرن ازاي', 'احسن بسرعة', 'تمرين فعال', 'كيف اتمرن', 'كيف اتدرب', 'اتدرب ازاي', 'ازاي اتدرب'],
        en: `- Set a small goal for each session
- Warm up first
- Play slowly, then speed up gradually
- Repeat the hard 2-4 bars, not the whole piece
- Use a metronome
- Record yourself and listen back
- End with something you enjoy

Practicing at the same time every day builds the habit.`,
        ar: `- حدد هدف صغير لكل جلسة
- سخّن الأول
- اعزف ببطء وزوّد السرعة تدريجياً
- كرر الـ 2 لـ 4 ميزان الصعبين، مش المقطوعة كلها
- استخدم ميترونوم
- سجّل نفسك واسمع
- اختم بحاجة بتحبها

والتمرين في نفس الوقت كل يوم بيبني العادة.`
    },
    {
        id: 'metronome', cat: 'practice',
        title: { en: 'What is a metronome and how do I use it?', ar: 'إيه هو الميترونوم وأستخدمه إزاي؟' },
        kw: ['metronome', 'bpm', 'click track', 'ميترونوم', 'ميترنوم', 'مترونوم'],
        en: `A metronome is a device or app that clicks at a steady speed, measured in beats per minute (BPM).

Start at a slow speed where you play without mistakes, then raise it by about 4-5 BPM at a time. It trains steady timing, which matters for every instrument.`,
        ar: `الميترونوم جهاز أو تطبيق بيدق بسرعة ثابتة، بتتقاس بعدد الدقات في الدقيقة (BPM).

ابدأ بسرعة بطيئة تعزف فيها من غير أخطاء، وبعدين زوّدها حوالي 4 لـ 5 BPM كل مرة. وبيدرّبك على توقيت ثابت، وده مهم لأي آلة.`
    },
    {
        id: 'practice-routine', cat: 'practice',
        title: { en: 'A simple practice routine', ar: 'روتين تمرين بسيط' },
        kw: ['routine', 'practice plan', 'schedule practice', 'session plan', 'روتين', 'خطة تمرين', 'جدول تمرين'],
        en: `A 30-minute example:

- 5 min: warm-up (scales or easy exercises)
- 10 min: technique or the new skill from the lesson
- 10 min: your piece or song, focusing on the hard parts
- 5 min: play something just for fun

Shorten the times for younger students.`,
        ar: `مثال لجلسة 30 دقيقة:

- 5 دقايق: تسخين (سلالم أو تمارين سهلة)
- 10 دقايق: تكنيك أو المهارة الجديدة من الدرس
- 10 دقايق: المقطوعة أو الأغنية، مع التركيز على الأجزاء الصعبة
- 5 دقايق: اعزف أي حاجة للمتعة

وقلّل الأوقات للطلاب الأصغر.`
    },
    {
        id: 'motivation', cat: 'practice',
        title: { en: 'How to stay motivated?', ar: 'إزاي أفضل متحمس؟' },
        kw: ['motivation', 'motivated', 'give up', 'lose interest', 'حماس', 'متحمس', 'دافع', 'ابطل', 'اوقف'],
        en: `Choose songs you love, set small goals and celebrate them, play for people, and track your progress by recording yourself once a month.

A regular lesson time with a teacher keeps you on track, and short daily practice is easier to keep than long sessions.`,
        ar: `اختار أغاني بتحبها، وحدد أهداف صغيرة واحتفل بيها، واعزف قدام ناس، وتابع تقدمك بإنك تسجّل نفسك مرة في الشهر.

ميعاد درس ثابت مع مدرس بيخليك ماشي صح، والتمرين اليومي القصير أسهل في الاستمرار من الجلسات الطويلة.`
    },
    {
        id: 'memorize', cat: 'practice',
        title: { en: 'How to memorize a piece?', ar: 'إزاي أحفظ مقطوعة؟' },
        kw: ['memorize', 'memorise', 'by heart', 'from memory', 'حفظ', 'احفظ', 'عن ظهر قلب'],
        en: `Learn it in small sections and then join them together. Practice away from the instrument too: sing it, tap the rhythm and picture the notes.

Play it slowly from memory, then check the music. Good sleep also helps your brain store what you practiced.`,
        ar: `اتعلمها على أجزاء صغيرة وبعدين اربطهم ببعض. وتمرن بعيد عن الآلة كمان: غنّيها واضرب الإيقاع وتخيّل النوتات.

اعزفها ببطء من الذاكرة وبعدين راجع النوتة. والنوم الكويس بيساعد مخك يخزّن اللي اتمرنت عليه.`
    },

    /* ======================= MUSIC THEORY BASICS ======================= */

    {
        id: 'note-names', cat: 'theory',
        title: { en: 'What are the note names?', ar: 'إيه أسماء النغمات؟' },
        kw: ['note names', 'names of notes', 'do re mi', 'solfege', 'solfa', 'اسماء النغمات', 'دو ري مي', 'دو ري', 'سلم النغمات', 'نغمات', 'sharp', 'flat', 'دييز', 'بيمول'],
        en: `There are 7 natural notes: C D E F G A B, which are Do Re Mi Fa Sol La Si in solfege. After B the pattern repeats at a higher pitch (an octave).

Between most of them there are sharps (#) and flats (b), the black keys on a piano. The exceptions are E-F and B-C, which have no note between them.`,
        ar: `فيه 7 نغمات أساسية: C D E F G A B، وهي دو ري مي فا صول لا سي. بعد السي النمط بيتكرر بدرجة أعلى (أوكتاف).

وبين معظمها فيه دييز (#) وبيمول (b)، وهم المفاتيح السودا في البيانو. الاستثناء هو بين E و F وبين B و C، مفيش نغمة بينهم.`
    },
    {
        id: 'staff-clefs', cat: 'theory',
        title: { en: 'What are the staff and clefs?', ar: 'إيه هو الحامل والمفاتيح الموسيقية؟' },
        kw: ['staff', 'stave', 'clef', 'treble', 'bass clef', 'g clef', 'مفتاح صول', 'مفتاح فا', 'حامل', 'خمسة خطوط', 'مفتاح'],
        en: `The staff is the 5 lines and 4 spaces where notes are written. A clef tells you which pitches the lines mean.

The treble (G) clef is for higher notes, like the right hand on piano, violin and guitar. The bass (F) clef is for lower notes, like the left hand on piano.`,
        ar: `الحامل هو الـ 5 خطوط والـ 4 مسافات اللي بتتكتب عليهم النوتات. والمفتاح الموسيقي بيحدد النغمات اللي الخطوط دي بتمثلها.

مفتاح صول (treble) للنغمات الأعلى، زي اليد اليمين في البيانو والكمان والجيتار. ومفتاح فا (bass) للنغمات الأوطى، زي اليد الشمال في البيانو.`
    },
    {
        id: 'scales', cat: 'theory',
        title: { en: 'What is a major scale?', ar: 'إيه هو السلم الماجور؟' },
        kw: ['scale', 'major scale', 'whole step', 'semitone', 'سلم', 'سلم ماجور', 'سلالم', 'نص تون', 'السلم الماجور', 'السلم الكبير', 'السلالم الموسيقية'],
        en: `A scale is a set of notes in order. The major scale follows this pattern of steps: whole, whole, half, whole, whole, whole, half.

Starting on C it uses only the white keys: C D E F G A B C. Scales build finger technique and your ear, and they are the base for chords and melodies.`,
        ar: `السلم مجموعة نغمات مرتبة. السلم الماجور بيمشي بالنمط ده: تون، تون، نص تون، تون، تون، تون، نص تون.

لو بدأنا من دو (C) بيستخدم المفاتيح البيضا بس: C D E F G A B C. السلالم بتبني تكنيك الصوابع والسمع، وهي أساس الأكوردات والألحان.`
    },
    {
        id: 'chords', cat: 'theory',
        title: { en: 'What is a chord?', ar: 'إيه هو الأكورد؟' },
        kw: ['chord', 'chords', 'major chord', 'minor chord', 'triad', 'اكورد', 'اكوردات', 'كورد'],
        en: `A chord is three or more notes played together. The basic type is a triad: root, third and fifth.

A major chord sounds bright and happy, and a minor chord sounds softer or sadder. C major is C + E + G, and A minor is A + C + E.`,
        ar: `الأكورد هو 3 نغمات أو أكتر بتتعزف مع بعض. النوع الأساسي هو التراياد: الجذر والثالثة والخامسة.

الأكورد الماجور صوته مبهج، والمينور صوته أهدى أو أحزن. C ماجور هو C + E + G، و A مينور هو A + C + E.`
    },
    {
        id: 'note-values', cat: 'theory',
        title: { en: 'How long do notes last?', ar: 'النوتة بتاخد قد إيه؟' },
        kw: ['note value', 'note values', 'whole note', 'half note', 'quarter note', 'eighth note', 'rests', 'duration of notes', 'قيم النغمات', 'قيم النوتات', 'دائرة', 'بيضاء', 'سوداء', 'سكتة'],
        en: `In 4/4 time:

- Whole note: 4 beats
- Half note: 2 beats
- Quarter note: 1 beat
- Eighth note: half a beat

A rest is a silence of the same length. A dot after a note makes it one and a half times longer.`,
        ar: `في ميزان 4/4:

- الدائرة (whole): 4 أزمنة
- البيضاء (half): زمنين
- السوداء (quarter): زمن واحد
- المفردة (eighth): نص زمن

السكتة هي صمت بنفس المدة. والنقطة بعد النوتة بتخليها مرة ونص أطول.`
    },
    {
        id: 'time-signature', cat: 'theory',
        title: { en: 'What is a time signature?', ar: 'إيه هو الميزان الموسيقي؟' },
        kw: ['time signature', '4/4', '3/4', '6/8', 'meter', 'الميزان', 'ميزان', 'موازين'],
        en: `A time signature, like 4/4 or 3/4, tells you how many beats are in each bar (top number) and which note gets one beat (bottom number).

4/4 counts 1-2-3-4 and is the most common. 3/4 counts 1-2-3, like a waltz.`,
        ar: `الميزان، زي 4/4 أو 3/4، بيقولك فيه كام زمن في كل ميزان (الرقم اللي فوق) وأنهي نوتة بتاخد زمن واحد (الرقم اللي تحت).

4/4 بيتعد 1-2-3-4 وهو الأكتر شيوعاً. و 3/4 بيتعد 1-2-3 زي الفالس.`
    },
    {
        id: 'tempo-dynamics', cat: 'theory',
        title: { en: 'What are tempo and dynamics?', ar: 'إيه هما التمبو والديناميكا؟' },
        kw: ['tempo', 'dynamics', 'forte', 'allegro', 'andante', 'adagio', 'crescendo', 'ديناميكا', 'فورتي', 'اليجرو', 'اندانتي', 'سرعة الموسيقى'],
        en: `Tempo is the speed of the music. It is measured in BPM or shown with Italian words: adagio (slow), andante (walking pace), allegro (fast).

Dynamics are the loudness: p (piano) means soft, f (forte) means loud, and crescendo means getting gradually louder.`,
        ar: `التمبو هو سرعة الموسيقى. بيتقاس بـ BPM أو بيتكتب بكلمات إيطالية: adagio (بطيء)، andante (سرعة المشي)، allegro (سريع).

الديناميكا هي علو الصوت: p (بيانو) يعني هادي، و f (فورتي) يعني عالي، و crescendo يعني بيعلى تدريجياً.`
    },
    {
        id: 'key-signature', cat: 'theory',
        title: { en: 'What is a key signature?', ar: 'إيه هي علامات التحويل في أول المقطوعة؟' },
        kw: ['key signature', 'sharps and flats', 'key of', 'what key', 'علامات التحويل', 'علامات تحويل'],
        en: `A key signature, written at the start of each line, shows which notes are sharp (#) or flat (b) throughout the piece, so you do not need to mark each one.

For example, G major has one sharp (F#), and F major has one flat (Bb).`,
        ar: `علامات التحويل اللي بتتكتب في أول كل سطر بتبيّن أنهي نغمات دييز (#) أو بيمول (b) طول المقطوعة، فمش محتاج تعلّم كل واحدة.

مثلاً سلم صول ماجور فيه دييز واحد (F#)، وسلم فا ماجور فيه بيمول واحد (Bb).`
    },
    {
        id: 'maqam', cat: 'theory',
        title: { en: 'What are Arabic maqams?', ar: 'إيه هي المقامات العربية؟' },
        kw: ['maqam', 'maqamat', 'arabic scale', 'arabic music', 'quarter tone', 'microtone', 'bayati', 'hijaz', 'rast', 'nahawand', 'saba', 'مقام', 'مقامات', 'راست', 'بياتي', 'حجاز', 'نهاوند', 'صبا', 'ربع تون', 'ربع صوت', 'موسيقى عربية'],
        en: `A maqam is the melodic system of Arabic music: a scale with its own pattern of steps, some of them quarter tones (smaller than a piano semitone), its own mood and typical phrases.

Common maqams are Rast, Bayati, Hijaz, Nahawand, Saba, Kurd and Ajam. Roughly, Ajam is similar to the major scale and Nahawand to the minor scale.

A standard piano has no quarter tones, so maqams are played by approximation on it, while violin and oud can play them exactly. Ask our team if you want maqams to be part of your lessons.`,
        ar: `المقام هو النظام اللحني في الموسيقى العربية: سلم له نمط خطوات خاص، بعضها أرباع تون (أصغر من نص التون في البيانو)، وله طابعه وجمله المميزة.

من المقامات الشائعة: راست، بياتي، حجاز، نهاوند، صبا، كرد، وعجم. تقريباً العجم قريب من السلم الماجور، والنهاوند قريب من المينور.

البيانو العادي مفيهوش أرباع تون، فبيتعزف عليه المقام بالتقريب، لكن الكمان والعود يقدروا يعزفوه بدقة. اسأل فريقنا لو عايز المقامات تبقى جزء من دروسك.`,
        actions: ['whatsapp']
    },

    /* ======================= BUYING & CARING ======================= */

    {
        id: 'buy-guitar', cat: 'buying',
        title: { en: 'What guitar should I buy as a beginner?', ar: 'أشتري جيتار إيه كمبتدئ؟' },
        kw: ['buy guitar', 'buying guitar', 'which guitar', 'guitar size', 'guitar price', 'beginner guitar', 'شراء جيتار', 'اشتري جيتار', 'جيتار للمبتدئين', 'مقاس الجيتار'],
        en: `- Size: children usually need a smaller guitar (1/2 or 3/4). Adults use a full size.
- Strings: nylon strings are softer on the fingers. Steel strings sound brighter but are harder at first.
- Comfort: a low string height (easy to press) matters more than a famous brand.
- Extras: a clip-on tuner or tuner app, spare strings, and a strap or footrest.

Ask the teacher before buying; they can advise on the right model and size.`,
        ar: `- المقاس: الأطفال غالباً محتاجين جيتار أصغر (1/2 أو 3/4). الكبار بيستخدموا الحجم الكامل.
- الأوتار: أوتار النايلون ألطف على الصوابع. والأوتار المعدن صوتها أسطع بس أصعب في الأول.
- الراحة: ارتفاع الأوتار المنخفض (سهل الضغط) أهم من الماركة المشهورة.
- إضافات: تيونر كليب أو تطبيق ضبط، أوتار احتياطي، وستراب أو مسند للرجل.

اسأل المدرس قبل الشراء؛ يقدر ينصحك بالموديل والمقاس المناسب.`
    },
    {
        id: 'buy-piano', cat: 'buying',
        title: { en: 'What do I need to buy for piano?', ar: 'محتاج أشتري إيه للبيانو؟' },
        kw: ['buy piano', 'buy keyboard', 'piano price', '61 keys', '88 keys', 'sustain pedal', 'keyboard stand', 'شراء بيانو', 'اشتري بيانو', 'اشتري كيبورد', '88 مفتاح', '61 مفتاح', 'دواسة'],
        en: `For a beginner keyboard or digital piano, look for full-size keys: ideally 61 keys at minimum, and 88 keys with weighted action as the student advances.

Add a stable stand or table, an adjustable bench or chair at the right height, a sustain pedal, and headphones for quiet practice.`,
        ar: `لكيبورد أو بيانو رقمي للمبتدئ، دوّر على مفاتيح كاملة الحجم: يفضل 61 مفتاح على الأقل، و 88 مفتاح بمفاتيح تقيلة مع تقدم الطالب.

ضيف ستاند أو ترابيزة ثابتة، وكرسي أو بنش قابل للتعديل بالارتفاع المناسب، ودواسة سستين، وسماعات للتمرين الهادي.`
    },
    {
        id: 'buy-violin', cat: 'buying',
        title: { en: 'How to choose a violin size?', ar: 'إزاي أختار مقاس الكمان؟' },
        kw: ['buy violin', 'violin size', 'rent violin', 'rosin', 'shoulder rest', 'beginner violin', 'شراء كمان', 'مقاس الكمان', 'ايجار كمان', 'روزن', 'شولدر', 'كمان للمبتدئين'],
        en: `Violins come in sizes (from very small fractional sizes up to full size), chosen by arm length, so children move up in size as they grow. Renting is a smart option for children.

You will also need a bow, rosin, a shoulder rest (or sponge) and a tuner. Have the teacher check the size and setup before buying.`,
        ar: `الكمان بييجي بمقاسات (من أحجام صغيرة جداً لحد الحجم الكامل)، وبتتحدد بطول الدراع، فالأطفال بيكبّروا المقاس مع النمو. الإيجار اختيار ذكي للأطفال.

وهتحتاج كمان قوس وروزن وشولدر ريست (أو إسفنجة) وتيونر. خلي المدرس يتأكد من المقاس والتجهيز قبل الشراء.`
    },
    {
        id: 'buy-drums', cat: 'buying',
        title: { en: 'What do I need to start drums?', ar: 'محتاج إيه عشان أبدأ درامز؟' },
        kw: ['buy drums', 'drum kit', 'drum sticks', 'sticks', 'drum price', 'شراء درامز', 'طقم درامز', 'عصيان', 'عصي'],
        en: `Start with a practice pad and a pair of 5A sticks. That is a cheap and quiet way to learn the basics.

Later, choose between an acoustic kit (best feel, loud) and an electronic kit (volume control, headphones, takes less space). Ask the teacher before buying a full kit.`,
        ar: `ابدأ بـ practice pad وزوج عصيان 5A. دي طريقة رخيصة وهادية تتعلم بيها الأساسيات.

بعدين اختار بين طقم أكوستيك (أحسن إحساس، صوته عالي) وطقم إلكتروني (تحكم في الصوت وسماعات ومساحة أقل). اسأل المدرس قبل ما تشتري طقم كامل.`
    },
    {
        id: 'tuning', cat: 'buying',
        title: { en: 'How do I tune my instrument?', ar: 'أضبط (أدوزن) الآلة إزاي؟' },
        kw: ['tune', 'tuning', 'tuner', 'out of tune', 'standard tuning', 'ضبط الالة', 'دوزان', 'دوزن', 'تيونر', 'نشاز', 'مضبوط', 'how to tune', 'how do i tune', 'tune my', 'tune the', 'ادوزن', 'ازاي ادوزن', 'اظبط الالة', 'اضبط الالة'],
        en: `Use a clip-on tuner or a tuner app, and tune up to the note (coming from below) so the string stays in tune.

- Guitar (standard, thickest to thinnest string): E A D G B E
- Violin and mandolin (lowest to highest): G D A E
- Bass guitar (4 strings): E A D G

An acoustic piano needs a professional tuner, usually once or twice a year. Digital pianos never need tuning.`,
        ar: `استخدم تيونر كليب أو تطبيق ضبط، واضبط وإنت طالع للنغمة (من تحت) عشان الوتر يثبت.

- الجيتار (الضبط العادي، من أتخن وتر لأرفع وتر): E A D G B E
- الكمان والمندولين (من الأوطى للأعلى): G D A E
- جيتار البيز (4 أوتار): E A D G

البيانو الأكوستيك محتاج فني ضبط محترف، غالباً مرة أو مرتين في السنة. والبيانو الرقمي مبيحتاجش ضبط.`
    },
    {
        id: 'care-climate', cat: 'buying',
        title: { en: 'How do I care for my instrument in the UAE heat?', ar: 'أحافظ على الآلة إزاي في حر الإمارات؟' },
        kw: ['care', 'maintenance', 'heat', 'humidity', 'hot weather', 'in the car', 'air conditioning', 'clean instrument', 'عناية', 'صيانة', 'حرارة', 'رطوبة', 'سيارة', 'تنظيف الالة', 'تكييف', 'الجو', 'الجو حر', 'في الحر', 'حر الامارات', 'protect my instrument', 'take care of my'],
        en: `Heat and sudden changes damage instruments, especially wooden ones like guitars and violins.

- Never leave an instrument in a parked car or in direct sun
- Keep it in its case when not in use
- Avoid storing it in front of strong air conditioning
- Wipe the strings and body after playing
- Move it gradually between very hot and cold places when you can`,
        ar: `الحر والتغيرات المفاجئة بتأذي الآلات، خصوصاً الخشبية زي الجيتار والكمان.

- متسيبش الآلة في عربية واقفة أو في الشمس المباشرة
- خليها في الشنطة (الكيس) لما مش بتستخدمها
- تجنب تخزينها قدام تكييف قوي
- امسح الأوتار والجسم بعد العزف
- انقلها بالتدريج بين الأماكن الحارة جداً والباردة لو أمكن`
    },
    {
        id: 'strings-change', cat: 'buying',
        title: { en: 'When should I change strings?', ar: 'أغيّر الأوتار إمتى؟' },
        kw: ['change strings', 'strings change', 'string broke', 'broken string', 'new strings', 'تغيير الاوتار', 'وتر اتقطع', 'الاوتار'],
        en: `Change strings when they sound dull, feel rough, do not stay in tune, or show visible wear. For regularly played guitars this is usually every few months, depending on how much you play and the climate.

Replace a broken string right away, and ask your teacher to show you how the first time.`,
        ar: `غيّر الأوتار لما صوتها يبقى مطفي، أو ملمسها خشن، أو متثبتش في الضبط، أو يظهر عليها تآكل. للجيتار اللي بيتعزف عليه بانتظام غالباً كل كام شهر، حسب كمية العزف والجو.

استبدل الوتر المقطوع على طول، واطلب من مدرسك يوريك الطريقة أول مرة.`
    },

    /* ======================= LESSONS AT HOME ======================= */

    {
        id: 'why-home', cat: 'home',
        title: { en: 'Why learn music at home?', ar: 'ليه نتعلم الموسيقى في البيت؟' },
        kw: ['why home', 'home lessons', 'at home', 'at my home', 'come to my home', 'teacher come', 'home teaching', 'in my house', 'دروس في البيت', 'في البيت', 'في المنزل', 'المدرس ييجي', 'يجي البيت', 'بيجي البيت'],
        en: `Music World specializes in professional music teaching at your home. The teacher comes to you in Al Ain, Abu Dhabi and Dubai.

- No travelling, which saves time and is especially helpful for young children
- The student learns in a comfortable, familiar place
- Lessons are personalized to the student's level and goals
- Parents can follow the progress closely
- Flexible schedule that fits the family`,
        ar: `Music World متخصصة في تدريس الموسيقى باحترافية في بيتك. المدرس بييجيلك في العين وأبوظبي ودبي.

- مفيش مواصلات، وده بيوفر وقت ومفيد جداً للأطفال الصغيرة
- الطالب بيتعلم في مكان مريح ومألوف
- الدروس متفصّلة على مستوى الطالب وأهدافه
- الأهل يقدروا يتابعوا التقدم عن قرب
- مواعيد مرنة تناسب الأسرة`,
        actions: ['book']
    },
    {
        id: 'home-setup', cat: 'home',
        title: { en: 'How do I prepare for a lesson at home?', ar: 'أجهّز إيه للدرس في البيت؟' },
        kw: ['prepare', 'set up', 'quiet place', 'what do i need', 'requirements', 'preparation', 'تحضير', 'مكان هادي', 'محتاج ايه', 'تجهيز', 'اجهز'],
        en: `You only need:

- A quiet corner with good light
- Your instrument (and a stand or a chair at the right height)
- A music stand if possible
- A notebook for the teacher's notes
- A parent nearby for young children

Keep phones away during the lesson, and make sure the instrument is tuned or charged beforehand.`,
        ar: `كل اللي محتاجه:

- ركن هادي بإضاءة كويسة
- آلتك (وستاند أو كرسي بالارتفاع المناسب)
- ستاند نوتة لو أمكن
- كراسة لملاحظات المدرس
- حد من الأهل قريب للأطفال الصغيرة

وابعد التليفونات أثناء الدرس، وتأكد إن الآلة مضبوطة أو مشحونة قبل الدرس.`
    },
    {
        id: 'schedule', cat: 'home',
        title: { en: 'Can I choose the lesson time?', ar: 'أقدر أختار وقت الدرس؟' },
        kw: ['schedule', 'flexible', 'which days', 'weekend', 'evening', 'choose time', 'preferred time', 'مواعيد', 'موعد', 'مرن', 'اجازة', 'مساء', 'اختار الوقت', 'وقت الدرس'],
        en: `Yes. Music World offers a flexible schedule, so you can choose your preferred days and times.

Share your availability in the registration form or on WhatsApp, and our team will arrange the first lesson with you.`,
        ar: `أيوه. Music World عندها جدول مرن، فتقدر تختار الأيام والأوقات اللي تناسبك.

اكتب أوقاتك المناسبة في فورم التسجيل أو على واتساب، وفريقنا هينظم معاك أول درس.`,
        actions: ['book', 'whatsapp']
    },
    {
        id: 'cities', cat: 'home',
        title: { en: 'Where do you teach?', ar: 'بتدرّسوا فين؟' },
        kw: ['location', 'cities', 'service area', 'areas', 'al ain', 'abu dhabi', 'dubai', 'sharjah', 'مناطق', 'العين', 'ابوظبي', 'دبي', 'الشارقة', 'تغطية', 'وين', 'فين', 'بتدرسوا في', 'تدرسوا في', 'بتدرسو في', 'do you teach in', 'do you come to'],
        en: `We teach at your home in Al Ain, Abu Dhabi and Dubai. For another area, message us on WhatsApp and we will see what we can arrange.`,
        ar: `بندرّس في بيتك في العين وأبوظبي ودبي. لو منطقة تانية، كلمنا على واتساب ونشوف إيه اللي نقدر ننظمه.`,
        actions: ['whatsapp']
    },
    {
        id: 'how-to-book', cat: 'home',
        title: { en: 'How do I book a lesson?', ar: 'أحجز درس إزاي؟' },
        kw: ['book', 'booking', 'register', 'registration', 'sign up', 'enroll', 'start lessons', 'how to start', 'حجز', 'احجز', 'سجل', 'تسجيل', 'اشترك', 'اشتراك', 'ازاي اسجل', 'how to book', 'book a lesson', 'book lesson', 'how do i book', 'ازاي احجز', 'عايز احجز', 'حجز درس'],
        en: `Tap "Book a Lesson" on the site and fill in the short registration form: name, phone, instrument, level, age and city. Our team will then contact you to arrange the first lesson.

You can also message us on WhatsApp: +971 56 220 3929.`,
        ar: `دوس على "Book a Lesson" في الموقع واملا فورم التسجيل القصير: الاسم والتليفون والآلة والمستوى والسن والمدينة. وفريقنا هيتواصل معاك عشان ننظم أول درس.

وتقدر كمان تبعتلنا على واتساب: +971 56 220 3929.`,
        actions: ['book', 'whatsapp']
    },
    {
        id: 'prices', cat: 'home',
        title: { en: 'What are the prices?', ar: 'الأسعار كام؟' },
        kw: ['price', 'prices', 'cost', 'fees', 'how much', 'cheap', 'package', 'packages', 'monthly', 'اسعار', 'سعر', 'تكلفة', 'كام', 'بكام', 'رسوم', 'اجر', 'باقة', 'باقات', 'شهري', 'شهر كامل', '3 شهور', 'ثلاث شهور'],
        en: `Home lesson price: 150 AED per lesson, for any instrument.

Packages, with one lesson per week:
- 1 month (4 lessons): 500 AED instead of 600
- 3 months: 1200 AED instead of 1800, plus one free lesson every month

UAE citizens get a special discount: contact us on WhatsApp to arrange it.

Want a more intensive schedule with more lessons per week? That is available too. For payment details or to book, message us on WhatsApp (+971 56 220 3929).`,
        ar: `سعر الحصة في البيت: 150 درهم لأي آلة.

الباقات، بمعدل حصة كل أسبوع:
- شهر كامل (4 حصص): 500 درهم بدل 600
- 3 شهور: 1200 درهم بدل 1800، وكمان حصة فري كل شهر

وللمواطنين خصم خاص: كلمنا على واتساب ونرتبه معاك.

عايز جدول مكثف بحصص أكتر في الأسبوع؟ ده متاح برضه. لتفاصيل الدفع أو للحجز، كلمنا على واتساب (+971 56 220 3929).`,
        actions: ['book', 'whatsapp']
    },
    {
        id: 'discount', cat: 'home',
        title: { en: 'Is there a discount or an offer?', ar: 'فيه خصم أو عرض؟' },
        kw: ['discount', 'offer', 'offers', 'deal', 'promotion', 'promo', 'free lesson', 'free class', 'cheaper', 'reduction', 'خصم', 'خصومات', 'عرض', 'عروض', 'فري', 'مجانية', 'حصة مجانية', 'تخفيض', 'اوفر', 'ارخص', 'تنزيل', 'فيه خصم', 'في خصم', 'فيه عرض', 'في عرض', 'عندكم عرض', 'عندكم خصم', 'فيه عروض', 'في عروض', 'حصة فري', 'حصه فري', 'حصة مجانيه', 'لو اشتركت', 'اشتراك 3 شهور', 'خصم 3 شهور'],
        en: `Yes, we have offers!

- Subscribe from the start for 3 months, and you get one free lesson every month.
- There is also a special discount for UAE citizens. Contact us on WhatsApp to arrange it.

For reference, the packages with one lesson per week are: 1 month 500 AED instead of 600, and 3 months 1200 AED instead of 1800. If you want an intensive schedule with more lessons per week, that is available too.`,
        ar: `أيوه عندنا عروض!

- لو اشتركت من الأول لمدة 3 شهور، بتاخد حصة فري كل شهر.
- وفيه كمان خصم خاص للمواطنين. كلمنا على واتساب ونرتبه معاك.

وللتذكير، الباقات بمعدل حصة كل أسبوع: شهر كامل 500 درهم بدل 600، و3 شهور 1200 درهم بدل 1800. ولو عايز جدول مكثف بحصص أكتر في الأسبوع، ده متاح برضه.`,
        waText: 'Hello Music World, I would like to ask about your discounts and offers.',
        actions: ['book', 'whatsapp']
    },
    {
        id: 'citizen-discount', cat: 'home',
        title: { en: 'Is there a discount for UAE citizens?', ar: 'فيه خصم للمواطنين؟' },
        kw: ['citizen', 'citizens', 'emirati', 'emiratis', 'uae national', 'uae nationals', 'national discount', 'local discount', 'مواطن', 'مواطنين', 'للمواطنين', 'المواطنين', 'اماراتي', 'اماراتيين', 'اماراتية', 'خصم المواطنين', 'خصم للمواطنين', 'خصم اماراتي'],
        en: `Yes, there is a special discount for UAE citizens.

To get it, contact us on WhatsApp (+971 56 220 3929) and we will arrange it with you.`,
        ar: `أيوه، فيه خصم خاص للمواطنين.

عشان تستفيد منه، كلمنا على واتساب (+971 56 220 3929) ونرتبه معاك.`,
        waText: 'Hello Music World, I am a UAE citizen and I would like to ask about the citizens discount.',
        actions: ['whatsapp']
    },
    {
        id: 'contact', cat: 'home',
        title: { en: 'How can I contact you?', ar: 'أتواصل معاكم إزاي؟' },
        kw: ['contact', 'phone', 'whatsapp', 'number', 'email', 'instagram', 'facebook', 'تواصل', 'رقم', 'واتساب', 'اتصال', 'تليفون', 'انستجرام', 'فيسبوك'],
        en: `WhatsApp or call: +971 56 220 3929.

You can also follow us on Instagram (music.traning) and Facebook. The links are at the bottom of the page.`,
        ar: `واتساب أو اتصال: +971 56 220 3929.

وتقدر تتابعنا على إنستجرام (music.traning) وفيسبوك. اللينكات في آخر الصفحة.`,
        actions: ['whatsapp']
    },

    /* ======================= FOR PARENTS ======================= */

    {
        id: 'parent-role', cat: 'parents',
        title: { en: 'How can parents help?', ar: 'الأهل يساعدوا إزاي؟' },
        kw: ['parent', 'parents', 'help my child', 'support my child', 'kids', 'ولي الامر', 'اساعد ابني', 'اساعد بنتي', 'دور الاهل'],
        en: `Parents make a big difference.

- Set a fixed daily practice time
- Sit with young children during practice
- Praise effort rather than perfection
- Let them play songs they like
- Watch lessons when possible and ask the teacher what to practice
- Keep it positive and fun`,
        ar: `الأهل بيعملوا فرق كبير.

- حددوا وقت تمرين يومي ثابت
- اقعدوا مع الأطفال الصغيرة وقت التمرين
- امدحوا المجهود مش الكمال
- سيبوهم يعزفوا أغاني بيحبوها
- اتفرجوا على الدروس لو أمكن واسألوا المدرس يتمرنوا على إيه
- خلّوها إيجابية وممتعة`
    },
    {
        id: 'child-lost-interest', cat: 'parents',
        title: { en: 'My child does not want to practice', ar: 'ابني مش عايز يتمرن' },
        kw: ['lost interest', 'child bored', 'does not want to practice', 'refuses to practice', 'hates practice', 'مش عايز يتمرن', 'رافض', 'بيزهق', 'مش عايزة تتمرن', 'كره'],
        en: `This is common. Keep practice short and playful, let the child choose some of the songs, set small goals with rewards for effort, and change the routine from time to time.

Talk with the teacher so lessons stay interesting. Avoid forcing long sessions, since that can turn music into a chore.`,
        ar: `ده شيء شائع. خلّي التمرين قصير ومرح، وسيب الطفل يختار بعض الأغاني، وحدد أهداف صغيرة مع مكافأة على المجهود، وغيّر الروتين من وقت للتاني.

اتكلم مع المدرس عشان الدروس تفضل ممتعة. وتجنب الجلسات الطويلة بالإجبار، لأنها ممكن تخلّي الموسيقى واجب تقيل.`
    },
    {
        id: 'young-kids', cat: 'parents',
        title: { en: 'Music for ages 3-5', ar: 'الموسيقى لسن 3 لـ 5 سنين' },
        kw: ['toddler', 'preschool', 'kindergarten', 'young child', 'very young', 'small child', 'روضة', 'طفل صغير', 'حضانة', 'صغير جدا'],
        en: `At this age learning is play: singing, clapping rhythms, moving to music, listening games, and exploring the piano or keyboard in short lessons (around 20-30 minutes).

The teacher keeps it fun and adapts to the child's attention span. Formal reading and technique come step by step.`,
        ar: `في السن ده التعلّم لعب: غنا وتصفيق إيقاعات وحركة على الموسيقى وألعاب سمع واستكشاف للبيانو أو الكيبورد في دروس قصيرة (حوالي 20 لـ 30 دقيقة).

المدرس بيخلّيها ممتعة وبيتكيف مع مدى تركيز الطفل. والقراءة الرسمية والتكنيك بييجوا خطوة خطوة.`,
        actions: ['book']
    },
    {
        id: 'benefits', cat: 'parents',
        title: { en: 'What are the benefits of learning music?', ar: 'إيه فوايد تعلّم الموسيقى؟' },
        kw: ['benefits', 'benefit', 'why learn music', 'brain', 'confidence', 'discipline', 'فوائد', 'فايدة', 'ليه نتعلم', 'مفيد', 'ثقة', 'انضباط', 'ذكاء'],
        en: `Learning music builds discipline, patience, listening skills and confidence, and gives a creative way to express yourself.

Research suggests music training can support attention and memory, though results vary from person to person and music is not a magic cure. Above all, it brings joy and a lifelong skill.`,
        ar: `تعلّم الموسيقى بيبني الانضباط والصبر ومهارات الاستماع والثقة، وبيدّيك طريقة إبداعية تعبّر بيها عن نفسك.

الأبحاث بتشير إن التدريب الموسيقي ممكن يدعم الانتباه والذاكرة، بس النتايج بتختلف من شخص لشخص والموسيقى مش علاج سحري. وفوق كل ده بتدّي متعة ومهارة تفضل طول العمر.`
    },

    /* ======================= ADULT LEARNERS ======================= */

    {
        id: 'adults-late', cat: 'adults',
        title: { en: 'Is it too late to start as an adult?', ar: 'متأخر أبدأ وأنا كبير؟' },
        kw: ['adult', 'adults', 'too late', 'too old', 'old to learn', 'start late', 'كبير', 'كبار', 'متأخر', 'فات الاوان', 'بالغ', 'عمري', 'still learn', 'can i learn', 'can adults', 'can i still'],
        en: `It is never too late. Adults often learn some things faster because they understand concepts and have clear goals, and they can practice with focus.

Children may have more flexibility in some skills, but adults can reach a good level with consistent practice and a teacher who respects their pace.`,
        ar: `عمر الوقت ما فات. الكبار غالباً بيتعلموا حاجات أسرع لأنهم بيفهموا المفاهيم وعندهم أهداف واضحة وبيقدروا يتمرنوا بتركيز.

الأطفال ممكن يكون عندهم مرونة أكتر في بعض المهارات، بس الكبار يقدروا يوصلوا لمستوى كويس بتمرين منتظم ومدرس بيحترم سرعتهم.`,
        actions: ['book']
    },
    {
        id: 'busy-adults', cat: 'adults',
        title: { en: 'I am busy, how can I fit in practice?', ar: 'مشغول، أوفّق التمرين إزاي؟' },
        kw: ['busy', 'no time', 'time to practice', 'work schedule', 'limited time', 'مشغول', 'مفيش وقت', 'وقت قليل', 'مشغولية'],
        en: `Even 10-20 focused minutes a day works. Link practice to a habit (right after coffee, or after work), keep the instrument visible and ready, and use short, targeted goals.

A home lesson helps too, because there is no travel time.`,
        ar: `حتى 10 لـ 20 دقيقة مركزة في اليوم تنفع. اربط التمرين بعادة (بعد القهوة على طول، أو بعد الشغل)، وخلّي الآلة قدامك وجاهزة، واستخدم أهداف قصيرة ومحددة.

والدرس في البيت بيساعد كمان لأنه مفيش وقت مواصلات.`,
        actions: ['book']
    },

    /* ======================= MORE DETAILS (ABOUT US, METHODS, THEORY, BUYING) ======================= */

    {
        id: 'about-us', cat: 'home',
        title: { en: 'What is Music World?', ar: 'إيه هي Music World؟' },
        kw: ['about music world', 'about us', 'who is music world', 'what is music world', 'tell me about you', 'your story', 'our story', 'عن music world', 'عنكم', 'تعريف بيكم', 'مين music world', 'ايه هي music world', 'قصتكم'],
        en: `Music World is a music teaching service that brings professional lessons to your home in Al Ain, Abu Dhabi and Dubai.

We teach electric, classical and bass guitar, violin (kamanja), piano, keyboard, mandolin, accordion, recorder, drums, cajon and vocal training, and music theory is also available. Lessons are personalized to the student's age, level and goals, from beginners to advanced students, with a flexible schedule.

You can see the prices on the Pricing page, learn more on the About page, or book a first lesson in two minutes.`,
        ar: `Music World خدمة لتعليم الموسيقى بتوصّل دروس احترافية لحد بيتك في العين وأبوظبي ودبي.

بندرّس جيتار إلكتريك وكلاسيك وبيز، وكمان (كمانجا)، وبيانو وكيبورد، ومندولين وأكورديون، وريكوردر، ودرامز وكاخون، وتدريب صوت، وفيه كمان نظرية الموسيقى. الدروس متفصّلة على سن الطالب ومستواه وأهدافه، من المبتدئين لحد المتقدمين، بجدول مرن.

تقدر تشوف الأسعار في صفحة Pricing، وتعرف أكتر في صفحة About، أو تحجز أول درس في دقيقتين.`,
        actions: ['book']
    },
    {
        id: 'teachers-info', cat: 'home',
        title: { en: 'Who will teach me?', ar: 'مين هيدرّس لي؟' },
        kw: ['who will teach', 'our teachers', 'your teachers', 'teacher qualifications', 'teachers experience', 'about the teachers', 'المدرسين', 'مين هيدرس', 'خبرة المدرسين', 'مؤهلات المدرسين', 'مين المدرس'],
        en: `Your lessons are taught by a professional music teacher who comes to your home.

After you register, our team contacts you, confirms the instrument, level and schedule, and arranges your first lesson. For details about a specific teacher, message us on WhatsApp.`,
        ar: `الدروس بيدرّسها مدرس موسيقى محترف بييجيلك البيت.

بعد ما تسجل، فريقنا بيتواصل معاك، ويأكد الآلة والمستوى والمواعيد، وينظم أول درس. ولأي تفاصيل عن مدرس معين، كلمنا على واتساب.`,
        actions: ['whatsapp']
    },
    {
        id: 'lesson-structure', cat: 'learn',
        title: { en: 'What does a typical lesson look like?', ar: 'شكل الدرس العادي إيه؟' },
        kw: ['typical lesson', 'lesson structure', 'lesson plan', 'how is a lesson', 'how does a lesson work', 'شكل الدرس', 'الدرس بيمشي ازاي', 'خطة الدرس', 'الدرس فيه ايه'],
        en: `A well-structured lesson usually follows a simple flow:

- Welcome and warm-up (5-10 minutes): posture, easy exercises, scales
- Technique: the skill of the week, played slowly and correctly
- Repertoire: the piece or song, working on the hard parts
- Theory, ear training or rhythm: a small piece of understanding every lesson
- Plan for the week: what to practice, how long, and the goal

For young children the same flow is shorter and more playful, with games between the exercises.`,
        ar: `الدرس المنظّم غالباً بيمشي بتسلسل بسيط:

- ترحيب وتسخين (5 لـ 10 دقايق): الوضعية وتمارين سهلة وسلالم
- التكنيك: مهارة الأسبوع، بتتعزف ببطء وبشكل صح
- المقطوعات: الأغنية أو القطعة، مع شغل على الأجزاء الصعبة
- النظرية أو السمع أو الإيقاع: حتة فهم صغيرة في كل درس
- خطة الأسبوع: إيه اللي يتمرن عليه، وقد إيه، وإيه الهدف

ومع الأطفال الصغيرة نفس التسلسل بيبقى أقصر وأمرح، بألعاب بين التمارين.`
    },
    {
        id: 'teaching-methods', cat: 'learn',
        title: { en: 'Which teaching methods exist (Suzuki, Kodály, Orff)?', ar: 'إيه طرق التدريس المعروفة (سوزوكي وكوداي وأورف)؟' },
        kw: ['suzuki', 'kodaly', 'orff', 'teaching method', 'teaching methods', 'learning method', 'سوزوكي', 'كوداي', 'اورف', 'طرق التدريس', 'طريقة التدريس'],
        en: `There are several well-known approaches to music education:

- Suzuki: learning by ear and imitation first, like learning a mother tongue, with parents closely involved; music reading comes later. Often used for early starters on violin and piano.
- Kodály: based on singing, solfege (do re mi) and folk songs, building a strong inner ear before the instrument.
- Orff: learning through movement, rhythm, speech and simple percussion instruments, with plenty of improvisation.
- Traditional: notation-based, with technique, scales, etudes and repertoire, and sometimes graded exams.

Good teachers usually blend ideas from several of them, and choose what fits each student's age and personality.`,
        ar: `فيه كذا طريقة معروفة في تعليم الموسيقى:

- سوزوكي: التعلّم بالسمع والتقليد الأول، زي تعلّم اللغة الأم، مع مشاركة قريبة من الأهل، وقراءة النوتة بتيجي بعدين. بتتستخدم كتير مع اللي بيبدأ بدري على الكمان والبيانو.
- كوداي: مبنية على الغنا والسولفيج (دو ري مي) والأغاني الشعبية، وبتبني أذن داخلية قوية قبل الآلة.
- أورف: التعلّم بالحركة والإيقاع والكلام وآلات إيقاع بسيطة، مع ارتجال كتير.
- التقليدية: مبنية على النوتة، مع التكنيك والسلالم والتمارين والمقطوعات، وأحياناً امتحانات بالدرجات.

والمدرس الكويس غالباً بيمزج أفكار من أكتر من طريقة، ويختار اللي يناسب سن الطالب وشخصيته.`
    },
    {
        id: 'exams-grades', cat: 'learn',
        title: { en: 'Are there music exams and grades?', ar: 'فيه امتحانات ودرجات للموسيقى؟' },
        kw: ['exam', 'exams', 'grades', 'abrsm', 'trinity', 'certificate', 'graded exam', 'امتحان', 'امتحانات', 'شهادة موسيقى', 'درجات'],
        en: `Graded music exams are offered by international boards such as ABRSM and Trinity College London. They are optional: many students learn only for enjoyment, and others like exams because they give clear goals and a certificate.

If you are interested in exam preparation, message us on WhatsApp so we can talk about your goals.`,
        ar: `الامتحانات المتدرجة بتقدمها هيئات دولية زي ABRSM و Trinity College London. وهي اختيارية: ناس كتير بتتعلم للمتعة بس، وناس تانية بتحب الامتحانات لأنها بتدّي أهداف واضحة وشهادة.

لو مهتم بالتحضير لامتحان، كلمنا على واتساب ونتكلم في أهدافك.`,
        actions: ['whatsapp']
    },
    {
        id: 'left-handed', cat: 'learn',
        title: { en: 'Can left-handed people learn too?', ar: 'اللي بيستخدم إيده الشمال ينفع يتعلم؟' },
        kw: ['left handed', 'left-handed', 'lefty', 'left hand', 'اعسر', 'شمال', 'بيستخدم ايده الشمال', 'ايد شمال'],
        en: `Absolutely.

- Guitar: left-handed players can use a left-handed guitar (with the strings reversed) or learn right-handed. Many players do both well, and the teacher will advise you.
- Piano, keyboard, drums and cajon: no special instrument is needed.
- Violin: it is normally played the same way by everyone, with the bow in the right hand, and the left hand is very active anyway.`,
        ar: `طبعاً.

- الجيتار: اللي بيستخدم إيده الشمال ممكن يستخدم جيتار شمال (الأوتار معكوسة) أو يتعلم بالطريقة العادية. ناس كتير بتتقن الاتنين، والمدرس هينصحك.
- البيانو والكيبورد والدرامز والكاخون: مفيش آلة خاصة مطلوبة.
- الكمان: بيتعزف غالباً بنفس الطريقة لكل الناس، والقوس في اليد اليمين، وإيد الشمال نشيطة جداً أصلاً.`
    },
    {
        id: 'performance-chances', cat: 'learn',
        title: { en: 'How can students perform and share their music?', ar: 'الطالب يعزف قدام الناس ويشارك موسيقاه إزاي؟' },
        kw: ['mini concert', 'home recital', 'perform for family', 'share my music', 'record a video', 'حفلة صغيرة', 'اعزف للاهل', 'تسجيل فيديو', 'اشارك موسيقتي'],
        en: `Small steps build confidence. Students can play for family and friends at home, record a short video of a finished piece, or hold a mini home recital after a few months.

Every performance, even for one person, trains the habits of playing from start to finish and staying calm.`,
        ar: `الخطوات الصغيرة بتبني الثقة. الطالب يقدر يعزف لأهله وأصحابه في البيت، أو يسجل فيديو قصير لمقطوعة خلّصها، أو يعمل حفلة صغيرة في البيت بعد كام شهر.

وكل عزف، حتى لشخص واحد، بيدرّب عادة إنك تعزف من الأول للآخر وتفضل هادي.`
    },
    {
        id: 'practice-goals', cat: 'practice',
        title: { en: 'How do I set practice goals and track progress?', ar: 'أحدد أهداف التمرين وأتابع تقدمي إزاي؟' },
        kw: ['practice goals', 'set goals', 'goal setting', 'track progress', 'practice journal', 'practice log', 'اهداف التمرين', 'سجل التمرين', 'متابعة التقدم', 'اهداف صغيرة'],
        en: `Use small, clear goals for each week, for example: "play bars 1-8 at 60 BPM cleanly three times in a row".

- Write the goal in a notebook at the start of the week
- Tick it off when it is done and set the next one
- Record a short video once a month and compare it with the previous one

Seeing progress is one of the best motivators.`,
        ar: `استخدم أهداف صغيرة وواضحة لكل أسبوع، مثلاً: "أعزف الميزان 1 لـ 8 على 60 BPM من غير غلطة 3 مرات ورا بعض".

- اكتب الهدف في كراسة أول الأسبوع
- علّم عليه لما يخلص وحدد الهدف اللي بعده
- سجّل فيديو قصير مرة في الشهر وقارنه بالفيديو اللي قبله

إنك تشوف تقدمك من أحسن المحفزات.`
    },
    {
        id: 'sight-reading', cat: 'practice',
        title: { en: 'How can I improve sight-reading?', ar: 'أحسّن القراءة من النوتة على طول إزاي؟' },
        kw: ['sight reading', 'sight-reading', 'read faster', 'read notes faster', 'قراءة نظر', 'قراءة سريعة', 'اقرا النوتة بسرعة'],
        en: `Sight-reading is a skill that grows with daily habit:

- Read something new and easy every day, even for 5 minutes
- Check the key signature and time signature before you start
- Keep a steady beat and keep going even if you make a mistake
- Look ahead of the note you are playing
- Learn to see patterns (steps, skips, chords) instead of reading every note name

Choose music that is easier than your current pieces.`,
        ar: `القراءة من النوتة مهارة بتكبر بالعادة اليومية:

- اقرا حاجة جديدة وسهلة كل يوم، ولو 5 دقايق
- بص على علامات التحويل والميزان قبل ما تبدأ
- حافظ على إيقاع ثابت وكمّل حتى لو غلطت
- بص قدام النوتة اللي بتعزفها
- اتعلم تشوف الأنماط (خطوات وقفزات وأكوردات) بدل ما تقرا كل اسم نوتة

واختار موسيقى أسهل من مقطوعاتك الحالية.`
    },
    {
        id: 'warm-up-posture', cat: 'practice',
        title: { en: 'Warm-up, posture and avoiding pain', ar: 'التسخين والوضعية وتجنب الألم' },
        kw: ['warm up', 'warm-up', 'posture', 'pain', 'hurts', 'sore', 'tension', 'تسخين', 'وضعية', 'ألم', 'وجع', 'بتوجعني', 'شد'],
        en: `A good routine protects your body and improves sound.

- Sit or stand tall with relaxed shoulders, neck and arms
- Start with gentle stretches and a few slow, easy exercises
- Take a short break every 15-20 minutes
- Mild fingertip soreness in the first weeks of a string instrument is normal, but sharp or lasting pain is a signal to stop and tell your teacher

Relaxed playing is almost always better playing.`,
        ar: `الروتين الصح بيحمي جسمك وبيحسّن الصوت.

- اقعد أو قف معتدل وكتافك وركبتك ودراعك مرتاحين
- ابدأ بتمدد خفيف وكام تمرين بطيء وسهل
- خد استراحة قصيرة كل 15 لـ 20 دقيقة
- وجع خفيف في أطراف الصوابع في أول أسابيع الآلات الوترية طبيعي، لكن الألم الحاد أو المستمر معناه توقف وقول لمدرسك

والعزف المرتاح غالباً أحسن عزف.`
    },
    {
        id: 'intervals', cat: 'theory',
        title: { en: 'What are intervals?', ar: 'إيه هي المسافات (الإنترفال)؟' },
        kw: ['interval', 'intervals', 'major third', 'perfect fifth', 'octave', 'semitone count', 'مسافات موسيقية', 'انترفال', 'مسافة موسيقية', 'ثالثة', 'خامسة'],
        en: `An interval is the distance between two notes, counted in letter names and measured in semitones (half steps):

- Minor 2nd: 1 semitone
- Major 2nd: 2
- Minor 3rd: 3
- Major 3rd: 4
- Perfect 4th: 5
- Perfect 5th: 7
- Octave: 12

Intervals are the building blocks of scales, chords and melodies, and recognizing them by ear is a core skill.`,
        ar: `المسافة (إنترفال) هي البعد بين نغمتين، بتتعد بأسماء النغمات وبتتقاس بأنصاف التون (سيمي تون):

- ثانية صغيرة: 1 نصف تون
- ثانية كبيرة: 2
- ثالثة صغيرة: 3
- ثالثة كبيرة: 4
- رابعة تامة: 5
- خامسة تامة: 7
- أوكتاف: 12

والمسافات هي اللبنات الأساسية للسلالم والأكوردات والألحان، والتعرف عليها بالسمع مهارة أساسية.`
    },
    {
        id: 'minor-scale', cat: 'theory',
        title: { en: 'What is the minor scale?', ar: 'إيه هو السلم المينور؟' },
        kw: ['natural minor', 'harmonic minor', 'melodic minor', 'relative minor', 'minor key', 'سلم مينور طبيعي', 'مينور هارموني', 'مينور ميلودي', 'سلم صغير', 'minor scale', 'minor scales', 'what is minor', 'سلم مينور', 'المينور'],
        en: `The natural minor scale follows the step pattern: whole, half, whole, whole, half, whole, whole. A natural minor scale sounds darker or more emotional than major.

Every major key has a relative minor that uses the same notes: C major and A minor share the white keys. Harmonic and melodic minor are variations that raise one or two notes to make melodies and chords flow better.`,
        ar: `السلم المينور الطبيعي بيمشي بالنمط ده: تون، نص تون، تون، تون، نص تون، تون، تون. وصوته أغمق أو أكتر إحساس من الماجور.

كل سلم ماجور ليه مينور نسيب بيستخدم نفس النغمات: دو ماجور و لا مينور بيشتركوا في المفاتيح البيضا. والمينور الهارموني والميلودي تنويعات بترفع نغمة أو اتنين عشان الألحان والأكوردات تنساب أحسن.`
    },
    {
        id: 'chord-progressions', cat: 'theory',
        title: { en: 'What are chord progressions?', ar: 'إيه هي تتابعات الأكوردات؟' },
        kw: ['chord progression', 'chord progressions', 'one four five', 'i iv v', '1 4 5', 'pop progression', 'تتابع الاكوردات', 'تتابعات اكوردات', 'تسلسل الاكوردات'],
        en: `A chord progression is a sequence of chords that supports a melody. Chords are numbered by their position in the key (I, ii, iii, IV, V, vi...).

- I - IV - V - I: very common (in C major: C, F, G, C)
- I - V - vi - IV: the popular pop progression (in C major: C, G, Am, F)

Learning a few progressions lets you accompany hundreds of songs.`,
        ar: `تتابع الأكوردات هو تسلسل أكوردات بيدعم اللحن. والأكوردات بتتنمّر حسب مكانها في السلم (I و ii و iii و IV و V و vi...).

- I - IV - V - I: شائع جداً (في دو ماجور: C و F و G و C)
- I - V - vi - IV: التتابع المشهور في البوب (في دو ماجور: C و G و Am و F)

وإنك تتعلم كام تتابع بيخليك تصاحب مئات الأغاني.`
    },
    {
        id: 'circle-fifths', cat: 'theory',
        title: { en: 'What is the circle of fifths?', ar: 'إيه هي دائرة الخامسات؟' },
        kw: ['circle of fifths', 'circle of 5ths', 'fifths circle', 'دائرة الخامسات', 'دايرة الخامسات'],
        en: `The circle of fifths is a diagram that shows how the 12 keys are related.

Moving clockwise by a fifth adds one sharp each time: C (none), G (1 sharp), D (2), A (3), E (4), B (5). Moving counter-clockwise adds one flat each time: F (1 flat), Bb (2), Eb (3), Ab (4).

It helps you find key signatures, related keys and chord relationships quickly.`,
        ar: `دائرة الخامسات رسم بيوضح العلاقة بين الـ 12 سلم.

الحركة مع عقارب الساعة بخامسة بتضيف دييز واحد كل مرة: C (من غير)، G (دييز واحد)، D (2)، A (3)، E (4)، B (5). والحركة عكس عقارب الساعة بتضيف بيمول واحد كل مرة: F (بيمول واحد)، Bb (2)، Eb (3)، Ab (4).

وبتساعدك تعرف علامات التحويل والسلالم القريبة وعلاقات الأكوردات بسرعة.`
    },
    {
        id: 'rhythm-counting', cat: 'theory',
        title: { en: 'How do I count rhythm? What is syncopation?', ar: 'أعدّ الإيقاع إزاي؟ وإيه هو السينكوب؟' },
        kw: ['syncopation', 'triplet', 'triplets', 'counting rhythm', 'count rhythm', 'subdivision', 'sixteenth', 'سينكوب', 'تريبلت', 'عد الايقاع', 'عد الإيقاع', 'تقسيم الايقاع'],
        en: `Counting out loud makes rhythm clear:

- Quarter notes: 1  2  3  4
- Eighth notes: 1 & 2 & 3 & 4 &
- Sixteenth notes: 1 e & a  2 e & a
- Triplets: 1 trip-let  2 trip-let

Syncopation means placing accents on weak beats or between beats, which gives music its groove and surprise. Tap it, count it, then play it.`,
        ar: `العد بصوت عالي بيوضح الإيقاع:

- السوداء: 1  2  3  4
- المفردة (الثُمن): 1 و 2 و 3 و 4 و
- المزدوجة (السادس عشر): 1 e & a  2 e & a
- التريبلت: 1 trip-let  2 trip-let

السينكوب معناه إنك تحط التشديد على الأزمنة الضعيفة أو بين الأزمنة، وده اللي بيدّي الموسيقى روح الجروف والمفاجأة. اضرب الإيقاع، وعدّه، وبعدين اعزفه.`
    },
    {
        id: 'articulation', cat: 'theory',
        title: { en: 'What do staccato, legato, slur and tie mean?', ar: 'يعني إيه ستاكاتو وليجاتو وسلور وتاي؟' },
        kw: ['staccato', 'legato', 'slur', 'tie', 'articulation', 'accent', 'ستاكاتو', 'ليجاتو', 'سلور', 'تاي', 'اركيوليشن'],
        en: `Articulation tells you how to play each note:

- Staccato (a dot above or below): short and detached
- Legato: smooth and connected
- Accent (>): play the note with extra emphasis
- Slur: a curved line over different notes, played smoothly as one phrase
- Tie: a curved line joining two notes of the same pitch, played as one longer note`,
        ar: `الأركيوليشن بيقولك تعزف كل نغمة إزاي:

- ستاكاتو (نقطة فوق النوتة أو تحتها): قصير ومنفصل
- ليجاتو: ناعم ومتصل
- أكسنت (>): تعزف النغمة بتشديد زيادة
- سلور: خط منحني فوق نغمات مختلفة، بتتعزف بنعومة كجملة واحدة
- تاي: خط منحني بيربط نغمتين بنفس الدرجة، وبيتعزفوا كنغمة واحدة أطول`
    },
    {
        id: 'improvisation', cat: 'theory',
        title: { en: 'How do I start improvising?', ar: 'أبدأ الارتجال إزاي؟' },
        kw: ['improvise', 'improvisation', 'improv', 'pentatonic', 'jam', 'ارتجال', 'ارتجل', 'بنتاتونيك', 'تأدلب', 'تادلب'],
        en: `Start simple:

- Learn the minor pentatonic scale (A minor pentatonic: A C D E G)
- Play over a simple backing track or a looping chord progression
- Use only a few notes and repeat short ideas (motifs), changing the rhythm
- Leave space: silence is part of a good solo
- Listen to your favorite players and copy short phrases by ear

Improvisation grows with listening and playing, not with theory alone.`,
        ar: `ابدأ ببساطة:

- اتعلم السلم البنتاتونيك المينور (A مينور بنتاتونيك: A C D E G)
- اعزف على باكينج تراك بسيط أو تتابع أكوردات متكرر
- استخدم كام نغمة بس وكرر أفكار قصيرة (موتيف) مع تغيير الإيقاع
- سيب مساحات: الصمت جزء من السولو الحلو
- اسمع عازفينك المفضلين وقلّد جمل قصيرة بالسمع

والارتجال بيكبر بالسمع والعزف، مش بالنظرية لوحدها.`
    },
    {
        id: 'concert-pitch', cat: 'theory',
        title: { en: 'What is concert pitch (A = 440)?', ar: 'إيه هو الدوزان القياسي (A = 440)؟' },
        kw: ['concert pitch', '440', 'a440', 'standard pitch', 'tuning pitch', 'hertz', 'الدوزان القياسي', 'هيرتز', 'نغمة لا 440'],
        en: `Concert pitch is the agreed reference for tuning. The note A above middle C is tuned to 440 Hz (cycles per second), and all other notes are tuned relative to it.

Most tuners and tuner apps use A = 440 by default. Some orchestras tune slightly higher, around 442.`,
        ar: `الدوزان القياسي هو المرجع المتفق عليه للضبط. نغمة لا (A) اللي فوق الدو الوسط بتتضبط على 440 هرتز (ذبذبة في الثانية)، وكل النغمات التانية بتتضبط بالنسبة لها.

أغلب التيونرات وتطبيقات الضبط بتستخدم A = 440 افتراضياً. وبعض الأوركسترات بتضبط أعلى شوية، حوالي 442.`
    },
    {
        id: 'arabic-rhythms', cat: 'theory',
        title: { en: 'What are the main Arabic rhythms (iqa\u2019at)?', ar: 'إيه أشهر الإيقاعات العربية؟' },
        kw: ['maqsum', 'baladi', 'saidi', 'iqaat', 'arabic rhythm', 'arabic rhythms', 'darbuka', 'tabla', 'riq', 'مقسوم', 'بلدي', 'صعيدي', 'ايقاع عربي', 'ايقاعات عربية', 'دربكة', 'رق', 'طبلة', 'ايقاع مقسوم', 'ايقاع بلدي', 'ايقاع صعيدي', 'الايقاعات العربية', 'ايقاعات شرقية', 'maqsum rhythm', 'saidi rhythm', 'baladi rhythm', 'the maqsum'],
        en: `Arabic rhythms are built from "dum" (deep sound, D) and "tek" (high sound, T). Three popular ones in 4/4:

- Maqsum: D T - T D - T -
- Baladi: D D - T D - T -
- Saidi: D T - D D T - -

They are played on the darbuka, riq, cajon and other percussion, and they underlie a huge amount of Arabic music. Learning them on the cajon is a fun and practical start.`,
        ar: `الإيقاعات العربية مبنية على "دُم" (صوت غليظ، D) و"تَك" (صوت حاد، T). تلات إيقاعات مشهورة في 4/4:

- المقسوم: D T - T D - T -
- البلدي: D D - T D - T -
- الصعيدي: D T - D D T - -

بتتعزف على الدربكة والرق والكاخون وآلات الإيقاع التانية، وبتدخل في كمية كبيرة من الموسيقى العربية. وإنك تتعلمها على الكاخون بداية ممتعة وعملية.`
    },
    {
        id: 'instrument-families', cat: 'theory',
        title: { en: 'What are the instrument families?', ar: 'إيه هي عائلات الآلات الموسيقية؟' },
        kw: ['instrument families', 'families of instruments', 'strings woodwind', 'woodwind', 'brass', 'percussion family', 'عائلات الالات', 'عائلة الالات', 'الات وترية', 'الات نفخ', 'الات ايقاع'],
        en: `Instruments are usually grouped into families:

- Strings: violin, guitar, bass guitar, mandolin (plucked or bowed strings)
- Keyboards: piano and keyboard
- Free-reed: accordion
- Woodwind: recorder (a wind instrument you blow into)
- Percussion: drums and cajon
- Voice: the original instrument, trained with breathing and posture

Learning one family often makes it easier to understand others.`,
        ar: `الآلات بتتقسم عادة لعائلات:

- الوترية: الكمان والجيتار وجيتار البيز والمندولين (أوتار بتتعزف بالنقر أو بالقوس)
- المفاتيح: البيانو والكيبورد
- القصب الحر: الأكورديون
- النفخ الخشبي: الريكوردر (آلة نفخ بتنفخ فيها)
- الإيقاع: الدرامز والكاخون
- الصوت: الآلة الأصلية، بتتدرب بالتنفس والوضعية

وتعلّم عائلة واحدة غالباً بيسهّل فهم العائلات التانية.`
    },
    {
        id: 'music-eras', cat: 'theory',
        title: { en: 'What are the main eras of Western classical music?', ar: 'إيه أهم عصور الموسيقى الكلاسيكية الغربية؟' },
        kw: ['baroque', 'romantic era', 'classical era', 'music history', 'bach', 'mozart', 'beethoven', 'chopin', 'عصور الموسيقى', 'تاريخ الموسيقى', 'باروك', 'باخ', 'موزارت', 'بيتهوفن', 'شوبان'],
        en: `Roughly, the main eras are:

- Baroque (about 1600-1750): Bach, Vivaldi, Handel
- Classical (about 1750-1820): Haydn, Mozart, early Beethoven
- Romantic (about 1820-1900): Chopin, Schubert, Brahms, Liszt
- 20th century and modern: many styles, from Debussy to jazz and film music

Playing pieces from different eras develops technique, taste and understanding of style.`,
        ar: `تقريباً أهم العصور:

- الباروك (حوالي 1600 لـ 1750): باخ وفيفالدي وهاندل
- الكلاسيكي (حوالي 1750 لـ 1820): هايدن وموزارت وبيتهوفن في بدايته
- الرومانسي (حوالي 1820 لـ 1900): شوبان وشوبرت وبرامز وليست
- القرن العشرين والحديث: أساليب كتير، من ديبوسي لحد الجاز وموسيقى الأفلام

وعزف مقطوعات من عصور مختلفة بينمّي التكنيك والذوق وفهم الأسلوب.`
    },
    {
        id: 'buy-accessories', cat: 'buying',
        title: { en: 'Which accessories do I need?', ar: 'محتاج إكسسوارات إيه؟' },
        kw: ['accessories', 'tuner', 'picks', 'strap', 'footstool', 'metronome app', 'cleaning', 'اكسسوارات', 'ريشة', 'ستراند', 'ستاند', 'مسند'],
        en: `Basic accessories by instrument:

- Guitar and bass: clip-on tuner, picks, spare strings, strap (and a footstool for classical guitar)
- Violin and mandolin: tuner, rosin (violin), shoulder rest (violin), a good case
- Piano and keyboard: stable stand or table, adjustable bench, sustain pedal, headphones
- Drums and cajon: sticks, practice pad, ear protection or headphones, a comfortable seat
- Recorder: a cleaning rod
- Everyone: a metronome (app or device) and a music stand

Ask the teacher before buying, so you get the right items.`,
        ar: `الإكسسوارات الأساسية حسب الآلة:

- الجيتار والبيز: تيونر كليب، ريش، أوتار احتياطي، ستراب (ومسند للرجل مع الجيتار الكلاسيك)
- الكمان والمندولين: تيونر، روزن (للكمان)، شولدر ريست (للكمان)، وشنطة كويسة
- البيانو والكيبورد: ستاند أو ترابيزة ثابتة، كرسي أو بنش قابل للتعديل، دواسة سستين، وسماعات
- الدرامز والكاخون: عصيان، practice pad، حماية للودن أو سماعات، وكرسي مريح
- الريكوردر: عصا تنظيف
- للكل: ميترونوم (تطبيق أو جهاز) وستاند نوتة

اسأل المدرس قبل الشراء، عشان تجيب الحاجات الصح.`
    },
    {
        id: 'second-hand', cat: 'buying',
        title: { en: 'Buying a second-hand instrument: what to check?', ar: 'شراء آلة مستعملة: أتأكد من إيه؟' },
        kw: ['second hand', 'second-hand', 'used instrument', 'used guitar', 'used piano', 'مستعمل', 'مستعملة', 'الة مستعملة', 'جيتار مستعمل', 'بيانو مستعمل'],
        en: `A second-hand instrument can be a great value if you check a few things:

- Look for cracks, loose parts, bent necks or damaged frets
- String height (action) should be comfortable, not very high
- It should hold its tuning
- On keyboards and pianos, every key and the pedals should work
- Avoid very cheap toy-like instruments: they are hard to play and can discourage a beginner

If you can, ask the teacher to check it with you before you pay.`,
        ar: `الآلة المستعملة ممكن تبقى صفقة كويسة لو اتأكدت من كام حاجة:

- دوّر على شروخ أو أجزاء سايبة أو رقبة متقوسة أو فريتات تالفة
- ارتفاع الأوتار لازم يبقى مريح، مش عالي جداً
- لازم تثبت على الضبط
- في الكيبورد والبيانو، كل المفاتيح والدواسات لازم تشتغل
- ابعد عن الآلات الرخيصة جداً اللي زي اللعب: صعبة العزف وممكن تحبط المبتدئ

ولو تقدر، خلّي المدرس يفحصها معاك قبل ما تدفع.`
    },
    {
        id: 'rent-or-buy', cat: 'buying',
        title: { en: 'Should I rent or buy?', ar: 'أأجّر ولا أشتري؟' },
        kw: ['rent or buy', 'buy or rent', 'renting', 'rental', 'ايجار ولا شراء', 'ايجار الالة', 'اجر ولا اشتري'],
        en: `Renting is smart when the student is still growing out of sizes (especially violin) or when you are not sure the student will continue. Buying makes sense once the student is committed and the size is right.

Either way, ask the teacher for advice, because a well-set-up instrument makes learning much easier.`,
        ar: `الإيجار ذكي لما الطالب لسه بيكبّر المقاس (خصوصاً الكمان) أو لما مش متأكد إنه هيكمل. والشراء منطقي لما الطالب يبقى جاد والمقاس مضبوط.

وفي الحالتين، اسأل المدرس، لأن الآلة المجهزة صح بتسهّل التعلّم جداً.`
    },
    {
        id: 'homework-balance', cat: 'parents',
        title: { en: 'How do we balance music with school homework?', ar: 'أوازن بين الموسيقى وواجبات المدرسة إزاي؟' },
        kw: ['homework', 'school balance', 'busy at school', 'exams at school', 'واجب', 'واجبات', 'المدرسة', 'امتحانات المدرسة', 'مذاكرة'],
        en: `Short and regular works best:

- Choose a fixed slot, for example right after school or after homework
- Keep practice to 10-20 minutes on busy days
- Let the student rest properly before and after
- During school exam weeks, shorten the sessions instead of stopping completely

Music often becomes a calming break from study, as long as it stays enjoyable.`,
        ar: `القصير المنتظم هو الأنسب:

- حددوا وقت ثابت، مثلاً بعد المدرسة على طول أو بعد الواجب
- خلّوا التمرين 10 لـ 20 دقيقة في الأيام المشغولة
- سيبوا الطالب يرتاح كويس قبل وبعد
- في أسابيع امتحانات المدرسة، قصّروا الجلسات بدل ما توقفوا خالص

والموسيقى كتير بتبقى استراحة هادية من المذاكرة، طالما فضلت ممتعة.`
    }
];
