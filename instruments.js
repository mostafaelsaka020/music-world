/* =========================================================
   MUSIC WORLD - INSTRUMENTS (بيانات الآلات)
   ---------------------------------------------------------
   كل آلة بتظهر كارت في الموقع، ولها نافذة معلومات، وبتدخل في ترشيح المساعد.
   عشان تضيف آلة جديدة: انسخ أي عنصر وغيّر:
     emoji / img -> الصورة: لو حطيت img (رابط صورة) بتظهر الصورة، لو لأ بيظهر الإيموجي
     title / ar  -> الاسم (إنجليزي / عربي)
     select      -> الاسم اللي بيظهر في فورم التسجيل (لازم يكون نفس الاختيار في index.html)
     short       -> سطر قصير على الكارت
     keywords    -> كلمات البحث
     desc / learn / tip -> نص نافذة المعلومات
   بعد كده ضيف لها بيانات في script.js (درجات الأعمار في AGE_SCORES و REASONS)
   وفي knowledge.js (عنصر about-...).
========================================================= */

const instrumentInfo = {

    electric: {
        emoji: '🎸',
        img: 'https://images.unsplash.com/photo-1629221598041-8b4308c65f0e?w=800&q=80&auto=format&fit=crop',
        title: 'Electric Guitar',
        ar: 'جيتار إلكتريك',
        select: 'Electric Guitar',
        short: 'Rock, pop and blues: learn chords, riffs and solos.',
        keywords: 'electric guitar rock pop blues riffs solos amp جيتار الكتريك اليكتريك كهربائي روك',
        desc: 'Electric guitar is the sound of rock, pop and blues. Its thin strings are easier on the fingers, and lessons take you from your first chords to riffs and solos, at your own pace at home.',
        learn: [
            'Posture, holding the guitar and using the pick',
            'Open chords and power chords',
            'Riffs, rhythm playing and playing along with songs',
            'Scales and the first solos',
            'Basic amplifier and sound settings'
        ],
        tip: 'You will need an amplifier and a cable. Ask the teacher before buying, so you get the right setup for your level.'
    },

    classical: {
        emoji: '🎸',
        img: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=700',
        title: 'Classical Guitar',
        ar: 'جيتار كلاسيك',
        select: 'Classical Guitar',
        short: 'Nylon strings, gentle on the fingers: chords, songs and classical pieces.',
        keywords: 'classical guitar nylon acoustic fingerpicking جيتار كلاسيك كلاسيكي نايلون',
        desc: 'Classical guitar uses soft nylon strings, so it is a gentle and warm way to start. It is a wonderful choice for children and beginners, and for anyone who loves songs, chords and classical pieces.',
        learn: [
            'Posture and how to hold the guitar',
            'Chords and strumming patterns',
            'Fingerpicking technique',
            'Reading notes and basic tabs',
            'Playing songs and classical pieces'
        ],
        tip: 'A smaller guitar size is available for younger students. The teacher will advise you on the right size.'
    },

    bass: {
        emoji: '🎸',
        img: 'https://images.unsplash.com/photo-1576269077999-a6f479ba34ca?w=800&q=80&auto=format&fit=crop',
        title: 'Bass Guitar',
        ar: 'جيتار بيز',
        select: 'Bass Guitar',
        short: 'The backbone of every band: rhythm, groove and bass lines.',
        keywords: 'bass guitar bass groove band low strings جيتار بيز باس',
        desc: 'Bass guitar is the backbone of a band: it connects the rhythm of the drums with the harmony of the other instruments. Simple bass lines are quick to learn, so you can start playing along with songs early.',
        learn: [
            'Holding the bass and plucking with the fingers',
            'Notes on the fretboard (4 strings: E A D G)',
            'Rhythm, timing and groove',
            'Playing along with songs and with a drummer',
            'Reading bass tabs and basic notation'
        ],
        tip: 'Like the electric guitar, it needs an amplifier. Short-scale basses are easier for smaller hands.'
    },

    violin: {
        emoji: '🎻',
        img: 'https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?w=700',
        title: 'Violin (Kamanja)',
        ar: 'كمان (كمانجا)',
        select: 'Violin / Kamanja',
        short: 'Discover classical and oriental music and violin techniques.',
        keywords: 'violin kamanja kaman classical strings oriental كمان كمنجة كمنجه كمانجا فيولين',
        desc: 'The violin is the heart of classical music, and the kamanja is loved in oriental music too. Our teachers help you build a clean sound and good technique from the very beginning.',
        learn: [
            'Holding the violin and bow correctly',
            'Producing a clear, clean sound',
            'Intonation and ear training',
            'Reading music and playing melodies',
            'Classical pieces and essential techniques'
        ],
        tip: 'Violins come in sizes by arm length, so children move up in size as they grow. Renting can be a smart option.'
    },

    piano: {
        emoji: '🎹',
        img: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=700',
        title: 'Piano',
        ar: 'بيانو',
        select: 'Piano',
        short: 'Learn piano, music reading and performance skills.',
        keywords: 'piano keys classical modern بيانو',
        desc: 'Piano builds a strong foundation for all of music, and every note is laid out in front of you. Your teacher comes to your home and guides you step by step, from your first notes to confident performance.',
        learn: [
            'Hand position and finding your way around the keyboard',
            'Reading music notes and rhythm',
            'Scales, chords and finger technique',
            'Classical and modern pieces and songs',
            'Performance skills and confidence'
        ],
        tip: 'Learning at home means you practice on the piano or keyboard you will actually use every day.'
    },

    keyboard: {
        emoji: '🎹',
        img: 'https://images.unsplash.com/photo-1525362081669-2b476bb628c3?w=800&q=80&auto=format&fit=crop',
        title: 'Keyboard',
        ar: 'كيبورد',
        select: 'Keyboard',
        short: 'Melodies, chords, sounds and rhythms on an electronic keyboard.',
        keywords: 'keyboard electronic organ synth كيبورد اورج اورغ اورجن',
        desc: 'The keyboard is a flexible and fun way into music: it has many sounds and rhythms, you can control the volume and use headphones, and the skills you learn transfer to piano.',
        learn: [
            'Finding the notes and hand position',
            'Playing melodies and chords',
            'Using sounds, rhythms and accompaniment',
            'Reading notes and simple lead sheets',
            'Playing the songs you love'
        ],
        tip: 'Look for full-size keys and touch response. Ask the teacher before buying a keyboard.'
    },

    mandolin: {
        emoji: '🎸',
        title: 'Mandolin',
        ar: 'مندولين',
        select: 'Mandolin',
        short: 'A small, bright-sounding string instrument for melodies.',
        keywords: 'mandolin plucked strings folk مندولين مندلين',
        desc: 'The mandolin is a small plucked string instrument with a bright, lively sound. It is tuned like the violin (G D A E), which makes it great for playing melodies, and it suits folk, classical and many world styles.',
        learn: [
            'Holding the mandolin and using the pick',
            'Notes on the fretboard',
            'Tremolo, the signature mandolin sound',
            'Scales and melodies',
            'Simple chords and songs'
        ],
        tip: 'Fretting needs finger precision, so patience pays off in the first weeks.'
    },

    accordion: {
        emoji: '🪗',
        img: 'https://images.unsplash.com/photo-1543251537-f34961245d3f?w=800&q=80&auto=format&fit=crop',
        title: 'Accordion',
        ar: 'أكورديون',
        select: 'Accordion',
        short: 'A rich, expressive sound: melody and accompaniment together.',
        keywords: 'accordion bellows folk oriental اكورديون اوكورديون اوكرديون اكرديون',
        desc: 'The accordion has a rich and expressive sound, and it lets you play melody and accompaniment together. It is loved in many folk and oriental styles.',
        learn: [
            'Posture and bellows control',
            'Right-hand melodies',
            'Left-hand basses and chords',
            'Simple songs and rhythm styles',
            'Reading notes and playing by ear'
        ],
        tip: 'Full-size accordions are heavy. Smaller sizes exist for young students, so ask the teacher before buying.'
    },

    recorder: {
        emoji: '🪈',
        title: 'Recorder',
        ar: 'ريكوردر',
        select: 'Recorder',
        short: 'A simple wind instrument and a great first step for children.',
        keywords: 'recorder wind flute breath ريكوردر ريكورد ناي',
        desc: 'The recorder is a simple, affordable wind instrument and a popular first step for children. It teaches breath control, finger coordination and note reading in a fun way.',
        learn: [
            'Holding the recorder and breathing correctly',
            'Producing a clear tone',
            'Notes and fingerings',
            'Reading music',
            'Playing simple songs'
        ],
        tip: 'It is a good starting point before moving to other instruments, and it is easy to practice anywhere.'
    },

    cajon: {
        emoji: '🪘',
        title: 'Cajon',
        ar: 'كاخون',
        select: 'Cajon',
        short: 'A box drum you sit on: easy to start and great with songs.',
        keywords: 'cajon box drum percussion hand drum rhythm كاخون كاجون كاهون ايقاع',
        desc: 'The cajon is a box-shaped percussion instrument that you sit on and play with your hands. It is easy to start, quieter than a drum kit, and great for keeping the rhythm with songs.',
        learn: [
            'Sitting posture and hand technique',
            'Bass and slap sounds',
            'Basic rhythms and patterns',
            'Accompanying songs',
            'Timing and simple fills'
        ],
        tip: 'Great for homes where a full drum kit would be too loud.'
    },

    drums: {
        emoji: '🥁',
        img: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=700',
        title: 'Drums',
        ar: 'درامز',
        select: 'Drums',
        short: 'Develop rhythm, coordination and musical timing.',
        keywords: 'drums drum rhythm percussion beats kit درامز دراميز طبول ايقاع',
        desc: 'Drums develop rhythm, coordination and timing, and they are a lot of fun to learn. Lessons are tailored to your level, whether you play on a full kit or start on a practice pad.',
        learn: [
            'Sitting posture, stick grip and basic strokes',
            'Rhythm, timing and coordination',
            'Basic beats and fills',
            'Reading drum notation',
            'Playing along with your favorite songs'
        ],
        tip: 'A practice pad is a quiet and simple way to practice at home between lessons.'
    },

    vocal: {
        emoji: '🎤',
        img: 'https://images.unsplash.com/photo-1763567712690-8a7a7f9e373b?w=800&q=80&auto=format&fit=crop',
        title: 'Vocal Training',
        ar: 'تدريب صوت',
        select: 'Vocal Training',
        short: 'Sing with a clearer, stronger and more confident voice.',
        keywords: 'vocal voice singing sing training lessons breathing غناء غنا صوت تدريب صوت تدريب صوتي',
        desc: 'Vocal training helps you sing with a clearer, healthier and more confident voice. Lessons fit your age and level, from playful singing games for young children to technique and performance for older students.',
        learn: [
            'Posture and breathing',
            'Warm-ups and healthy singing habits',
            'Pitch and ear training',
            'Tone and vocal range',
            'Singing songs with expression and confidence'
        ],
        tip: 'Vocal training goes well with any instrument, so many students combine both.'
    }
};

