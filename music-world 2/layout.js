/* =========================================================
   MUSIC WORLD - LAYOUT (الهيدر والفوتر والعناصر المشتركة)
   ---------------------------------------------------------
   الهيدر والفوتر والشات ونافذة الآلات بتتحط في كل الصفحات من الملف ده.
   عشان تعدّل قايمة الموقع أو الفوتر: عدّل هنا مرة واحدة وهتتغير في كل الصفحات.
========================================================= */

(function () {

    var page = document.body.getAttribute('data-page') || '';

    var NAV = [
        ['index.html',       'home',        'Home'],
        ['about.html',       'about',       'About'],
        ['instruments.html', 'instruments', 'Instruments'],
        ['teachers.html',    'teachers',    'Teachers'],
        ['pricing.html',     'pricing',     'Pricing'],
        ['learn.html',       'learn',       'Learn'],
        ['gallery.html',     'gallery',     'Gallery'],
        ['store.html',       'store',       'Store'],
        ['contact.html',     'contact',     'Contact']
    ];

    var links = NAV.map(function (item) {
        var active = item[1] === page;
        return '<li><a href="' + item[0] + '"' + (active ? ' class="active" aria-current="page"' : '') + '>' + item[2] + '</a></li>';
    }).join('\n                ');

    var headerHTML =
        '<header class="header">' +
        '<nav class="navbar container">' +
        '<a href="index.html" class="logo"><i class="fa-solid fa-music"></i> MUSIC <span>WORLD</span></a>' +
        '<button class="menu-toggle" id="menuToggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><i class="fa-solid fa-bars"></i></button>' +
        '<ul class="nav-links" id="navLinks">' + links +
        '<li><a href="register.html" class="nav-button">Book a Lesson</a></li>' +
        '</ul>' +
        '</nav>' +
        '</header>';

    var footerHTML =
        '<footer class="footer">' +
        '<div class="container">' +
        '<div class="footer-grid">' +

        '<div class="footer-col footer-brand">' +
        '<a href="index.html" class="logo"><i class="fa-solid fa-music"></i> MUSIC <span>WORLD</span></a>' +
        '<p>Professional music lessons at your home in Al Ain, Abu Dhabi and Dubai. Twelve instruments, all ages, all levels.</p>' +
        '<div class="social-links">' +
        '<a href="https://www.instagram.com/music.traning/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>' +
        '<a href="https://www.facebook.com/profile.php?id=100083674164299" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>' +
        '<a href="https://wa.me/971562203929" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
        '</div>' +
        '</div>' +

        '<div class="footer-col"><h4>Explore</h4><ul>' +
        '<li><a href="index.html">Home</a></li>' +
        '<li><a href="about.html">About Us</a></li>' +
        '<li><a href="instruments.html">Instruments</a></li>' +
        '<li><a href="teachers.html">Teachers</a></li>' +
        '<li><a href="pricing.html">Pricing</a></li>' +
        '</ul></div>' +

        '<div class="footer-col"><h4>Learn &amp; Help</h4><ul>' +
        '<li><a href="learn.html">Music Learning Guide</a></li>' +
        '<li><a href="faq.html">FAQ</a></li>' +
        '<li><a href="gallery.html">Gallery</a></li>' +
        '<li><a href="store.html">Store</a></li>' +
        '<li><a href="contact.html">Contact</a></li>' +
        '</ul></div>' +

        '<div class="footer-col"><h4>Get in Touch</h4><ul class="footer-contact">' +
        '<li><i class="fa-solid fa-phone"></i> <a href="tel:+971562203929" dir="ltr">+971 56 220 3929</a></li>' +
        '<li><i class="fa-brands fa-whatsapp"></i> <a href="https://wa.me/971562203929" target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>' +
        '<li><i class="fa-solid fa-location-dot"></i> Al Ain · Abu Dhabi · Dubai</li>' +
        '</ul>' +
        '<a href="register.html" class="btn btn-gold footer-btn">Book a Lesson</a>' +
        '<button type="button" class="btn btn-outline footer-btn" id="installApp" hidden><i class="fa-solid fa-mobile-screen-button"></i> Install the App</button>' +
        '<p class="ios-hint" id="iosHint" hidden>To install on iPhone: tap the Share button, then "Add to Home Screen".</p>' +
        '</div>' +

        '</div>' +
        '<p class="copyright">&copy; ' + new Date().getFullYear() + ' Music World. All rights reserved.</p>' +
        '</div>' +
        '</footer>';

    var floatingHTML = `    <!-- INSTRUMENT INFO POPUP -->
    <div class="modal" id="instrumentModal" hidden>
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">

            <button type="button" class="modal-close" id="modalClose" aria-label="Close">&times;</button>

            <img id="modalImg" src="" alt="">
            <div class="modal-visual" id="modalVisual" aria-hidden="true" hidden></div>

            <div class="modal-body">

                <span class="section-tag">PROFESSIONAL HOME LESSONS</span>
                <h3 id="modalTitle"></h3>
                <p id="modalDesc" class="modal-desc"></p>

                <h4>What you will learn</h4>
                <ul id="modalLearn" class="modal-list"></ul>

                <p class="modal-tip" id="modalTip"></p>

                <div class="modal-highlight">
                    <h4><i class="fa-solid fa-house-chimney"></i> Why learn with Music World?</h4>
                    <ul>
                        <li><i class="fa-solid fa-check"></i> We specialize in professional music teaching at your home</li>
                        <li><i class="fa-solid fa-check"></i> Our teachers come to you in Al Ain, Abu Dhabi and Dubai</li>
                        <li><i class="fa-solid fa-check"></i> Personalized lessons built around your level and goals</li>
                        <li><i class="fa-solid fa-check"></i> Flexible schedule that fits you and your family</li>
                    </ul>
                </div>

                <div class="modal-actions">
                    <a href="register.html" class="btn btn-gold" id="modalBook">Book a Lesson</a>
                    <a href="https://wa.me/971562203929" class="btn btn-dark" target="_blank" rel="noopener noreferrer" id="modalWhatsapp">
                        <i class="fa-brands fa-whatsapp"></i>&nbsp; Ask on WhatsApp
                    </a>
                </div>

            </div>
        </div>
    </div>

    <!-- MUSIC ADVISOR (CHAT) -->
    <button type="button" class="advisor-toggle" id="advisorToggle" aria-expanded="false" aria-controls="advisorPanel">
        <i class="fa-solid fa-wand-magic-sparkles"></i><span>Which instrument?</span>
    </button>

    <div class="advisor" id="advisorPanel" role="dialog" aria-label="Music Advisor" hidden>
        <div class="advisor-head">
            <div>
                <strong>Music Advisor</strong>
                <small id="advisorSub">Find the right instrument</small>
            </div>
            <div class="advisor-head-actions">
                <button type="button" class="advisor-lang" id="advisorLang" aria-label="Change language">عربي</button>
                <button type="button" id="advisorClose" aria-label="Close advisor">&times;</button>
            </div>
        </div>
        <div class="advisor-messages" id="advisorMessages" aria-live="polite"></div>
        <div class="advisor-chips" id="advisorChips"></div>
        <form class="advisor-form" id="advisorForm">
            <input type="text" id="advisorInput" dir="auto" placeholder="Ask anything about learning music..." autocomplete="off" maxlength="300">
            <button type="submit" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>
        </form>
    </div>

    <!-- FLOATING WHATSAPP BUTTON -->
    <a href="https://wa.me/971562203929?text=Hello%20Music%20World%2C%20I%20would%20like%20to%20book%20a%20music%20lesson." class="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <i class="fa-brands fa-whatsapp"></i>
    </a>
`;

    var headerSlot = document.getElementById('site-header');
    var footerSlot = document.getElementById('site-footer');

    if (headerSlot) headerSlot.outerHTML = headerHTML;
    if (footerSlot) footerSlot.outerHTML = footerHTML;

    document.body.insertAdjacentHTML('beforeend', floatingHTML);

})();
