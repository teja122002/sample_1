import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initAnimations() {
  // Nav scroll effect
  const nav = document.getElementById('nav')
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      nav.classList.toggle('nav-scrolled', self.scroll() > 80)
    },
  })

  // Hero reveals
  gsap.from('.hero-eyebrow', {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: 2.2,
    ease: 'power3.out',
  })

  gsap.from('.hero-line', {
    y: 120,
    opacity: 0,
    duration: 1.2,
    delay: 2.3,
    ease: 'power4.out',
  })

  gsap.from('.hero-tagline .tag-word', {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    delay: 2.5,
    ease: 'power3.out',
  })

  gsap.from('.hero-desc', {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: 2.8,
    ease: 'power3.out',
  })

  gsap.from('.hero-actions', {
    y: 30,
    opacity: 0,
    duration: 1,
    delay: 3,
    ease: 'power3.out',
  })

  gsap.from('.hero-scroll', {
    opacity: 0,
    duration: 1,
    delay: 3.3,
    ease: 'power2.out',
  })

  // Scroll-triggered reveals
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    if (el.closest('.hero')) return

    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      y: 40,
      filter: 'blur(8px)',
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
    })
  })

  // Pillar rows stagger
  gsap.from('.pillar-row', {
    scrollTrigger: {
      trigger: '.pillars-list',
      start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power3.out',
  })

  // Service cards
  gsap.from('.service-card-new', {
    scrollTrigger: {
      trigger: '.services-grid-new',
      start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.07,
    ease: 'power3.out',
  })

  // Process wave
  gsap.from('.process-wave-outer', {
    scrollTrigger: {
      trigger: '.process-wave-outer',
      start: 'top 85%',
    },
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
  })

  gsap.from('.wave-milestone', {
    scrollTrigger: {
      trigger: '.process-wave-outer',
      start: 'top 80%',
    },
    scale: 0,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: 'back.out(2)',
    transformOrigin: 'center center',
  })

  // Counter animation
  gsap.utils.toArray('.stat-num[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count, 10)
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          innerText: target,
          duration: 2,
          snap: { innerText: 1 },
          ease: 'power2.out',
        })
      },
    })
  })

  // CTA banner parallax
  gsap.to('.cta-inner', {
    scrollTrigger: {
      trigger: '.cta-banner',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    },
    y: -30,
  })

  // Marquee is CSS-driven
  
  // Luxury upgrades
  initScrollProgress()
  initMagneticButtons()
}

export function initPreloader(onComplete) {
  const preloader = document.getElementById('preloader')
  const progress = preloader.querySelector('.preloader-progress')

  // Set initial path offsets for the stroke drawing animation
  gsap.set('.preloader-logo-svg path', {
    strokeDasharray: 1200,
    strokeDashoffset: 1200,
    fillOpacity: 0
  })

  const tl = gsap.timeline({
    onComplete: () => {
      preloader.classList.add('preloader-done')
      document.body.classList.add('loaded')
      setTimeout(() => {
        preloader.remove()
        onComplete?.()
      }, 1100)
    },
  })

  tl.to(progress, { width: '100%', duration: 2.2, ease: 'power2.inOut' })
    .to('.preloader-logo-svg path', {
      strokeDashoffset: 0,
      duration: 2.2,
      stagger: 0.12,
      ease: 'power2.inOut'
    }, 0)
    .to('.preloader-logo-svg path', {
      fillOpacity: 1,
      strokeWidth: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.8')
    .to('.preloader-tag', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.6')
    .to(preloader, {
      yPercent: -100,
      duration: 1.0,
      ease: 'power4.inOut'
    })
}

export function initTiltCards() {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      gsap.to(card, {
        rotateY: x * 12,
        rotateX: -y * 12,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 800,
      })
    })

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'power2.out',
      })
    })
  })
}

export function initCursorGlow() {
  const glow = document.querySelector('.cursor-glow')
  const cursor = document.querySelector('.custom-cursor')
  if (window.matchMedia('(pointer: coarse)').matches) return

  let x = 0, y = 0
  let glowX = 0, glowY = 0
  let cursorX = 0, cursorY = 0

  document.addEventListener('mousemove', (e) => {
    x = e.clientX
    y = e.clientY
  })

  function update() {
    // Glow follows slowly
    glowX += (x - glowX) * 0.06
    glowY += (y - glowY) * 0.06
    if (glow) {
      glow.style.transform = `translate(${glowX - 250}px, ${glowY - 250}px)`
    }

    // Custom cursor follows faster
    cursorX += (x - cursorX) * 0.18
    cursorY += (y - cursorY) * 0.18
    if (cursor) {
      cursor.style.left = `${cursorX}px`
      cursor.style.top = `${cursorY}px`
    }

    requestAnimationFrame(update)
  }
  update()

  // Hover state for interactive items
  const linkElements = document.querySelectorAll('a, button, select, input, textarea, [data-tilt], .pillar-row')
  linkElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-link')
    })
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-link')
    })
  })
}

export function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle')
  const menu = document.getElementById('mobile-menu')

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open')
    toggle.classList.toggle('open', open)
    toggle.setAttribute('aria-expanded', open)
    menu.setAttribute('aria-hidden', !open)
    document.body.classList.toggle('menu-open', open)
  })

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open')
      toggle.classList.remove('open')
      toggle.setAttribute('aria-expanded', 'false')
      menu.setAttribute('aria-hidden', 'true')
      document.body.classList.remove('menu-open')
    })
  })
}

export function initContactForm() {
  const form = document.getElementById('contact-form')
  const success = document.getElementById('form-success')

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    gsap.fromTo(
      success,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        onStart: () => {
          success.hidden = false
        },
      }
    )
    form.reset()
    setTimeout(() => {
      success.hidden = true
    }, 5000)
  })
}

export function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href')
      if (href === '#') return
      const target = document.querySelector(href)
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  })
}

function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress-bar')
  if (!progressBar) return
  
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const scrolled = (window.scrollY / docHeight) * 100
    progressBar.style.width = scrolled + '%'
  })
}

function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return
  
  // Select main luxury interactive buttons
  const magneticElements = document.querySelectorAll('.nav-cta, .hero-actions .btn, .footer-logo, .nav-logo')
  
  magneticElements.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - (rect.left + rect.width / 2)
      const y = e.clientY - (rect.top + rect.height / 2)
      
      gsap.to(el, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: 'power2.out'
      })
    })
    
    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1.1, 0.4)'
      })
    })
  })
}