/* بيرسم كروت الآلات في الصفحة من البيانات اللي فوق */
function renderInstrumentCards() {
    const grid = document.getElementById('instrumentGrid');
    if (!grid) return;

    grid.innerHTML = '';

    // data-keys="piano,drums" بيحدد آلات معينة، و data-limit="8" بيحدد العدد
    const wanted = grid.getAttribute('data-keys');
    let keys = wanted
        ? wanted.split(',').map(k => k.trim()).filter(k => instrumentInfo[k])
        : Object.keys(instrumentInfo);

    const limit = parseInt(grid.getAttribute('data-limit') || '0', 10);
    if (limit) keys = keys.slice(0, limit);

    keys.forEach(key => {
        const info = instrumentInfo[key];

        const card = document.createElement('div');
        card.className = 'instrument-card';
        card.dataset.instrument = key;
        card.dataset.keywords = info.keywords;
        card.setAttribute('role', 'button');
        card.tabIndex = 0;

        if (info.img) {
            const img = document.createElement('img');
            img.src = info.img;
            img.alt = info.title;
            img.loading = 'lazy';

            // لو الصورة ماظهرتش لأي سبب، بنعرض الإيموجي بدالها
            img.addEventListener('error', () => {
                const fallback = document.createElement('div');
                fallback.className = 'card-visual';
                fallback.setAttribute('aria-hidden', 'true');
                fallback.textContent = info.emoji;
                img.replaceWith(fallback);
            });

            card.appendChild(img);
        } else {
            const visual = document.createElement('div');
            visual.className = 'card-visual';
            visual.setAttribute('aria-hidden', 'true');
            visual.textContent = info.emoji;
            card.appendChild(visual);
        }

        const content = document.createElement('div');
        content.className = 'card-content';

        const h3 = document.createElement('h3');
        h3.textContent = info.title;

        const p = document.createElement('p');
        p.textContent = info.short;

        const more = document.createElement('span');
        more.className = 'learn-more';
        more.innerHTML = 'Learn More <i class="fa-solid fa-arrow-right"></i>';

        content.appendChild(h3);
        content.appendChild(p);
        content.appendChild(more);
        card.appendChild(content);

        grid.appendChild(card);
    });
}
