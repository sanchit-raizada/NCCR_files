/* ══════════════════════════════════
GLOBAL NAMESPACE
══════════════════════════════════ */
window.__NCCR__ = {};

/* ══════════════════════════════════
SMOOTH ANCHOR SCROLL (native)
══════════════════════════════════ */

// var scroll = new LocomotiveScroll({
//     el: document.querySelector('[data-scroll-container]'),
//     smooth: true
// });
/* ══════════════════════════════════
HEADER SCROLL SHADOW (native scroll)
══════════════════════════════════ */
window.addEventListener('scroll', function () {
    var hdr = document.getElementById('hdr');
    if (!hdr) return;
    hdr.classList.toggle('scrolled', window.scrollY > 40);
});

/* ══════════════════════════════════
RIPPLE
══════════════════════════════════ */
function initRipple(scope) {
    (scope || document).querySelectorAll('.ripple-wrap').forEach(function (el) {
        if (el._rippleInited) return;
        el._rippleInited = true;
        el.addEventListener('pointerdown', function (e) {
            var r = this.getBoundingClientRect();
            var sz = Math.max(r.width, r.height) * 2.2;
            var x = e.clientX - r.left - sz / 2;
            var y = e.clientY - r.top - sz / 2;
            var c = document.createElement('span');
            c.className = 'ripple-circle';
            c.style.cssText = 'width:' + sz + 'px;height:' + sz + 'px;left:' + x + 'px;top:' + y + 'px';
            this.appendChild(c);
            c.addEventListener('animationend', function () { c.remove(); });
        });
    });
}
window.__NCCR__.initRipple = initRipple;
initRipple();

/* ══════════════════════════════════
CLOCK + LAST UPDATED
══════════════════════════════════ */
function updateClock() {
    var n = new Date();
    var el = document.getElementById('dt');
    if (el) el.textContent =
        n.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
        ' | ' +
        n.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
}
updateClock();
setInterval(updateClock, 1000);

var lu = document.getElementById('lastUpdated');
if (lu) lu.textContent = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

/* ══════════════════════════════════
FONT SIZE
══════════════════════════════════ */
function setFont(px) { document.documentElement.style.fontSize = px + 'px'; }
window.setFont = setFont;

/* ══════════════════════════════════
SEARCH
══════════════════════════════════ */
function doSearch(q) {
    if (q && q.trim())
        window.open('https://www.nccr.gov.in/?q=search/node/' + encodeURIComponent(q.trim()), '_self');
}
window.doSearch = doSearch;

function closeSearch() {
    var ov = document.getElementById('searchOverlay');
    if (ov) ov.classList.remove('open');
}
window.closeSearch = closeSearch;

var searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') doSearch(this.value);
    });
}
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
});

/* ══════════════════════════════════
HAMBURGER + MOBILE NAV
══════════════════════════════════ */
var ham = document.getElementById('ham');
var navList = document.getElementById('navList');

if (ham && navList) {
    ham.onclick = function () {
        navList.classList.toggle('open');
        ham.classList.toggle('open');
    };

    navList.querySelectorAll('.nav-item>a').forEach(function (a) {
        a.addEventListener('click', function (e) {
            if (window.innerWidth > 768) return;
            var drop = this.nextElementSibling;
            if (!drop) return;
            e.preventDefault();
            this.closest('.nav-item').classList.toggle('mob-open');
        });
    });

    document.addEventListener('click', function (e) {
        if (!ham.contains(e.target) && !navList.contains(e.target)) {
            navList.classList.remove('open');
            ham.classList.remove('open');
        }
    });
}

/* ══════════════════════════════════
PARTNERS LOGO TICKER
══════════════════════════════════ */
var PARTNERS_DATA = [
    { n: 'MoES', i: 'https://www.nccr.gov.in/sites/default/files/moes_logo.png', u: 'http://www.moes.gov.in/' },
    { n: 'IMD', i: 'https://www.nccr.gov.in/sites/default/files/imd_logo.jpg', u: 'http://www.imd.gov.in/' },
    { n: 'NIOT', i: 'https://www.nccr.gov.in/sites/default/files/NIOT.jpg', u: 'https://www.niot.res.in/' },
    { n: 'INCOIS', i: 'https://www.nccr.gov.in/sites/default/files/INCOIS.jpg', u: 'http://www.incois.gov.in/' },
    { n: 'IITM', i: 'https://www.nccr.gov.in/sites/default/files/IITM.jpg', u: 'http://www.tropmet.res.in/' },
    { n: 'NCMRWF', i: 'https://www.nccr.gov.in/sites/default/files/NCMRWF%20%281%29.jpg', u: 'https://www.ncmrwf.gov.in/' },
    { n: 'CMLRE', i: 'https://www.nccr.gov.in/sites/default/files/CMLRE.jpg', u: 'http://www.cmlre.gov.in' },
    { n: 'NCAOR', i: 'https://www.nccr.gov.in/sites/default/files/ncrop.jpg', u: 'http://www.ncaor.gov.in/' },
];
window.__NCCR__.PARTNERS_DATA = PARTNERS_DATA;

var pt = document.getElementById('partnersTrack');
if (pt) {
    var logos = PARTNERS_DATA.map(function (p) {
        return '<a href="' + p.u + '" target="_blank"><img src="' + p.i + '" alt="' + p.n + '" class="p-logo"></a>';
    }).join('');
    pt.innerHTML = logos + logos;
}




/* ══════════════════════════════════
SCROLL REVEAL
══════════════════════════════════ */
function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        els.forEach(function (el) { el.classList.add('vis'); });
        return;
    }
    var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('vis');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

    els.forEach(function (el) { obs.observe(el); });
}
initReveal();
