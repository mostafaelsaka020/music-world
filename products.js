/* =========================================================
   MUSIC WORLD - STORE PRODUCTS (منتجات المتجر)
   ---------------------------------------------------------
   صفحة المتجر (store.html) بتعرض المنتجات من القايمة دي.
   عشان تضيف منتج: انسخ أي سطر من المثال وحطه جوه STORE_PRODUCTS.

   المثال (شيل علامة التعليق // وغيّر البيانات):
   { name: 'Yamaha C40 Classical Guitar', category: 'guitars', price: 450,
     description: 'Full-size classical guitar with nylon strings, good for beginners.',
     image: 'https://...' },

   category لازم تكون واحدة من: guitars, keys, strings, percussion, wind, folk, accessories, practice
   price و image و description اختياريين (لو مفيش price بيظهر زرار "اسأل" بس).
   كل منتج فيه زرار واتساب بيبعتلك اسم المنتج.
========================================================= */

const STORE_CATEGORIES = [
    { id: 'guitars',     title: 'Guitars',               emoji: '\uD83C\uDFB8' },
    { id: 'keys',        title: 'Keyboards & Pianos',    emoji: '\uD83C\uDFB9' },
    { id: 'strings',     title: 'Violins & Strings',     emoji: '\uD83C\uDFBB' },
    { id: 'percussion',  title: 'Drums & Percussion',    emoji: '\uD83E\uDD41' },
    { id: 'wind',        title: 'Recorders',             emoji: '\uD83E\uDE88' },
    { id: 'folk',        title: 'Accordions & Mandolins', emoji: '\uD83E\uDE97' },
    { id: 'accessories', title: 'Accessories',           emoji: '\uD83C\uDF9A\uFE0F' },
    { id: 'practice',    title: 'Practice Gear',         emoji: '\uD83C\uDFA7' }
];

const STORE_PRODUCTS = [
    // ضيف منتجاتك هنا
];
