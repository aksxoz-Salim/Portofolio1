/* script.js
   Animations & interactions pro
   - GSAP (timeline)
   - ScrollReveal
   - VanillaTilt
   - Typewriter, counters, skills animation
   - Projects filter + modal
   - Parallax / hover 3D
   - Mobile menu, smooth scroll
*/

/* ========== Helpers ========== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ========== Configurable values ========== */
const FORM_ENDPOINT = "https://formspree.io/f/your-form-id"; // <-- remplace par ton endpoint

/* ========== DOM Ready ========== */
document.addEventListener("DOMContentLoaded", () => {
  // basic inits
  initMenu();
  initSmoothScroll();
  initTypewriter();
  initGSAPHero();
  initScrollReveal();
  initTilt();
  initCounters();
  initSkillBars();
  initProjectFilters();
  initProjectModal();
  initProjectParallax();
  initHover3D(); 
  initTestimonialsAuto();
  initContactForm();
  setCurrentYear();
});

/* ========== MENU MOBILE & NAV ACTIVE ========== */
function initMenu() {
  const toggle = $(".menu-toggle");
  const nav = $(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    toggle.classList.toggle("open");
  });

  // close menu on link click (mobile)
  $$("nav a[data-link]").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
    });
  });
}

/* ========== SMOOTH SCROLL & ACTIVE LINK ========= */
function initSmoothScroll() {
  const links = $$("a[data-link]");
  links.forEach(a => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const id = a.getAttribute("href");
      const el = document.querySelector(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // active link with IntersectionObserver
  const sections = $$("main section[id]");
  const navLinks = $$("nav a[data-link]");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = "#" + en.target.id;
        navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === id));
      }
    });
  }, { threshold: 0.55 });
  sections.forEach(s => obs.observe(s));
}

/* ========== TYPEWRITER (simple, looping) ========= */
function initTypewriter() {
  const el = $("#typewriter");
  if (!el) return;
  const phrases = [
    "Développeur Web • Frontend",
    "UI/UX Enthusiast • Performance",
    "Sites rapides, accessibles et élégants"
  ];
  let pi = 0, ci = 0, forward = true;

  function tick() {
    const txt = phrases[pi];
    if (forward) {
      ci++;
      if (ci > txt.length) {
        forward = false;
        setTimeout(tick, 900);
        return;
      }
    } else {
      ci--;
      if (ci === 0) {
        forward = true;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 300);
        return;
      }
    }
    el.textContent = txt.slice(0, ci);
    setTimeout(tick, forward ? 60 : 30);
  }
  tick();
}

/* ========== GSAP HERO TIMELINE ========= */
function initGSAPHero() {
  if (typeof gsap === "undefined") return;
  const tl = gsap.timeline();
  tl.from(".site-header .brand", { y: -8, opacity: 0, duration: 0.6, ease: "power3.out" })
    .from(".main-nav li", { y: -6, opacity: 0, stagger: 0.06, duration: 0.45 }, "-=0.45")
    .from(".hero-left .hero-title", { y: 20, opacity: 0, duration: 0.7, ease: "power3.out" })
    .from(".hero-left .hero-subtitle", { y: 10, opacity: 0, duration: 0.6 }, "-=0.4")
    .from(".hero-ctas .btn", { scale: 0.95, opacity: 0, stagger: 0.08, duration: 0.5 }, "-=0.35")
    .from(".hero-stats li", { y: 10, opacity: 0, stagger: 0.06, duration: 0.4 }, "-=0.4")
    .from(".portrait", { y: 30, opacity: 0, duration: 0.9, ease: "elastic.out(1,0.6)" }, "-=0.8");
}

/* ========== ScrollReveal configuration ========= */
function initScrollReveal() {
  if (typeof ScrollReveal === "undefined") {
    // fallback: reveal with CSS class when in viewport
    revealOnScrollFallback();
    return;
  }
  const sr = ScrollReveal({ distance: "24px", duration: 700, easing: "cubic-bezier(.22,.9,.32,1)", reset: false, viewFactor: 0.12 });

  sr.reveal(".about-section .about-media", { origin: "left" });
  sr.reveal(".about-section .about-content", { origin: "right", delay: 80 });
  sr.reveal(".skill-card, .skills-grid .skill-card", { interval: 80, origin: "bottom" });
  sr.reveal(".project-card", { interval: 90, origin: "bottom" });
  sr.reveal(".testimonial-card", { interval: 80, origin: "bottom" });
  sr.reveal(".contact-card, .contact-aside", { interval: 60, origin: "bottom" });
  sr.reveal(".hero-left .hero-title", { origin: "left", distance: "18px" });
  sr.reveal(".hero-left .hero-subtitle", { origin: "left", distance: "12px", delay: 80 });
}

