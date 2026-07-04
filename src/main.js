import './style.css'
import { initHero3D } from './hero3d.js'
import {
  initAnimations,
  initPreloader,
  initTiltCards,
  initCursorGlow,
  initMobileNav,
  initContactForm,
  initSmoothScroll,
} from './animations.js'

function init() {
  const canvas = document.getElementById('hero-canvas')
  if (canvas) {
    initHero3D(canvas)
  }

  initPreloader(() => {
    initAnimations()
  })

  initTiltCards()
  initCursorGlow()
  initMobileNav()
  initContactForm()
  initSmoothScroll()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
