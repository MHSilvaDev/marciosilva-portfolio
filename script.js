// ============================================
// ANO DINÂMICO NO RODAPÉ
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// PRELOADER
// ============================================
const preloader = document.getElementById('preloader');
const preloaderCount = document.getElementById('preloaderCount');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

(function runPreloader() {
  if (prefersReducedMotion) {
    preloader.classList.add('is-hidden');
    return;
  }
  let progress = 0;
  const duration = 900; // ms
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    progress = Math.min(100, Math.round((elapsed / duration) * 100));
    preloaderCount.textContent = `${progress}%`;
    if (progress < 100) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => preloader.classList.add('is-hidden'), 200);
      startHeroAnimation();
    }
  }
  requestAnimationFrame(tick);
})();

// ============================================
// NAV — MUDA APARÊNCIA AO ROLAR
// ============================================
const nav = document.getElementById('nav');
function handleNavScroll() {
  nav.classList.toggle('is-scrolled', window.scrollY > 20);
}
handleNavScroll();
window.addEventListener('scroll', handleNavScroll, { passive: true });

// ============================================
// NAV MOBILE
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
  navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu');
  });
});

// ============================================
// NAV — SCROLL SPY (destaca o link da seção visível)
// ============================================
(function initScrollSpy() {
  const links = document.querySelectorAll('.nav__links a[href^="#"]');
  if (!links.length) return;

  const sections = Array.from(links)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!sections.length) return;

  // observa uma faixa fina perto do centro da tela — a seção que cruza essa faixa é a "ativa"
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
        if (!activeLink) return;
        links.forEach((link) => link.classList.remove('is-active'));
        activeLink.classList.add('is-active');
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  sections.forEach((section) => spyObserver.observe(section));
})();

// ============================================
// HERO — VISUAL ANIMADO (starfield sutil, cobre a hero inteira)
// ============================================
(function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const wrapper = canvas.parentElement;

  let width, height, dpr;
  let animationFrame;
  let stars = [];

  const STAR_RGB = '176, 141, 87'; // --bronze
  const MIN_STARS = 120;
  const MAX_STARS = 200;
  const AREA_PER_STAR = 6000; // px² por estrela — controla a densidade (menor área = menos estrelas no mobile)

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function buildStars() {
    const count = Math.round(
      Math.min(MAX_STARS, Math.max(MIN_STARS, (width * height) / AREA_PER_STAR))
    );
    stars = Array.from({ length: count }, () => {
      const minAlpha = randomBetween(0.1, 0.3);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: randomBetween(0.5, 2),
        minAlpha,
        maxAlpha: minAlpha + randomBetween(0.3, 0.6),
        phase: Math.random() * Math.PI * 2, // fase própria — evita cintilar tudo junto
        speed: randomBetween(0.4, 0.9), // rad/s, cada estrela pulsa num ritmo levemente diferente
      };
    });
  }

  function drawStar(star, alpha) {
    ctx.beginPath();
    ctx.fillStyle = `rgba(${STAR_RGB}, ${alpha})`;
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // posição fixa, só a opacidade pulsa — mantém o fundo calmo e não compete com o texto
  function render(t) {
    ctx.clearRect(0, 0, width, height);
    stars.forEach((star) => {
      const wave = 0.5 + 0.5 * Math.sin(t * star.speed + star.phase);
      drawStar(star, star.minAlpha + (star.maxAlpha - star.minAlpha) * wave);
    });
  }

  function drawStaticFrame() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach((star) => drawStar(star, (star.minAlpha + star.maxAlpha) / 2));
  }

  function tick(now) {
    render(now / 1000);
    animationFrame = requestAnimationFrame(tick);
  }

  function startAnimation() {
    animationFrame = requestAnimationFrame(tick);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = wrapper.clientWidth;
    height = wrapper.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildStars();
  }

  resize();

  if (prefersReducedMotion) {
    drawStaticFrame();
  } else {
    startAnimation();
  }

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      cancelAnimationFrame(animationFrame);
      resize();
      if (prefersReducedMotion) {
        drawStaticFrame();
      } else {
        startAnimation();
      }
    }, 200);
  });

  // pausa a animação quando o hero sai da tela (economiza CPU/bateria)
  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          cancelAnimationFrame(animationFrame);
        } else if (!prefersReducedMotion) {
          startAnimation();
        }
      });
    },
    { threshold: 0 }
  );
  heroObserver.observe(wrapper);
})();