/* fallback reveal if ScrollReveal not loaded */
function revealOnScrollFallback(){
  const els = $$(".fade-in, .skill-card, .project-card, .testimonial-card");
  const onScroll = () => {
    const h = window.innerHeight;
    els.forEach(el => {
      const r = el.getBoundingClientRect().top;
      if (r < h - 80) el.classList.add("visible");
    });
  };
  onScroll();
  window.addEventListener("scroll", onScroll);
}

/* ========== VanillaTilt portrait ========= */
function initTilt(){
  if (typeof VanillaTilt !== "undefined") {
    const elems = $$("[data-tilt]");
    VanillaTilt.init(elems, {
      max: 12,
      speed: 400,
      glare: true,
      "max-glare": 0.12,
      scale: 1.02
    });
  }
}

/* ========== COUNTERS (hero stats) ========= */
function initCounters(){
  const stats = $$(".hero-stats .stat");
  if (!stats.length) return;
  stats.forEach(el => {
    const target = parseInt(el.getAttribute("data-target") || el.textContent || "0", 10);
    let start = 0;
    const dur = 900; // ms
    const startTime = performance.now();
    function step(now){
      const t = Math.min(1, (now - startTime) / dur);
      // easeOutQuad
      const eased = t * (2 - t);
      el.textContent = Math.floor(eased * target);
      if (t < 1) requestAnimationFrame(step);
      else if (el.parentElement && el.parentElement.querySelector('span') && typeof target === "number") {
        // append + for certain metrics if desired (leave as-is)
      }
    }
    // use IntersectionObserver to start when visible
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          requestAnimationFrame(step);
          obs.disconnect();
        }
      });
    }, { threshold: 0.6 });
    obs.observe(el);
  });
}

/* ========== SKILL BARS (width tween) ========= */
function initSkillBars(){
  const bars = $$(".skill-bar");
  bars.forEach(bar => {
    const fill = $(".skill-fill", bar) || bar.querySelector(".skill-fill");
    const value = parseInt(bar.getAttribute("data-value") || "0", 10);
    if (!fill) return;
    // wait until visible
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          // animate width with small delay
          fill.style.width = value + "%";
          fill.classList.add("animate");
          obs.disconnect();
        }
      });
    }, { threshold: 0.25 });
    obs.observe(bar);
  });
}

/* ========== PROJECTS FILTERS ========= */
function initProjectFilters(){
  const buttons = $$(".filter-btn");
  const cards = $$(".projects-grid .project-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.getAttribute("data-filter");
      cards.forEach(card => {
        if (f === "all") card.style.display = "";
        else {
          const tags = (card.getAttribute("data-tags") || "").split(/\s+/);
          card.style.display = tags.includes(f) ? "" : "none";
        }
      });
    });
  });
}

/* ========== PROJECT MODAL ========= */
function initProjectModal(){
  const modal = $("#project-modal");
  if (!modal) return;
  const modalImage = $("#modal-image");
  const modalTitle = $("#modal-title");
  const modalDesc = $("#modal-desc");
  const modalTech = $("#modal-tech");
  const modalLive = $("#modal-live");
  const modalCode = $("#modal-code");
  const closeBtn = $(".modal-close", modal);

  // sample project data; override with your real data or fetch
  const data = {
    p1: { title: "Site Vitrine — Restaurant", desc: "Site responsive, menu interactif, animations.", tech: "HTML • CSS • JS", img: "assets/project1.jpg", live:"#", code:"#"},
    p2: { title: "Gestion de tâches — Web App", desc: "App CRUD avec authentification.", tech: "Node.js • Express • MongoDB", img: "assets/project2.jpg", live:"#", code:"#"},
    p3: { title: "Portfolio Interactif", desc: "Animations & micro-interactions.", tech: "HTML • CSS • JS", img: "assets/project3.jpg", live:"#", code:"#"}
  };

  // open modal handlers
  $$(".open-modal").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const info = data[id];
      if (!info) return;
      modalImage.src = info.img || "";
      modalImage.alt = info.title || "project image";
      modalTitle.textContent = info.title || "";
      modalDesc.textContent = info.desc || "";
      modalTech.textContent = info.tech || "";
      modalLive.href = info.live || "#";
      modalCode.href = info.code || "#";
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      // animate modal via GSAP if available
      if (typeof gsap !== "undefined") {
        gsap.fromTo(".modal-panel", { y: 30, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale:1, duration: 0.45, ease: "power3.out" });
      }
    });
  });

  // close modal
  closeBtn && closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

