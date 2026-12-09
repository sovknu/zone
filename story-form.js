const RAIONS = {
  "АР Крим": [
    "Бахчисарайський район",
    "Білогірський район",
    "Джанкойський район",
    "Євпаторійський район",
    "Керченський район",
    "Курманський район",
    "Перекопський район",
    "Сімферопольський район",
    "Феодосійський район",
    "Ялтинський район"
  ],
  "Вінницька": [
    "Вінницький район",
    "Гайсинський район",
    "Жмеринський район",
    "Могилів-Подільський район",
    "Тульчинський район",
    "Хмільницький район"
  ],
  "Волинська": [
    "Володимирський район",
    "Камінь-Каширський район",
    "Ковельський район",
    "Луцький район"
  ],
  "Дніпропетровська": [
    "Дніпровський район",
    "Кам'янський район",
    "Криворізький район",
    "Нікопольський район",
    "Павлоградський район",
    "Самарівський район",
    "Синельниківський район"
  ],
  "Донецька": [
    "Бахмутський район",
    "Волноваський район",
    "Горлівський район",
    "Донецький район",
    "Кальміуський район",
    "Краматорський район",
    "Маріупольський район",
    "Покровський район"
  ],
  "Житомирська": [
    "Бердичівський район",
    "Житомирський район",
    "Звягельський район",
    "Коростенський район"
  ],
  "Закарпатська": [
    "Берегівський район",
    "Мукачівський район",
    "Рахівський район",
    "Тячівський район",
    "Ужгородський район",
    "Хустський район"
  ],
  "Запорізька": [
    "Бердянський район",
    "Василівський район",
    "Запорізький район",
    "Мелітопольський район",
    "Пологівський район"
  ],
  "Івано-Франківська": [
    "Верховинський район",
    "Івано-Франківський район",
    "Калуський район",
    "Коломийський район",
    "Косівський район",
    "Надвірнянський район"
  ],
  "Київська": [
    "Білоцерківський район",
    "Бориспільський район",
    "Броварський район",
    "Бучанський район",
    "Вишгородський район",
    "Обухівський район",
    "Фастівський район"
  ],
  "Кіровоградська": [
    "Голованівський район",
    "Кропивницький район",
    "Новоукраїнський район",
    "Олександрійський район"
  ],
  "Луганська": [
    "Алчевський район",
    "Довжанський район",
    "Луганський район",
    "Ровеньківський район",
    "Сватівський район",
    "Сіверськодонецький район",
    "Старобільський район",
    "Щастинський район"
  ],
  "Львівська": [
    "Дрогобицький район",
    "Золочівський район",
    "Львівський район",
    "Самбірський район",
    "Стрийський район",
    "Шептицький район",
    "Яворівський район"
  ],
  "Миколаївська": [
    "Баштанський район",
    "Вознесенський район",
    "Миколаївський район",
    "Первомайський район"
  ],
  "Одеська": [
    "Березівський район",
    "Білгород-Дністровський район",
    "Болградський район",
    "Ізмаїльський район",
    "Одеський район",
    "Подільський район",
    "Роздільнянський район"
  ],
  "Полтавська": [
    "Кременчуцький район",
    "Лубенський район",
    "Миргородський район",
    "Полтавський район"
  ],
  "Рівненська": [
    "Вараський район",
    "Дубенський район",
    "Рівненський район",
    "Сарненський район"
  ],
  "Сумська": [
    "Конотопський район",
    "Охтирський район",
    "Роменський район",
    "Сумський район",
    "Шосткинський район"
  ],
  "Тернопільська": [
    "Кременецький район",
    "Тернопільський район",
    "Чортківський район"
  ],
  "Харківська": [
    "Берестинський район",
    "Богодухівський район",
    "Ізюмський район",
    "Куп'янський район",
    "Лозівський район",
    "Харківський район",
    "Чугуївський район"
  ],
  "Херсонська": [
    "Бериславський район",
    "Генічеський район",
    "Каховський район",
    "Скадовський район",
    "Херсонський район"
  ],
  "Хмельницька": [
    "Кам'янець-Подільський район",
    "Хмельницький район",
    "Шепетівський район"
  ],
  "Черкаська": [
    "Звенигородський район",
    "Золотоніський район",
    "Уманський район",
    "Черкаський район"
  ],
  "Чернівецька": [
    "Вижницький район",
    "Дністровський район",
    "Чернівецький район"
  ],
  "Чернігівська": [
    "Корюківський район",
    "Ніжинський район",
    "Новгород-Сіверський район",
    "Прилуцький район",
    "Чернігівський район"
  ]
};

