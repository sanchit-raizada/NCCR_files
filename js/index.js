/* ═══════════════════════════════════════════════════
   index.js — Homepage only
   Requires: main.js pehle load hona chahiye
═══════════════════════════════════════════════════ */
var initRipple = window.__NCCR__.initRipple;

/* ══ DATA ══ */
var DATA = {
    gallery: [
        { src: 'https://www.nccr.gov.in/sites/default/files/styles/large/public/_DSC1441.JPG', cat: 'events' },
        { src: 'https://www.nccr.gov.in/sites/default/files/styles/large/public/_DSC1443.JPG', cat: 'events' },
        { src: 'https://www.nccr.gov.in/sites/default/files/styles/large/public/_DSC1449.JPG', cat: 'research' },
        { src: 'https://www.nccr.gov.in/sites/default/files/styles/large/public/_DSC0028.JPG', cat: 'coastal' },
        { src: 'https://www.nccr.gov.in/sites/default/files/styles/large/public/_DSC0040.JPG', cat: 'coastal' },
        { src: 'https://www.nccr.gov.in/sites/default/files/styles/large/public/_DSC0072.JPG', cat: 'research' },
        { src: 'https://www.nccr.gov.in/sites/default/files/styles/large/public/ccbio.jpg', cat: 'research' },
    ],
};

/* ══ TICKER — default RUNNING ══ */
var tickerInner = document.getElementById('tickerInner');
var tickerPauseBtn = document.getElementById('tickerPause');
var tickerPaused = false;

if (tickerInner) {
    /* HTML mein koi inline style nahi hai — ye line sirf safety ke liye */
    tickerInner.style.animationPlayState = 'running';
    tickerInner.addEventListener('mouseenter', function () {
        if (!tickerPaused) tickerInner.style.animationPlayState = 'paused';
    });
    tickerInner.addEventListener('mouseleave', function () {
        if (!tickerPaused) tickerInner.style.animationPlayState = 'running';
    });
}
if (tickerPauseBtn) {
    tickerPauseBtn.innerHTML = '<i class="fa fa-pause"></i>';
    tickerPauseBtn.onclick = function () {
        tickerPaused = !tickerPaused;
        if (tickerInner) tickerInner.style.animationPlayState = tickerPaused ? 'paused' : 'running';
        this.innerHTML = tickerPaused ? '<i class="fa fa-play"></i>' : '<i class="fa fa-pause"></i>';
    };
}

/* ══ OWL CAROUSELS — fresh init (HTML mein koi owl markup nahi hai) ══ */
$(document).ready(function () {

    /* ── HERO ── */
    $('#heroOwl').owlCarousel({
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 5200,
        autoplayHoverPause: true,
        smartSpeed: 800,
        dots: true,
        nav: true,
        navText: ['<i class="fa fa-chevron-left"></i>', '<i class="fa fa-chevron-right"></i>'],
    });

    /* ── RESEARCH ── */
    $('#researchOwl').owlCarousel({
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 4200,
        autoplayHoverPause: true,
        smartSpeed: 600,
        dots: true,
        nav: true,
        navText: ['<i class="fa fa-chevron-left"></i>', '<i class="fa fa-chevron-right"></i>'],
    });

});

/* ══ STATS COUNTER ══ */
(function () {
    function getTarget(el) { return parseInt(el.textContent.replace(/[^0-9]/g, ''), 10) || 0; }
    function animateCount(el, target) {
        var step = target / (1800 / 16), cur = 0;
        var suffix = el.innerHTML.replace(/[0-9,]/g, '');
        var t = setInterval(function () {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(t); }
            el.innerHTML = Math.floor(cur).toLocaleString('en-IN') + suffix;
        }, 16);
    }
    var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            var el = e.target.querySelector('.stat-num');
            if (el) animateCount(el, getTarget(el));
            obs.unobserve(e.target);
        });
    }, { threshold: 0.3 });
    document.querySelectorAll('.stat-item').forEach(function (i) { obs.observe(i); });
})();

/* ══ VIDEO ══ */
var vModal = document.getElementById('vModal');
var mvid = document.getElementById('mvid');
var featuredEl = document.getElementById('videoFeatured');
var featuredThumb = document.getElementById('featuredThumb');
var featuredTitle = document.getElementById('featuredTitle');