// ============================================
// HERO — ENTRADA (roda após preloader sumir)
// ============================================
function startHeroAnimation() {
  if (typeof gsap === 'undefined') return;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to('.hero__badge', { opacity: 1, y: 0, duration: 0.6 }, 0.1)
    .from('.hero__title', { opacity: 0, y: 24, duration: 0.9 }, 0.2)
    .to('.hero__subtitle', { opacity: 1, duration: 0.7 }, 0.55)
    .to('.hero__actions', { opacity: 1, duration: 0.7 }, 0.7);
}

// Fallback: se GSAP não carregar (ex: bloqueio de rede), garante que tudo fica visível
window.addEventListener('load', () => {
  setTimeout(() => {
    if (typeof gsap === 'undefined') {
      document.querySelectorAll('.hero__badge, .hero__subtitle, .hero__actions, .reveal-up')
        .forEach((el) => { el.style.opacity = 1; el.style.transform = 'none'; });
      preloader.classList.add('is-hidden');
    }
  }, 1500);
});

// ============================================
// SCROLL REVEALS (GSAP + ScrollTrigger)
// ============================================
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll('.reveal-up').forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => el.classList.add('is-visible'),
      once: true,
    });
  });

  // Stagger extra para grids (cards, steps e a barrinha de progresso de cada step) —
  // pequenos atrasos sequenciais. A barra reaproveita a mesma classe/gatilho is-visible
  // do .step (reveal-up já cuida do ScrollTrigger); só precisa do seu próprio delay
  // pra preencher em sequência em vez de todas de uma vez
  ['.cards .card', '.steps .step', '.steps .step__bar'].forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.1}s`;
    });
  });
}

// ============================================
// CONTADOR DE STATS (dispara quando entra na tela)
// ============================================
const statEls = document.querySelectorAll('.stat__number');

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
statEls.forEach((el) => statObserver.observe(el));

// ============================================
// CARD "EDITOR DE CÓDIGO" + TERMINAL (Sobre) — efeito de digitação em sequência
// ============================================
(function initAboutEditor() {
  const panel = document.querySelector('.sobre__panel');
  if (!panel) return;

  // digita as linhas de um bloco (editor ou terminal) e devolve a duração total,
  // pra quem chamou poder encadear o próximo bloco depois que esse termina
  function typeBlock(root, lineSelector, delayStep, onDone) {
    const lines = root.querySelectorAll(lineSelector);
    const cursor = root.querySelector('.editor__cursor');
    if (!lines.length) {
      if (onDone) onDone();
      return;
    }

    if (prefersReducedMotion) {
      lines.forEach((line) => line.classList.add('is-typed'));
      if (cursor) cursor.classList.add('is-blinking');
      if (onDone) onDone();
      return;
    }

    lines.forEach((line, i) => {
      setTimeout(() => {
        line.classList.add('is-typed');
        if (i === lines.length - 1) {
          if (cursor) cursor.classList.add('is-blinking');
          if (onDone) onDone();
        }
      }, i * delayStep);
    });
  }

  function runSequence() {
    const editor = document.getElementById('aboutEditor');
    const terminal = document.getElementById('aboutTerminal');

    const startTerminal = () => {
      if (!terminal) return;
      // pequena pausa depois que o editor termina, antes do terminal começar a "digitar"
      setTimeout(
        () => typeBlock(terminal, '.terminal__line', 260),
        prefersReducedMotion ? 0 : 500
      );
    };

    if (editor) {
      typeBlock(editor, '.editor__line', 220, startTerminal);
    } else {
      startTerminal();
    }
  }

  const panelObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runSequence();
          panelObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  panelObserver.observe(panel);
})();

// ============================================
// CARROSSEL CINEMATOGRÁFICO DE PROJETOS
// ============================================
(function initShowcase() {
  const slides = document.querySelectorAll('.showcase__slide');
  const dots = document.querySelectorAll('.showcase__dot');
  const prevBtn = document.getElementById('showcasePrev');
  const nextBtn = document.getElementById('showcaseNext');
  if (!slides.length) return;

  let current = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 5500;

  function goTo(index) {
    const nextIndex = (index + slides.length) % slides.length;
    slides[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    dots[current].setAttribute('aria-selected', 'false');

    current = nextIndex;

    slides[current].classList.add('is-active');
    dots[current].classList.add('is-active');
    dots[current].setAttribute('aria-selected', 'true');

    updateVideoPlayback();
  }

  // vídeo do card Aura Pen — só carrega/toca quando o carrossel está visível na tela
  // E esse é o slide ativo; pausa assim que qualquer uma das duas condições deixa de valer
  const videoSlide = document.querySelector('.showcase__slide[data-has-video]');
  const video = videoSlide ? videoSlide.querySelector('video') : null;
  let showcaseInViewport = false;
  let videoSourcesLoaded = false;

  function loadVideoSources() {
    if (!video || videoSourcesLoaded) return;
    video.querySelectorAll('source[data-src]').forEach((source) => {
      source.src = source.dataset.src;
    });
    video.load();
    videoSourcesLoaded = true;
  }

  function updateVideoPlayback() {
    if (!video || !videoSlide) return;
    const isActiveSlide = videoSlide.classList.contains('is-active');
    if (isActiveSlide && showcaseInViewport) {
      loadVideoSources();
      video.play().catch(() => {}); // navegador pode bloquear autoplay em certos casos — falha silenciosa, o poster continua visível
    } else {
      video.pause();
    }
  }

  if (video) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          showcaseInViewport = entry.isIntersecting;
          updateVideoPlayback();
        });
      },
      { threshold: 0.25 }
    );
    videoObserver.observe(document.getElementById('showcase'));
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAutoplay() {
    if (prefersReducedMotion) return;
    stopAutoplay();
    autoplayTimer = setInterval(next, AUTOPLAY_DELAY);
  }
  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  nextBtn.addEventListener('click', () => { next(); startAutoplay(); });
  prevBtn.addEventListener('click', () => { prev(); startAutoplay(); });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.target, 10));
      startAutoplay();
    });
  });

  const stage = document.querySelector('.showcase');
  stage.addEventListener('mouseenter', stopAutoplay);
  stage.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
})();

// ============================================
// FORMULÁRIO DE CONTATO (Formspree)
// ============================================
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('contactFeedback');
  if (!form || !feedback) return;

  const submitBtn = form.querySelector('.contact-form__submit');
  const submitLabel = submitBtn.textContent;

  // máscara de telefone BR: reformata a cada dígito digitado. Como não dá pra saber de
  // antemão se vai ser fixo (4+4) ou celular (5+4), assume 4+4 até bater 11 dígitos —
  // se o 11º dígito vier, reagrupa pra 5+4 (padrão aceito nos formulários BR)
  const phoneInput = document.getElementById('contactPhone');
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      const digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);
      const ddd = digits.slice(0, 2);
      const rest = digits.slice(2);
      let formatted = digits;
      if (digits.length > 2 && rest.length <= 4) {
        formatted = `(${ddd}) ${rest}`;
      } else if (digits.length > 2) {
        const splitAt = digits.length <= 10 ? 4 : 5;
        formatted = `(${ddd}) ${rest.slice(0, splitAt)}-${rest.slice(splitAt)}`;
      } else if (digits.length > 0) {
        formatted = `(${digits}`;
      }
      phoneInput.value = formatted;
    });
  }

  function showFeedback(type, message) {
    feedback.textContent = message;
    feedback.className = `contact-form__feedback is-visible contact-form__feedback--${type}`;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    feedback.className = 'contact-form__feedback';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        // some com o formulário e mostra a confirmação no lugar — mais claro que deixar
        // um form vazio com uma mensagem em cima, e evita reenvio acidental. usa
        // style.display (não o atributo hidden) porque .contact-form já tem
        // display:flex no CSS com a mesma especificidade de [hidden] — o atributo
        // sozinho não teria efeito
        form.style.display = 'none';
        showFeedback('success', 'Mensagem enviada! Respondo em breve.');
      } else {
        // mantém os campos preenchidos — a pessoa não deveria ter que digitar tudo de
        // novo só porque o envio falhou
        showFeedback('error', 'Algo deu errado, tenta de novo ou me chama direto no WhatsApp.');
      }
    } catch (err) {
      showFeedback('error', 'Algo deu errado, tenta de novo ou me chama direto no WhatsApp.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
    }
  });
})();