/* ========== PROJECT PARALLAX (scroll) ========= */
function initProjectParallax(){
  const parallaxCards = $$("[data-anim='parallax']");
  if (!parallaxCards.length) return;
  const onScroll = () => {
    const st = window.scrollY;
    parallaxCards.forEach(card => {
      const img = $(".project-media img", card);
      if (!img) return;
      const rect = card.getBoundingClientRect();
      // compute small translateY based on element center relative to viewport center
      const viewportCenter = window.innerHeight / 2;
      const elemCenter = rect.top + rect.height / 2;
      const delta = (viewportCenter - elemCenter) / 20; // tweak divisor for strength
      img.style.transform = `translateY(${delta}px) scale(1.02)`;
    });
  };
  onScroll();
  window.addEventListener("scroll", throttle(onScroll, 16));
}

/* ========== HOVER 3D effect for project cards ========== */
function initHover3D(){
  const cards = $$(".project-card");
  if (!cards.length) return;
  cards.forEach(card => {
    const inner = card; // we modify the card itself (CSS preserves 3D)
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width; // 0..1
      const py = (e.clientY - r.top) / r.height;
      const rotY = (px - 0.5) * 10; // degrees
      const rotX = (0.5 - py) * 8;
      inner.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(0)`;
    });
    card.addEventListener("mouseleave", () => {
      inner.style.transform = "";
    });
  });
}

/* ========== SIMPLE TESTIMONIAL ROTATION ========= */
function initTestimonialsAuto(){
  const slides = $$(".testimonial-card");
  if (!slides.length) return;
  let idx = 0;
  slides.forEach((s, i) => s.style.opacity = i === 0 ? "1" : "0");
  setInterval(() => {
    slides[idx].style.opacity = "0";
    idx = (idx + 1) % slides.length;
    slides[idx].style.opacity = "1";
  }, 6000);
}

/* ========== CONTACT FORM (Formspree example) ========= */
function initContactForm(){
  const form = $("#contact-form");
  const status = $("#form-status");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "Envoi en cours…";
    const fd = new FormData(form);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: fd,
        headers: { "Accept": "application/json" }
      });
      if (res.ok) {
        status.textContent = "Message envoyé — merci !";
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        status.textContent = json.error || "Erreur lors de l'envoi. Vérifie ton endpoint.";
      }
    } catch (err) {
      status.textContent = "Erreur réseau — impossible d'envoyer.";
    }
  });
}

/* ========== UTILS ========== */
function throttle(fn, wait){
  let last = 0;
  return function(...args){
    const now = Date.now();
    if (now - last >= wait) {
      last = now;
      fn.apply(this, args);
    }
  };
}

/* set year in footer */
function setCurrentYear(){
  const el = $("#current-year");
  if (el) el.textContent = new Date().getFullYear();
}
// Effet parallax sur les images de projets
document.addEventListener("mousemove", e => {
  document.querySelectorAll(".project-card").forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `rotateY(${x / 30}deg) rotateX(${-y / 30}deg)`;
  });
});

document.addEventListener("mouseleave", () => {
  document.querySelectorAll(".project-card").forEach(card => {
    card.style.transform = `rotateY(0) rotateX(0)`;
  });
});
const canvas = document.getElementById("bg-animation");
const ctx = canvas.getContext("2d");
let particlesArray;

// Ajuster la taille du canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
});

class Particle {
  constructor(x, y, size, speedX, speedY) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.speedX = speedX;
    this.speedY = speedY;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = "rgba(0, 119, 204, 0.6)"; // Bleu moderne semi-transparent
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function init() {
  particlesArray = [];
  const numberOfParticles = 40; // Nombre de particules
  for (let i = 0; i < numberOfParticles; i++) {
    const size = Math.random() * 4 + 1;
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const speedX = (Math.random() - 0.5) * 1;
    const speedY = (Math.random() - 0.5) * 1;
    particlesArray.push(new Particle(x, y, size, speedX, speedY));
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(particle => {
    particle.update();
    particle.draw();
  });
  requestAnimationFrame(animate);
}

init();
animate();
// ScrollReveal pour compétences
ScrollReveal().reveal('.skill', {
    origin: 'bottom',
    distance: '40px',
    duration: 800,
    delay: 200,
    interval: 200, // apparition en cascade
    easing: 'ease-out',
    scale: 0.9
});