function openVideo(src, poster) {
    if (!vModal || !mvid) return;
    mvid.src = src; mvid.poster = poster;
    vModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    mvid.play().catch(function () { });
}
function closeVideo() {
    if (!vModal || !mvid) return;
    vModal.classList.remove('open');
    mvid.pause(); mvid.src = '';
    document.body.style.overflow = '';
}
var mc = document.getElementById('modalClose'), mb = document.getElementById('modalBg');
if (mc) mc.onclick = closeVideo;
if (mb) mb.onclick = closeVideo;

var fi = document.querySelector('.video-playlist-item');
if (fi && featuredEl) featuredEl.onclick = function () { openVideo(fi.dataset.src, fi.dataset.thumb); };

document.querySelectorAll('.video-playlist-item').forEach(function (item) {
    item.onclick = function () {
        var src = this.dataset.src, thumb = this.dataset.thumb;
        var title = this.querySelector('.vp-title').textContent;
        if (featuredThumb) featuredThumb.src = thumb;
        if (featuredTitle) featuredTitle.textContent = title;
        if (featuredEl) featuredEl.onclick = function () { openVideo(src, thumb); };
        document.querySelectorAll('.video-playlist-item').forEach(function (el) { el.classList.remove('active'); });
        this.classList.add('active');
    };
});
initRipple(document.getElementById('videoPlaylist'));

/* ══ GALLERY ══ */
var gImages = DATA.gallery, lbIdx = 0;
function renderGallery(cat) {
    gImages = (cat === 'all') ? DATA.gallery : DATA.gallery.filter(function (g) { return g.cat === cat; });
    var c = document.getElementById('gCount');
    if (c) c.innerHTML = 'Showing <strong>' + gImages.length + '</strong> photos';
    var container = document.getElementById('gGrid');
    if (!container) return;
    container.innerHTML = '';
    gImages.forEach(function (img, i) {
        var d = document.createElement('div');
        d.className = 'g-grid-item';
        d.innerHTML = '<img src="' + img.src + '" alt="' + (img.cap || '') + '" loading="lazy"><div class="g-item-overlay"></div>';
        d.onclick = function () { openLightbox(i); };
        container.appendChild(d);
    });
}
document.querySelectorAll('.g-tab').forEach(function (tab) {
    tab.onclick = function () {
        document.querySelectorAll('.g-tab').forEach(function (t) { t.classList.remove('on'); });
        this.classList.add('on');
        renderGallery(this.dataset.tab);
    };
});
renderGallery('all');

/* ══ LIGHTBOX ══ */
var lb = document.getElementById('lightbox');
var lbImg = document.getElementById('lbImg');
var lbCap = document.getElementById('lbCap');

function openLightbox(i) {
    if (!lb) return;
    lbIdx = i; lbImg.src = gImages[i].src;
    if (lbCap) lbCap.textContent = gImages[i].cap || '';
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}
function closeLightbox() {
    if (!lb) return;
    lb.style.display = 'none';
    document.body.style.overflow = '';
}
function navLb(d) {
    lbIdx = (lbIdx + d + gImages.length) % gImages.length;
    lbImg.src = gImages[lbIdx].src;
    if (lbCap) lbCap.textContent = gImages[lbIdx].cap || '';
}
var lbClose = document.getElementById('lbClose');
var lbBg = document.getElementById('lbBg');
var lbPrev = document.getElementById('lbPrev');
var lbNext = document.getElementById('lbNext');
if (lbClose) lbClose.onclick = closeLightbox;
if (lbBg) lbBg.onclick = closeLightbox;
if (lbPrev) lbPrev.onclick = function (e) { e.stopPropagation(); navLb(-1); };
if (lbNext) lbNext.onclick = function (e) { e.stopPropagation(); navLb(1); };

document.addEventListener('keydown', function (e) {
    if (lb && lb.style.display === 'flex') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navLb(-1);
        if (e.key === 'ArrowRight') navLb(1);
    }
    if (vModal && vModal.classList.contains('open') && e.key === 'Escape') closeVideo();
});
