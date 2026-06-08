/* ============================================================
   PHILOSOPHIA — Premium Philosophy Website
   JavaScript — University Project
   ============================================================ */

'use strict';

// ============================================================
// 1. NAVBAR — Scroll Effect & Mobile Menu
// ============================================================

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const backToTop = document.getElementById('backToTop');

let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  // Navbar scroll effect
  if (currentScrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top button
  if (currentScrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  lastScrollY = currentScrollY;
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu on nav link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// 2. SCROLL REVEAL ANIMATIONS
// ============================================================

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger delay for cards
      const delay = entry.target.closest('.thinkers-grid, .branches-grid, .facts-grid, .about-stats')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
        : 0;

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ============================================================
// 3. COUNTER ANIMATIONS
// ============================================================

function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Easing: easeOutCubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    el.textContent = current.toLocaleString('uz');

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target.toLocaleString('uz');
    }
  }

  requestAnimationFrame(update);
}

const statNumbers = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(num => counterObserver.observe(num));

// ============================================================
// 4. WISDOM QUOTES
// ============================================================

const quotes = [
  {
    text: "O'zingni bil — bu barcha donishmandlikning boshlanishidir.",
    author: "— Sokrat",
    category: "Axloq · Qadimgi Yunoniston"
  },
  {
    text: "Fikr — ruhning o'z-o'zi bilan suhbatidir.",
    author: "— Platon",
    category: "Metafizika · Qadimgi Yunoniston"
  },
  {
    text: "Baxt — hayotimizning yakuniy maqsadidir.",
    author: "— Aristotel",
    category: "Axloq · Qadimgi Yunoniston"
  },
  {
    text: "Men fikrlayman, demak men mavjudman.",
    author: "— Rene Dekart",
    category: "Metafizika · Yangi davr"
  },
  {
    text: "Ikki narsa cheksizdir: koinot va inson ahmoqligi. Ammo koinot haqida ishonchim yo'q.",
    author: "— Albert Eynshteyn",
    category: "Falsafa va fan"
  },
  {
    text: "Faqat bitta haqiqiy falsafiy muammo bor: bu o'z joniga qasd qilish.",
    author: "— Alber Kamyu",
    category: "Ekzistentsializm · XX asr"
  },
  {
    text: "Hayot kelajakka qarab yashash, ammo o'tmishga qarab tushunish kerak.",
    author: "— Syoren Kyerkegaard",
    category: "Ekzistentsializm · XIX asr"
  },
  {
    text: "Erkinlik — bu mas'uliyatdir. Shuning uchun ko'pchilik undan qo'rqadi.",
    author: "— Bernard Shou",
    category: "Siyosiy falsafa"
  },
  {
    text: "Biror narsadan shubhalansang ham, shubhalanayotganing haqiqatdir.",
    author: "— Avgustin",
    category: "Gnoseologiya · O'rta asrlar"
  },
  {
    text: "Insonning o'lchovi — uning o'zidan kattaroq narsa uchun kurashidir.",
    author: "— Jan-Pol Sartr",
    category: "Ekzistentsializm · XX asr"
  },
  {
    text: "Ilm — qudrat demakdir.",
    author: "— Frensis Bekon",
    category: "Epistemologiya · XVII asr"
  },
  {
    text: "Yaxshi yashash va yaxshi harakat qilish — bu bir xil narsadir.",
    author: "— Sokrat",
    category: "Axloq · Qadimgi Yunoniston"
  }
];

let currentQuoteIndex = 0;
const dots = document.querySelectorAll('.dot');

function updateDots(index) {
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index % dots.length);
  });
}

function generateQuote() {
  const quoteText = document.getElementById('quoteText');
  const quoteAuthor = document.getElementById('quoteAuthor');
  const quoteCategory = document.getElementById('quoteCategory');

  // Fade out
  quoteText.style.opacity = '0';
  quoteText.style.transform = 'translateY(10px)';
  quoteAuthor.style.opacity = '0';

  setTimeout(() => {
    currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
    const quote = quotes[currentQuoteIndex];

    quoteText.textContent = quote.text;
    quoteAuthor.textContent = quote.author;
    quoteCategory.textContent = quote.category;
    updateDots(currentQuoteIndex);

    // Fade in
    quoteText.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    quoteText.style.opacity = '1';
    quoteText.style.transform = 'translateY(0)';
    quoteAuthor.style.opacity = '1';
    quoteAuthor.style.transition = 'opacity 0.5s ease 0.15s';
  }, 300);
}

// Auto-cycle quotes
setInterval(generateQuote, 8000);

// Dot click
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    currentQuoteIndex = i - 1;
    generateQuote();
  });
});

// ============================================================
// 5. MINI QUIZ
// ============================================================