/* /zone/tell-story.html — збирання історій: підказки, валідація, файли. */
(() => {
  'use strict'

  const form = document.getElementById('storyForm')
  if (form === null) return

  const regionSelect = document.getElementById('fieldRegion')
  const raionSelect = document.getElementById('fieldRaion')
  const fileInput = document.getElementById('fieldFiles')
  const fileList = document.getElementById('fileList')
  const dropzone = document.getElementById('dropzone')
  const statusBox = document.getElementById('formStatus')
  const anonymous = document.getElementById('fieldAnonymous')
  const nameInput = document.getElementById('fieldName')
  const storyInput = document.getElementById('fieldStory')
  const counter = document.getElementById('storyCounter')

  const MAX_FILES = 5
  const MAX_FILE_BYTES = 25 * 1024 * 1024
  const MIN_STORY = 40
  const ALLOWED = /\.(docx?|pdf|rtf|txt|jpe?g|png|webp|heic|mp4|mov|m4v|mp3|m4a|wav)$/i

  const selected = []

  /* --------------------------------------------------------- locations */

  if (regionSelect !== null && raionSelect !== null) {
    const regions = Object.keys(RAIONS).sort((a, b) => a.localeCompare(b, 'uk'))
    for (const region of regions) {
      const option = document.createElement('option')
      option.value = region
      option.textContent = region
      regionSelect.append(option)
    }

    const fillRaions = () => {
      const region = regionSelect.value
      raionSelect.innerHTML = ''
      const placeholder = document.createElement('option')
      placeholder.value = ''
      placeholder.textContent = region === '' ? 'Спершу оберіть область' : 'Оберіть район'
      raionSelect.append(placeholder)
      raionSelect.disabled = region === ''
      for (const raion of RAIONS[region] ?? []) {
        const option = document.createElement('option')
        option.value = raion
        option.textContent = raion
        raionSelect.append(option)
      }
    }

    regionSelect.addEventListener('change', fillRaions)
    fillRaions()
  }

  /* ------------------------------------------------------------- files */

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} Б`
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} КБ`
    return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`
  }

  const renderFiles = () => {
    if (fileList === null) return
    fileList.innerHTML = ''
    for (const [index, file] of selected.entries()) {
      const item = document.createElement('li')
      item.className = 'file-item'

      const name = document.createElement('span')
      name.className = 'file-name'
      name.textContent = file.name

      const size = document.createElement('span')
      size.className = 'file-size'
      size.textContent = formatSize(file.size)

      const remove = document.createElement('button')
      remove.type = 'button'
      remove.className = 'file-remove'
      remove.setAttribute('aria-label', `Прибрати файл ${file.name}`)
      remove.textContent = '×'
      remove.addEventListener('click', () => {
        selected.splice(index, 1)
        renderFiles()
      })

      item.append(name, size, remove)
      fileList.append(item)
    }
  }

  const addFiles = (incoming) => {
    clearError('files')
    for (const file of incoming) {
      if (selected.length >= MAX_FILES) {
        setError('files', `Можна додати не більше ${MAX_FILES} файлів.`)
        break
      }
      if (!ALLOWED.test(file.name)) {
        setError('files', `Файл «${file.name}» не підходить. Дозволені: doc, docx, pdf, rtf, txt, jpg, png, webp, heic, mp4, mov, mp3.`)
        continue
      }
      if (file.size > MAX_FILE_BYTES) {
        setError('files', `Файл «${file.name}» більший за 25 МБ.`)
        continue
      }
      if (selected.some((item) => item.name === file.name && item.size === file.size)) continue
      selected.push(file)
    }
    renderFiles()
  }

  fileInput?.addEventListener('change', () => {
    addFiles([...fileInput.files ?? []])
    fileInput.value = ''
  })

  for (const event of ['dragenter', 'dragover']) {
    dropzone?.addEventListener(event, (e) => {
      e.preventDefault()
      dropzone.classList.add('is-dragover')
    })
  }
  for (const event of ['dragleave', 'drop']) {
    dropzone?.addEventListener(event, (e) => {
      e.preventDefault()
      dropzone.classList.remove('is-dragover')
    })
  }
  dropzone?.addEventListener('drop', (e) => {
    addFiles([...e.dataTransfer?.files ?? []])
  })

  /* -------------------------------------------------------- validation */

  const fieldOf = (name) => form.querySelector(`[data-field="${name}"]`)

  const setError = (name, message) => {
    const field = fieldOf(name)
    if (field === null) return
    field.classList.add('has-error')
    const box = field.querySelector('.field-error')
    if (box !== null) box.textContent = message
  }

  const clearError = (name) => {
    const field = fieldOf(name)
    if (field === null) return
    field.classList.remove('has-error')
    const box = field.querySelector('.field-error')
    if (box !== null) box.textContent = ''
  }

  const validate = () => {
    let first = null
    const fail = (name, message) => {
      setError(name, message)
      if (first === null) first = fieldOf(name)
    }

    if (nameInput !== null && nameInput.value.trim().length < 2) fail('name', 'Вкажіть, як до вас звертатися (хоча б 2 символи).')
    if (regionSelect !== null && regionSelect.value === '') fail('region', 'Оберіть область — це допоможе згрупувати історію на карті.')
    if (storyInput !== null && storyInput.value.trim().length < MIN_STORY) fail('story', `Розкажіть трохи докладніше — щонайменше ${MIN_STORY} символів.`)

    const consent = form.querySelector('#fieldConsent')
    if (consent !== null && !consent.checked) fail('consent', 'Потрібна ваша згода на опрацювання матеріалів.')

    if (first !== null) {
      first.scrollIntoView({ behavior: 'smooth', block: 'center' })
      const input = first.querySelector('input, textarea, select')
      input?.focus({ preventScroll: true })
    }
    return first === null
  }

  form.querySelectorAll('input, textarea, select').forEach((input) => {
    input.addEventListener('input', () => {
      const field = input.closest('[data-field]')
      if (field !== null) clearError(field.dataset.field)
    })
  })

  /* ------------------------------------------------------------ submit */

  const collect = () => {
    const data = new FormData()
    data.set('name', nameInput?.value.trim() ?? '')
    data.set('anonymous', anonymous?.checked ? '1' : '0')
    data.set('region', regionSelect?.value ?? '')
    data.set('raion', raionSelect?.value ?? '')
    data.set('settlement', form.querySelector('#fieldSettlement')?.value.trim() ?? '')
    data.set('contact', form.querySelector('#fieldContact')?.value.trim() ?? '')
    data.set('story', storyInput?.value.trim() ?? '')
    data.set('consent', form.querySelector('#fieldConsent')?.checked ? '1' : '0')
    for (const file of selected) data.append('files', file, file.name)
    return data
  }

  // Сторінка лежить і на GitHub Pages, і на oldesign.pp.ua; приймає історії сервер
  // oc-status, бо статичний хостинг не вміє приймати POST із файлами.
  const STORY_ENDPOINT = location.hostname.endsWith('github.io')
    ? 'https://oldesign.pp.ua/zone/api/story'
    : '/zone/api/story'

  /**
   * Надсилає історію на сервер, який переправляє її модератору в Telegram.
   * @param {FormData} payload - заповнені поля та прикріплені файли
   * @returns {Promise<{ok: boolean, files?: number}>} відповідь сервера
   */
  const sendStory = async (payload) => {
    const response = await fetch(STORY_ENDPOINT, { method: 'POST', body: payload })
    const body = await response.json().catch(() => null)
    if (!response.ok || body === null || body.ok !== true) {
      const detail = body !== null && typeof body.error === 'string' ? body.error : 'Сервер не прийняв історію.'
      throw new Error(detail)
    }
    return body
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (statusBox !== null) statusBox.hidden = true
    if (!validate()) return

    const button = form.querySelector('.form-submit')
    if (button !== null) {
      button.disabled = true
      button.classList.add('is-busy')
    }

    try {
      const result = await sendStory(collect())
      if (statusBox !== null) {
        statusBox.hidden = false
        statusBox.className = 'form-status is-ok'
        statusBox.innerHTML = `<strong>Дякуємо!</strong> Вашу історію надіслано модератору${result.files > 0 ? ` разом із файлами (${result.files})` : ''}. Якщо потрібно щось уточнити, з вами зв’яжуться.`
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      form.reset()
      selected.length = 0
      renderFiles()
      updateCounter()
      if (raionSelect !== null) raionSelect.disabled = true
    } catch (error) {
      if (statusBox !== null) {
        statusBox.hidden = false
        statusBox.className = 'form-status is-error'
        const detail = error instanceof Error ? error.message : 'Невідома помилка.'
        statusBox.innerHTML = `<strong>Не вдалося надіслати.</strong> ${detail} Спробуйте ще раз або напишіть на <a href="mailto:zona.ne.povernennia@gmail.com">zona.ne.povernennia@gmail.com</a>.`
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    } finally {
      if (button !== null) {
        button.disabled = false
        button.classList.remove('is-busy')
      }
    }
  })

  /* ------------------------------------------------------------ counter */

  const updateCounter = () => {
    if (counter === null || storyInput === null) return
    const length = storyInput.value.trim().length
    counter.textContent = `${length} символів`
    counter.classList.toggle('is-short', length > 0 && length < MIN_STORY)
  }
  storyInput?.addEventListener('input', updateCounter)
  updateCounter()

  anonymous?.addEventListener('change', () => {
    if (nameInput === null) return
    const hint = form.querySelector('[data-anon-hint]')
    if (hint !== null) hint.hidden = !anonymous.checked
  })
})()
