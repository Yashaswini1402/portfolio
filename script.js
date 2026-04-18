/* ============================================================
   script.js – Yashaswini P Portfolio
   ============================================================ */

// ─────────────────────────────────────────────
// 1. CUSTOM CURSOR
// ─────────────────────────────────────────────
(function () {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
    });

    function animateRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();
})();


// ─────────────────────────────────────────────
// 2. BUBBLE CANVAS
// ─────────────────────────────────────────────
(function () {
    const canvas = document.getElementById('bubbleCanvas');
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const COLORS = ['rgba(0,212,255,', 'rgba(0,245,196,', 'rgba(72,202,228,', 'rgba(123,47,247,'];
    const bubbles = [];
    const MAX = 50;

    class Bubble {
        constructor(x, y, spawned) {
            this.x = x != null ? x : Math.random() * W;
            this.y = y != null ? y : Math.random() * H;
            this.r = spawned ? Math.random() * 10 + 3 : Math.random() * 20 + 4;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = -(Math.random() * 0.7 + 0.3);
            this.alpha = spawned ? Math.random() * 0.5 + 0.3 : Math.random() * 0.25 + 0.05;
            this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
            this.life = 0;
            this.maxLife = Math.random() * 200 + 120;
        }
        update() {
            this.x += this.vx; this.y += this.vy; this.life++;
            if (this.life > this.maxLife * 0.7) this.alpha -= 0.007;
        }
        draw() {
            if (this.alpha <= 0) return;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.strokeStyle = this.color + this.alpha + ')';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
            g.addColorStop(0, this.color + (this.alpha * 0.3) + ')');
            g.addColorStop(1, this.color + '0)');
            ctx.fillStyle = g;
            ctx.fill();
        }
        isDead() { return this.life >= this.maxLife || this.alpha <= 0; }
    }

    for (let i = 0; i < MAX; i++) bubbles.push(new Bubble());

    let mx = -999, my = -999;
    window.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        if (Math.random() < 0.3) {
            bubbles.push(new Bubble(mx + (Math.random() - 0.5) * 18, my + (Math.random() - 0.5) * 18, true));
            if (bubbles.length > MAX * 2) bubbles.shift();
        }
    });

    function animate() {
        ctx.clearRect(0, 0, W, H);
        for (let i = bubbles.length - 1; i >= 0; i--) {
            bubbles[i].update();
            bubbles[i].draw();
            if (bubbles[i].isDead()) { bubbles.splice(i, 1); bubbles.unshift(new Bubble()); }
        }
        requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('resize', () => {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    });
})();


// ─────────────────────────────────────────────
// 3. NAVBAR – scroll + mobile
// ─────────────────────────────────────────────
(function () {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    hamburger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
        spans[1].style.opacity = open ? '0' : '1';
        spans[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
    });

    navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = '';
            spans[1].style.opacity = '1';
            spans[2].style.transform = '';
        });
    });

    // Active link highlight
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 130;
        sections.forEach(sec => {
            const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
            if (!link) return;
            const active = scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight;
            link.classList.toggle('active', active);
        });
    }, { passive: true });
})();


// ─────────────────────────────────────────────
// 4. SCROLL REVEAL
// ─────────────────────────────────────────────
(function () {
    const els = document.querySelectorAll('.reveal');

    function show(el, delay) {
        setTimeout(() => el.classList.add('visible'), delay || 0);
    }

    function checkInView() {
        els.forEach(el => {
            if (el.classList.contains('visible')) return;
            if (el.getBoundingClientRect().top < window.innerHeight - 40) show(el, 0);
        });
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
            const delay = siblings.indexOf(entry.target) * 90;
            show(entry.target, delay);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

    els.forEach(el => observer.observe(el));
    checkInView();
    setTimeout(checkInView, 350);
    setTimeout(() => els.forEach(el => el.classList.add('visible')), 1800);
    window.addEventListener('scroll', checkInView, { passive: true });
})();


// ─────────────────────────────────────────────
// 5. TYPING EFFECT
// ─────────────────────────────────────────────
(function () {
    const el = document.getElementById('typedTagline');
    if (!el) return;
    const text = '"I solve real-world problems"';
    let i = 0;
    function type() {
        if (i < text.length) { el.textContent += text[i++]; setTimeout(type, 65); }
    }
    setTimeout(type, 1000);
})();


// ─────────────────────────────────────────────
// 6. COUNTER ANIMATION
// ─────────────────────────────────────────────
(function () {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const end = parseFloat(el.dataset.val);
            const suffix = el.dataset.suffix || '';
            const dur = 1400, step = 16;
            const inc = end / (dur / step);
            let cur = 0;
            const timer = setInterval(() => {
                cur = Math.min(cur + inc, end);
                el.textContent = (Number.isInteger(end) ? Math.floor(cur) : cur.toFixed(2)) + suffix;
                if (cur >= end) clearInterval(timer);
            }, step);
            observer.unobserve(el);
        });
    }, { threshold: 0.5 });
    stats.forEach(s => observer.observe(s));
})();


// ─────────────────────────────────────────────
// 7. SMOOTH SCROLL
// ─────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (target) {
            e.preventDefault();
            const navH = document.getElementById('navbar').offsetHeight;
            window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
        }
    });
});


// ─────────────────────────────────────────────
// 8. CONTACT FORM
// ─────────────────────────────────────────────
(function () {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            status.textContent = '⚠️ Please fill in all fields.';
            status.className = 'form-status error'; return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            status.textContent = '⚠️ Please enter a valid email.';
            status.className = 'form-status error'; return;
        }

        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;

        setTimeout(() => {
            status.textContent = '✅ Message sent! I\'ll get back to you soon.';
            status.className = 'form-status success';
            submitBtn.textContent = 'Send Message 🚀';
            submitBtn.disabled = false;
            form.reset();
            setTimeout(() => { status.textContent = ''; status.className = 'form-status'; }, 6000);
        }, 1500);
    });
})();