const quizData = [
  {
    question: "Falsafaning vatani — qaysi mamlakatda paydo bo'lgan?",
    options: [
      "Qadimgi Misr",
      "Qadimgi Yunoniston",
      "Qadimgi Hindiston",
      "Qadimgi Xitoy"
    ],
    correct: 1,
    explanation: "Falsafa miloddan avvalgi VI asrda Qadimgi Yunonistonda — Milet shahri atrofida paydo bo'lgan."
  },
  {
    question: "\"Cogito, ergo sum\" — \"Men fikrlayman, demak men mavjudman\" iborasini kim aytgan?",
    options: [
      "Immanuil Kant",
      "Aristotel",
      "Rene Dekart",
      "Friedrich Nitsshe"
    ],
    correct: 2,
    explanation: "Bu mashhur ibora fransuz faylasufi Rene Dekartga (1596-1650) tegishli bo'lib, u o'zining \"Mulohazalar\" asarida yozgan."
  },
  {
    question: "Qaysi faylasuf Iskandar Zulqarnaynning shaxsiy ustozi bo'lgan?",
    options: [
      "Sokrat",
      "Platon",
      "Aristotel",
      "Geraklit"
    ],
    correct: 2,
    explanation: "Aristotel 13 yoshlik shahzoda Iskandardan falsafa, siyosat, adabiyot va tabiatni o'rgatgan."
  },
  {
    question: "\"Falsafa\" so'zi qaysi tildan olingan va nima ma'noni anglatadi?",
    options: [
      "Lotincha — aqliy faoliyat",
      "Arabcha — ilm",
      "Yunoncha — donishmandlikni sevish",
      "Fors tilida — bilim"
    ],
    correct: 2,
    explanation: "\"Falsafa\" yunoncha \"philosophia\" dan: \"philos\" — sevuvchi, \"sophia\" — donolik. Birinchi bu terminni Pifagor ishlatgan."
  },
  {
    question: "Quyidagi qaysi faylasuf hech qachon kitob yozmagan?",
    options: [
      "Platon",
      "Aristotel",
      "Sokrat",
      "Kant"
    ],
    correct: 2,
    explanation: "Sokrat umri davomida birorta ham kitob yozmagan. Uning g'oyalari shogirdi Platon tomonidan dialoglar orqali yozib qoldirilgan."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function startQuiz() {
  document.getElementById('quizStart').style.display = 'none';
  document.getElementById('quizQuestions').style.display = 'block';
  document.getElementById('totalQ').textContent = quizData.length;
  currentQuestion = 0;
  score = 0;
  answered = false;
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  const q = quizData[currentQuestion];
  document.getElementById('questionText').textContent = q.question;
  document.getElementById('currentQ').textContent = currentQuestion + 1;
  document.getElementById('liveScore').textContent = score;

  // Progress bar
  const progress = ((currentQuestion) / quizData.length) * 100;
  document.getElementById('progressFill').style.width = progress + '%';

  const optionsContainer = document.getElementById('quizOptions');
  optionsContainer.innerHTML = '';

  const letters = ['A', 'B', 'C', 'D'];

  q.options.forEach((option, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `
      <span class="quiz-option-letter">${letters[i]}</span>
      <span>${option}</span>
    `;
    btn.addEventListener('click', () => selectAnswer(i, btn, q.correct));
    optionsContainer.appendChild(btn);
  });

  document.getElementById('nextBtn').style.display = 'none';

  // Animate question in
  const questionEl = document.getElementById('questionText');
  questionEl.style.opacity = '0';
  questionEl.style.transform = 'translateY(10px)';
  setTimeout(() => {
    questionEl.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    questionEl.style.opacity = '1';
    questionEl.style.transform = 'translateY(0)';
  }, 50);
}

function selectAnswer(selectedIndex, clickedBtn, correctIndex) {
  if (answered) return;
  answered = true;

  const options = document.querySelectorAll('.quiz-option');

  options.forEach((opt, i) => {
    opt.style.pointerEvents = 'none';
    if (i === correctIndex) {
      opt.classList.add('correct');
    } else if (i === selectedIndex) {
      opt.classList.add('wrong');
    }
  });

  if (selectedIndex === correctIndex) {
    score++;
    document.getElementById('liveScore').textContent = score;

    // Celebration micro-animation
    clickedBtn.style.transform = 'scale(1.02)';
    setTimeout(() => { clickedBtn.style.transform = 'scale(1)'; }, 300);
  }

  document.getElementById('nextBtn').style.display = 'inline-flex';
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('quizQuestions').style.display = 'none';
  const resultEl = document.getElementById('quizResult');
  resultEl.style.display = 'block';

  document.getElementById('finalScore').textContent = score;

  // Score circle animation
  const circle = document.getElementById('scoreCircle');
  const circumference = 314;
  const percentage = score / quizData.length;
  const offset = circumference - (percentage * circumference);

  setTimeout(() => {
    circle.style.stroke = 'url(#scoreGrad)';
    circle.style.strokeDashoffset = offset;
  }, 200);

  // Result messages
  let emoji, title, message;

  if (score === 5) {
    emoji = '🏆';
    title = 'Mukammal natija!';
    message = 'Ajoyib! Siz falsafani mukammal bilasiz. Haqiqiy faylasuf!';
  } else if (score === 4) {
    emoji = '🌟';
    title = 'A\'lo natija!';
    message = 'Juda yaxshi! Siz falsafani yaxshi bilasiz.';
  } else if (score === 3) {
    emoji = '👍';
    title = 'Yaxshi natija!';
    message = 'Yaxshi! Biroz ko\'proq o\'rganib, mukammal natijalarga erishing.';
  } else if (score === 2) {
    emoji = '📚';
    title = 'Maqbul natija';
    message = 'Yana o\'qishni davom eting. Falsafa sabr talab etadi!';
  } else {
    emoji = '🎯';
    title = 'Boshlang\'ich daraja';
    message = 'Xavotir olmang! Har buyuk faylasuf ham shundan boshlagan.';
  }

  document.getElementById('resultEmoji').textContent = emoji;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultMessage').textContent = message;

  // Add gradient definition to SVG
  const svg = document.querySelector('.circle-svg');
  if (!document.getElementById('scoreGrad')) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `
      <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#2563EB;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#7C3AED;stop-opacity:1" />
      </linearGradient>
    `;
    svg.insertBefore(defs, svg.firstChild);
  }
}

function resetQuiz() {
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizStart').style.display = 'block';
  currentQuestion = 0;
  score = 0;
  answered = false;
  document.getElementById('progressFill').style.width = '0%';
}

// ============================================================
// 6. CONTACT FORM
// ============================================================

function submitForm(e) {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');

  // Loading state
  btn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite">
      <path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </svg>
    Yuborilmoqda...
  `;
  btn.disabled = true;
  btn.style.opacity = '0.8';

  // Add spin animation
  const style = document.createElement('style');
  style.textContent = '@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }';
  document.head.appendChild(style);

  setTimeout(() => {
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
      </svg>
      Xabar yuborish
    `;
    btn.disabled = false;
    btn.style.opacity = '1';

    success.classList.add('visible');
    document.getElementById('contactForm').reset();

    setTimeout(() => {
      success.classList.remove('visible');
    }, 6000);
  }, 2000);
}

