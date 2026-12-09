/* /zone interactivity: menu, scroll spy, map markers, modals, honest "soon" states. */
(() => {
  'use strict'

  const zone = document.getElementById('zone')
  if (zone === null) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const header = document.getElementById('siteHeader')
  const menuToggle = document.getElementById('menuToggle')
  const mobileMenu = document.getElementById('mobileMenu')
  const live = document.getElementById('liveStatus')
  const toast = document.getElementById('toast')

  /* ------------------------------------------------------------ header */

  const setHeaderState = () => {
    if (header !== null) header.classList.toggle('is-scrolled', window.scrollY > 8)
  }
  window.addEventListener('scroll', setHeaderState, { passive: true })
  setHeaderState()

  const isMenuOpen = () => menuToggle !== null && menuToggle.getAttribute('aria-expanded') === 'true'

  const setMenu = (open, returnFocus = false) => {
    if (menuToggle === null || mobileMenu === null) return
    menuToggle.setAttribute('aria-expanded', String(open))
    menuToggle.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню')
    if (open) {
      mobileMenu.hidden = false
      mobileMenu.classList.add('is-open')
    } else {
      mobileMenu.classList.remove('is-open')
      mobileMenu.hidden = true
      if (returnFocus) menuToggle.focus()
    }
  }

  menuToggle?.addEventListener('click', () => setMenu(!isMenuOpen()))
  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false))
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) setMenu(false, true)
  })
  document.addEventListener('click', (event) => {
    if (!isMenuOpen()) return
    if (header !== null && !header.contains(event.target)) setMenu(false)
  })
  window.addEventListener('resize', () => {
    if (window.innerWidth > 920 && isMenuOpen()) setMenu(false)
  })

  /* --------------------------------------------------------- scroll spy */

  const navLinks = [...document.querySelectorAll('.nav-link')]
  const sections = [...document.querySelectorAll('main section[id]')]
  const setActive = (id) => {
    for (const link of navLinks) {
      const active = link.getAttribute('href') === `#${id}`
      link.classList.toggle('is-active', active)
      if (active) link.setAttribute('aria-current', 'page')
      else link.removeAttribute('aria-current')
    }
  }
  if ('IntersectionObserver' in window && sections.length > 0) {
    const spy = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible !== undefined) setActive(visible.target.id)
    }, { rootMargin: '-38% 0px -54% 0px', threshold: [0, 0.15, 0.4] })
    sections.forEach((section) => spy.observe(section))
  }

  /* ------------------------------------------------------------ modals */

  const modal = document.getElementById('zoneModal')
  const modalTitle = document.getElementById('modalTitle')
  const modalKicker = document.getElementById('modalKicker')
  const modalText = document.getElementById('modalText')
  const modalClose = document.getElementById('modalClose')
  const modalAction = document.getElementById('modalAction')
  let modalTrigger = null

  const copy = {
    trailer: {
      kicker: 'Незабаром',
      title: 'Трейлер ще в підготовці',
      text: 'Команда проєкту завершує монтаж трейлера. Поверніться незабаром — або напишіть нам, щоб дізнатися про прем’єру.',
    },
    project: {
      kicker: 'Про проєкт',
      title: 'Більше про проєкт',
      text: '«Зона (не)повернення» — це інтерактивний мультимедійний архів, створений для збереження та фіксації особистих свідчень цивільного населення про досвід життя в окупації. Повна версія сторінки про проєкт з’явиться незабаром.',
    },
    author: {
      kicker: 'Про авторку',
      title: 'Даяна Іванова',
      text: 'Авторка проєкту, магістрантка освітньої програми «Імпакт-журналістика» ННІ журналістики КНУ імені Тараса Шевченка. Розширена біографія та портфоліо з’являться незабаром.',
    },
    'all-stories': {
      kicker: 'Незабаром',
      title: 'Усі історії',
      text: 'Зараз на сайті — три анонси. Повний каталог історій з’явиться після завершення збору та перевірки матеріалів.',
    },
    'story-olena': {
      kicker: 'Незабаром',
      title: 'Історія Олени',
      text: 'Відеоісторія з Херсона готується до публікації. Додамо її разом із повним текстом, субтитрами та описами.',
    },
    'story-serhii': {
      kicker: 'Незабаром',
      title: 'Історія Сергія',
      text: 'Фотоматеріал із Миколаєва готується до публікації. Додамо його разом із текстом історії та контекстом подій.',
    },
    'story-hanna': {
      kicker: 'Незабаром',
      title: 'Історія Ганни',
      text: 'Текстова історія з Луганська готується до публікації. Додамо її після перевірки фактів і згоди респондентки.',
    },
  }

  const openModal = (key, trigger) => {
    const data = copy[key]
    if (data === undefined || modal === null) return
    modalTrigger = trigger ?? document.activeElement
    if (modalTitle !== null) modalTitle.textContent = data.title
    if (modalKicker !== null) modalKicker.textContent = data.kicker
    if (modalText !== null) modalText.textContent = data.text
    if (typeof modal.showModal === 'function') {
      if (!modal.open) modal.showModal()
    } else {
      modal.setAttribute('open', '')
    }
    document.body.style.overflow = 'hidden'
    modalClose?.focus()
  }

  const closeModal = () => {
    if (modal === null) return
    if (typeof modal.close === 'function' && modal.open) modal.close()
    else modal.removeAttribute('open')
  }

  if (modal !== null) {
    modalClose?.addEventListener('click', closeModal)
    modalAction?.addEventListener('click', closeModal)
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal()
    })
    modal.addEventListener('close', () => {
      document.body.style.overflow = ''
      if (modalTrigger instanceof HTMLElement) modalTrigger.focus({ preventScroll: true })
      modalTrigger = null
    })
  }

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger.dataset.modal, trigger))
  })

  /* -------------------------------------------------------------- toast */

  let toastTimer = 0
  const showToast = (message) => {
    if (toast === null) return
    window.clearTimeout(toastTimer)
    toast.textContent = message
    toast.hidden = false
    requestAnimationFrame(() => toast.classList.add('is-visible'))
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible')
      window.setTimeout(() => { toast.hidden = true }, 240)
    }, 2600)
  }

  document.querySelectorAll('[data-soon]').forEach((button) => {
    button.addEventListener('click', () => showToast(`${button.dataset.soon} — незабаром`))
  })

  /* --------------------------------------------------------- share story */

  document.querySelectorAll('[data-share]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault()
      setMenu(false)
      const contact = document.getElementById('contact')
      if (contact === null) return
      contact.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })
      contact.classList.add('is-target')
      window.setTimeout(() => contact.classList.remove('is-target'), 1700)
      window.setTimeout(() => {
        const mail = document.querySelector('.contact-mail')
        if (mail instanceof HTMLElement) mail.focus({ preventScroll: true })
      }, reduceMotion ? 60 : 650)
    })
  })

  /* -------------------------------------------------------------- markers */

  const markers = [...document.querySelectorAll('.map-marker')]
  const highlightStory = (marker) => {
    const key = marker.dataset.story
    const card = document.getElementById(`story-${key}`)
    markers.forEach((item) => item.classList.toggle('is-active', item === marker))
    document.querySelectorAll('.story-card').forEach((item) => {
      item.classList.toggle('is-highlighted', item === card)
    })
    if (card === null) return
    card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })
    window.setTimeout(() => card.focus({ preventScroll: true }), reduceMotion ? 0 : 420)
    if (live !== null) {
      const label = marker.querySelector('.map-label')?.textContent ?? ''
      live.textContent = `Показано історію: ${label}`
    }
  }

  markers.forEach((marker) => {
    // Маркери, що вже ведуть на сторінку історії, лишаємо навігації.
    if (marker.tagName === 'A') return
    // Історії, які ще опрацьовуються, показують лише підказку «незабаром».
    if (marker.classList.contains('marker-pending')) return
    marker.addEventListener('click', () => highlightStory(marker))
  })

  /* ------------------------------------------------------------ initial */

  setActive('top')
  if (window.location.hash === '#contact' || window.location.hash === '#author') {
    window.setTimeout(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'auto', block: 'start' })
    }, 0)
  }
})()