// ============================================================
// 7. SMOOTH ACTIVE NAV LINK (Scroll Spy)
// ============================================================

const sections = document.querySelectorAll('section[id]');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.nav-link').forEach(link => {
        link.style.color = '';
        link.style.background = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--primary)';
          link.style.background = 'var(--primary-light)';
        }
      });
    }
  });
}, {
  threshold: 0.3,
  rootMargin: '-80px 0px -50% 0px'
});

sections.forEach(section => spyObserver.observe(section));

// ============================================================
// 8. HERO PARALLAX (Subtle)
// ============================================================

const heroShapes = document.querySelectorAll('.shape');

window.addEventListener('mousemove', (e) => {
  const { clientX, clientY } = e;
  const { innerWidth, innerHeight } = window;

  const xRatio = (clientX / innerWidth - 0.5) * 2;
  const yRatio = (clientY / innerHeight - 0.5) * 2;

  heroShapes.forEach((shape, index) => {
    const intensity = (index + 1) * 4;
    const x = xRatio * intensity;
    const y = yRatio * intensity;
    shape.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// ============================================================
// 9. TIMELINE INTERACTIONS
// ============================================================

const timelineItems = document.querySelectorAll('.timeline-item');

timelineItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    timelineItems.forEach(other => {
      if (other !== item) {
        other.style.opacity = '0.6';
      }
    });
  });

  item.addEventListener('mouseleave', () => {
    timelineItems.forEach(other => {
      other.style.opacity = '1';
    });
  });
});

// ============================================================
// 10. THINKER CARDS — Tilt Effect
// ============================================================

const thinkerCards = document.querySelectorAll('.thinker-card');

thinkerCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    card.style.transform = `translateY(-8px) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

// ============================================================
// 11. BRANCH CARDS — Floating Icons
// ============================================================

const branchCards = document.querySelectorAll('.branch-card');

branchCards.forEach((card, index) => {
  card.style.setProperty('--delay', `${index * 0.1}s`);
});

// ============================================================
// 12. FACTS CARDS — Stagger Animation
// ============================================================

const factCards = document.querySelectorAll('.fact-card');

factCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.08}s`;
});

// ============================================================
// 13. NUMBER TYPING EFFECT FOR HERO STATS
// ============================================================

function animateHeroStats() {
  const heroStats = document.querySelectorAll('.hero-stat-num');
  const targets = [2500, 100, 20];
  const suffixes = ['+', '+', '+'];

  heroStats.forEach((el, index) => {
    let start = 0;
    const target = targets[index];
    const suffix = suffixes[index];
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = current.toLocaleString('uz') + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    setTimeout(() => requestAnimationFrame(update), index * 200);
  });
}

// Trigger hero stats animation on load
window.addEventListener('load', () => {
  setTimeout(animateHeroStats, 800);
});

// ============================================================
// 14. SMOOTH SCROLL BEHAVIOR FOR ALL ANCHOR LINKS
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================================
// 15. BRANCH CARDS — Color CSS Variable Fix
// ============================================================

const branchColors = ['#2563EB', '#7C3AED', '#0EA5E9', '#F59E0B', '#EC4899', '#10B981'];

document.querySelectorAll('.branch-icon-wrap').forEach((el, index) => {
  const color = branchColors[index] || '#2563EB';
  // Convert hex to rgba for background
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  el.style.background = `rgba(${r},${g},${b},0.1)`;
  el.style.color = color;

  // Hover fix via event
  const card = el.closest('.branch-card');
  if (card) {
    card.addEventListener('mouseenter', () => {
      el.style.background = `rgba(${r},${g},${b},0.2)`;
    });
    card.addEventListener('mouseleave', () => {
      el.style.background = `rgba(${r},${g},${b},0.1)`;
    });
  }
});

// ============================================================
// 16. PAGE LOAD ANIMATION
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Add loaded class after short delay
  setTimeout(() => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
  }, 100);
});

// ============================================================
// 17. INTERSECTION OBSERVER — Facts Section Reveal
// ============================================================

const factObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.fact-card');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('visible');
        }, index * 100);
      });
      factObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const factsSection = document.querySelector('.facts-grid');
if (factsSection) factObserver.observe(factsSection);

// ============================================================
// 18. BACKGROUND PARTICLE SYSTEM (Lightweight)
// ============================================================

function createParticle() {
  const hero = document.querySelector('.hero-bg-shapes');
  if (!hero) return;

  const particle = document.createElement('div');
  particle.style.cssText = `
    position: absolute;
    width: ${Math.random() * 4 + 2}px;
    height: ${Math.random() * 4 + 2}px;
    background: ${Math.random() > 0.5 ? 'rgba(37,99,235,0.3)' : 'rgba(124,58,237,0.3)'};
    border-radius: 50%;
    left: ${Math.random() * 100}%;
    top: ${Math.random() * 100}%;
    pointer-events: none;
    animation: particleFloat ${Math.random() * 10 + 8}s linear infinite;
    animation-delay: ${Math.random() * 5}s;
  `;

  hero.appendChild(particle);

  setTimeout(() => particle.remove(), 20000);
}

// Particle animation CSS
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleFloat {
    0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
    10% { opacity: 0.6; }
    90% { opacity: 0.3; }
    100% { transform: translateY(-100px) translateX(${Math.random() * 50 - 25}px) scale(0.5); opacity: 0; }
  }
`;
document.head.appendChild(particleStyle);

// Create particles periodically
setInterval(createParticle, 2000);

// Initial particles
for (let i = 0; i < 8; i++) {
  setTimeout(createParticle, i * 300);
}

// ============================================================
// 19. STATS SECTION HOVER RIPPLE
// ============================================================

document.querySelectorAll('.stat-card').forEach(card => {
  card.addEventListener('click', function (e) {
    const ripple = document.createElement('div');
    const rect = this.getBoundingClientRect();

    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(37,99,235,0.15);
      width: 10px;
      height: 10px;
      left: ${e.clientX - rect.left - 5}px;
      top: ${e.clientY - rect.top - 5}px;
      animation: rippleEffect 0.6s ease-out forwards;
      pointer-events: none;
    `;

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleEffect {
    to { transform: scale(20); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// ============================================================
// 20. KEYBOARD NAVIGATION SUPPORT
// ============================================================

document.addEventListener('keydown', (e) => {
  // Escape key closes mobile menu
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  }
});

// ============================================================
// CONSOLE EASTER EGG
// ============================================================

console.log(
  '%cΦ PHILOSOPHIA',
  'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #2563EB, #7C3AED); -webkit-background-clip: text; -webkit-text-fill-color: transparent; padding: 10px;'
);
console.log('%cFalsafa — Donishmandlikni Sevish San\'ati', 'font-size: 14px; color: #64748B;');
console.log('%c© 2025 O\'zbekiston Universiteti · Falsafa Kursi', 'font-size: 12px; color: #94A3B8;');
