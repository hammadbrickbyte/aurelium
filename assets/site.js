const one = (query, root = document) => root.querySelector(query)
const all = (query, root = document) => [...root.querySelectorAll(query)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const menu = one('.menu')
const menuLabel = menu.textContent
const navigation = one('#navigation')
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.textContent = open ? menu.dataset.close : menuLabel
  navigation.classList.toggle('is-open', open)
  if (!open) showDrop(null)
}
menu.addEventListener('click', () => showMenu(!navigation.classList.contains('is-open')))
document.addEventListener('click', (e) => {
  if (!e.target.closest('.mast') || e.target.closest('.mast a')) showMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && one('.nav-trigger[aria-expanded=true]')) {
    const trigger = one('.nav-trigger[aria-expanded=true]')
    showDrop(null)
    trigger.focus()
    return
  }
  if (e.key === 'Escape' && navigation.classList.contains('is-open')) {
    showMenu(false)
    menu.focus()
  }
})
window.addEventListener('resize', () => {
  if (!menu.offsetWidth) showMenu(false)
})
window.addEventListener('pageshow', () => showMenu(false))
if (!reduced.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.replace('ready', 'revealed')
        observer.unobserve(target)
      }),
    { rootMargin: '0px 0px -4% 0px' },
  )
  for (const el of all('[data-reveal]')) {
    if (el.getBoundingClientRect().top < innerHeight * 0.95) continue
    el.classList.add('ready')
    observer.observe(el)
  }
}

const mast = one('.mast')
const triggers = all('.nav-trigger')
function showDrop(selected) {
  for (const trigger of triggers) {
    const open = trigger === selected
    trigger.setAttribute('aria-expanded', String(open))
    trigger.nextElementSibling.inert = !open
  }
}
showDrop(null)
for (const btn of triggers) {
  const choices = all('a', btn.nextElementSibling)
  choices.forEach((a, i) => a.style.setProperty('--order', i))
  btn.parentElement.addEventListener('keydown', (e) => {
    const direction = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (!direction) return
    e.preventDefault()
    showDrop(btn)
    const i = choices.indexOf(e.target)
    choices[
      i < 0
        ? direction === 1
          ? 0
          : choices.length - 1
        : (i + direction + choices.length) % choices.length
    ].focus()
  })
  const wrap = btn.parentElement
  btn.onclick = (e) =>
    showDrop(
      btn.getAttribute('aria-expanded') === 'true' &&
        (menu.offsetWidth || !e.detail || e.pointerType === 'touch')
        ? null
        : btn,
    )
  wrap.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' && !menu.offsetWidth) showDrop(btn)
  })
  wrap.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !menu.offsetWidth) showDrop(null)
  })
  wrap.addEventListener('focusout', (e) => {
    if (
      !wrap.contains(e.relatedTarget) &&
      !menu.offsetWidth &&
      btn.getAttribute('aria-expanded') === 'true'
    )
      showDrop(null)
  })
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown') || e.target.closest('a')) showDrop(null)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') showDrop(null)
})
const loops = all('video.loop')
const watching = new Set()
function syncClips() {
  for (const v of loops) {
    const play =
      watching.has(v) &&
      !document.hidden &&
      !one('dialog[open]') &&
      (v.dataset.state === 'play' ||
        (!reduced.matches && !navigator.connection?.saveData && !v.dataset.state))
    if (play) {
      if (v.getAttribute('src') !== v.dataset.src) v.src = v.dataset.src
      v.muted = true
      if (v.paused) v.play().catch(() => {})
    } else if (!v.paused) v.pause()
  }
}
if ('IntersectionObserver' in window) {
  const activator = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.isIntersecting ? watching.add(e.target) : watching.delete(e.target)
      syncClips()
    },
    { threshold: 0 },
  )
  loops.forEach((v) => activator.observe(v))
}
for (const btn of all('.pause-scene')) {
  const v = one('video', btn.closest('.scene-frame,.panorama'))
  const label = () => (btn.textContent = v.paused ? btn.dataset.play : btn.dataset.pause)
  label()
  v.addEventListener('pause', label)
  v.addEventListener('playing', label)
  btn.onclick = () => {
    v.dataset.state = v.paused ? 'play' : 'pause'
    watching.add(v)
    syncClips()
  }
}
document.addEventListener('visibilitychange', syncClips)
reduced.addEventListener('change', syncClips)
const clamp = (n) => Math.max(0, Math.min(1, n))
const typography = all('[data-words]').map((el) => {
  const words = el.textContent.trim().split(/\s+/)
  el.textContent = ''
  const parts = words.map((word) => {
    const span = document.createElement('span')
    span.textContent = word
    span.className = 'spoken'
    el.append(span, ' ')
    return span
  })
  return { el, parts }
})
const counters = all('[data-count]')
if ('IntersectionObserver' in window) {
  const countIn = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target
        countIn.unobserve(el)
        if (reduced.matches) continue
        const start = performance.now(),
          from = Number(el.dataset.from) || 0,
          to = Number(el.dataset.count)
        function draw(now) {
          const f = clamp((now - start) / 1250)
          el.textContent = String(Math.round(from + (to - from) * (1 - (1 - f) ** 3)))
          if (f < 1 && el.isConnected) requestAnimationFrame(draw)
        }
        requestAnimationFrame(draw)
      }
    },
    { threshold: 0.5 },
  )
  counters.forEach((el) => countIn.observe(el))
}
const promise = one('.promise'),
  cinema = one('.cinema'),
  sequence = one('.scenes'),
  stage = one('.scene-frame'),
  shots = all('.beat'),
  ticker = one('.ticker')
let lastY = scrollY,
  request = 0,
  previousScene = -1
function layout() {
  request = 0
  if (!mast.isConnected) return
  const y = Math.max(0, scrollY),
    h = innerHeight,
    w = innerWidth,
    motion = !reduced.matches
  const change = y - lastY
  if (y < 110 || (change > 5 && !menu.matches('[aria-expanded=true]')))
    mast.classList.remove('pinned')
  else if (change < -3 && y > h * 0.68) mast.classList.add('pinned')
  lastY = y
  if (Math.abs(change) > 4 && !menu.offsetWidth && one('.nav-trigger[aria-expanded=true]'))
    showDrop(null)
  editorialMotion(h, motion)
  if (!promise) return
  const fraction = motion ? clamp(y / h) : 0
  cinema.style.translate = '0 ' + fraction * 21 + '%'
  promise.style.translate = '0 ' + -fraction * 120 + 'px'
  promise.style.opacity = 1 - clamp(fraction * 1.85)
  for (const { el, parts } of typography) {
    const b = el.getBoundingClientRect()
    const count = motion
      ? clamp((0.99 * h - b.top) / (0.26 * h + b.height * 0.38)) * parts.length
      : parts.length
    for (let i = 0; i < parts.length; i++) {
      const shade = i < count ? '' : '#888783'
      if (shade !== parts[i].dataset.shade) {
        parts[i].style.color = shade
        parts[i].dataset.shade = shade
      }
    }
  }
  const box = sequence.getBoundingClientRect()
  const narrow = w <= 740
  let i = 0
  if (motion && h > 550)
    shots.forEach((el, n) => {
      if (el.getBoundingClientRect().top < h * (narrow ? 0.72 : 0.52)) i = n
    })
  if (previousScene !== i) {
    const footage = one('video', stage)
    if (!footage.dataset.first) footage.dataset.first = footage.dataset.src
    const file = [footage.dataset.first, footage.dataset.stay, footage.dataset.ocean][i]
    if (file && file !== footage.dataset.src) {
      footage.dataset.src = file
      if (watching.has(footage) && !reduced.matches && footage.dataset.state !== 'pause') {
        footage.src = file
        syncClips()
      }
    }
    const step = shots[i],
      label = one('.shot-text')
    one('[data-figure]').textContent = step.dataset.stat
    one('[data-legend]').textContent = step.dataset.line
    label.classList.remove('changing')
    void label.offsetWidth
    label.classList.add('changing')
    previousScene = i
  }
  if (motion && box.top < h && box.bottom > 0) {
    const shrink = clamp(box.top / h)
    stage.style.transform = 'scale(' + (1 - 0.16 * shrink) + ')'
    one('video', stage).style.transform =
      'scale(' + (1.02 + 0.13 * clamp(-box.top / box.height)) + ')'
  } else stage.style.transform = ''
  if (ticker) {
    const dx = motion
      ? clamp((h - ticker.getBoundingClientRect().top) / (h + ticker.offsetHeight))
      : 0
    ticker.style.transform = 'translateX(' + (-8 - 26 * dx) + '%)'
  }
}
function update() {
  if (!request) request = requestAnimationFrame(layout)
}
window.addEventListener('resize', update, { passive: true })
window.addEventListener('scroll', update, { passive: true })
reduced.addEventListener('change', update)
window.addEventListener('pageshow', update)
document.fonts.ready.then(update)
update()

const reel = one('.reel')
if (one('.theatre')) {
  const trailer = one('.trailer'),
    toggle = one('.trailer-toggle') || one('.pause-scene')
  const theatre = one('.theatre'),
    film = one('video', theatre),
    play = one('.film-toggle'),
    sound = one('.mute')
  const progress = one('input', theatre),
    time = one('.time'),
    captions = one('.captions'),
    credits = one('.credits')
  const lines = JSON.parse(captions.dataset.lines)
  let visible = false,
    playing = !reduced.matches && !navigator.connection?.saveData
  let last = -1
  function syncTrailer() {
    if (!trailer) return
    if (visible && playing && !one('dialog[open]') && !document.hidden) {
      if (!trailer.hasAttribute('src'))
        trailer.src = innerWidth < 950 ? trailer.dataset.mobile : trailer.dataset.src
      trailer.play().catch((e) => {
        if (e.name !== 'AbortError') {
          playing = false
          toggle.textContent = toggle.dataset.play
        }
      })
    } else trailer.pause()
  }
  if (trailer) {
    trailer.muted = true
    document.addEventListener('enquirychange', syncTrailer)
    function position() {
      one('.clock', reel).textContent =
        '00:' + String(Math.floor(trailer.currentTime)).padStart(2, '0')
    }
    trailer.addEventListener('timeupdate', position)
    window.addEventListener('resize', position)
    position()
    for (const event of ['play', 'pause'])
      trailer.addEventListener(
        event,
        () => (toggle.textContent = trailer.paused ? toggle.dataset.play : toggle.dataset.pause),
      )
    toggle.onclick = () => {
      playing = !playing
      syncTrailer()
    }
    reduced.addEventListener('change', () => {
      playing = !reduced.matches
      syncTrailer()
    })
    if ('IntersectionObserver' in window)
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting
        syncTrailer()
      }).observe(trailer)
    else {
      visible = true
      syncTrailer()
    }
    document.addEventListener('visibilitychange', syncTrailer)
    window.addEventListener('pageshow', syncTrailer)
  }
  function status() {
    const at = film.currentTime || 0
    progress.value = String(at)
    time.textContent = '00:' + String(Math.floor(at)).padStart(2, '0')
    play.textContent = film.paused ? toggle.dataset.play : toggle.dataset.pause
    sound.textContent = film.muted ? sound.dataset.on : sound.dataset.off
    const idx = lines.findLastIndex(([start]) => start <= at)
    if (last !== idx) {
      captions.classList.remove('newline')
      captions.textContent = lines[idx]?.[1] || ''
      void captions.offsetWidth
      captions.classList.add('newline')
      last = idx
    }
    theatre.classList.toggle('ended', film.ended)
    credits.hidden = !film.ended
    captions.hidden = film.ended
  }
  function playFilm() {
    film.play().catch(() => {
      status()
    })
  }
  function toggleFilm() {
    film.paused ? playFilm() : film.pause()
  }
  one('.openfilm').onclick = () => {
    theatre.showModal()
    syncClips()
    syncTrailer()
    const clip =
      innerWidth < 800 && innerHeight > innerWidth * 1.23
        ? film.dataset.portrait
        : innerWidth < 850
          ? film.dataset.mobile
          : film.dataset.src
    if (film.getAttribute('src') !== clip) film.src = clip
    film.muted = false
    film.currentTime = 0
    status()
    playFilm()
  }
  one('.exit-film').onclick = () => theatre.close()
  theatre.onclose = () => {
    film.pause()
    syncClips()
    syncTrailer()
  }
  theatre.onkeydown = (e) => {
    if (e.code === 'Space' && !e.target.closest('button,input,a')) {
      e.preventDefault()
      toggleFilm()
    }
  }
  play.onclick = toggleFilm
  one('.film-stage').onclick = toggleFilm
  sound.onclick = () => {
    film.muted = !film.muted
  }
  progress.oninput = () => {
    film.currentTime = Number(progress.value)
    status()
  }
  for (const event of ['timeupdate', 'play', 'pause', 'ended', 'volumechange', 'loadedmetadata'])
    film.addEventListener(event, status)
}
const art = all('.offer-art img')
for (const link of all('.offer-list a')) {
  const change = () =>
    art.forEach((image, i) => image.classList.toggle('active', String(i) === link.dataset.image))
  link.addEventListener('pointerenter', change)
  link.addEventListener('focus', change)
}
const filters = all('[data-filter]')
function filterWork(filter) {
  const total = one('[data-total]')
  if (total)
    total.textContent = all('.project-row').filter(
      (a) => filter === 'all' || a.dataset.type === filter,
    ).length

  for (const button of filters)
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter))
  for (const item of all('[data-type]'))
    item.hidden = filter !== 'all' && item.dataset.type !== filter
}
for (const button of filters) button.onclick = () => filterWork(button.dataset.filter)
if (location.hash === '#interface-studies' && filters.length) {
  filterWork('concept')
  one('.listing').scrollIntoView()
}
const search = one('#search')
if (search) {
  const links = all('.library .guide-link')
  const normal = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  const update = () => {
    const term = normal(search.value)
    for (const row of links)
      row.hidden = !normal(row.textContent + ' ' + row.dataset.topic).includes(term)
    one('#empty').hidden = links.some((row) => !row.hidden)
  }
  search.oninput = update
  window.addEventListener('pageshow', update)
}
// Split the pill and two end caps so the pointer stays on the same link during the exchange.
for (const button of all('.button:not(.pause-scene, .openfilm, .fineprint .button)')) {
  const label = document.createElement('span')
  label.className = 'action-label'
  label.append(...button.childNodes)
  const cap = document.createElement('span')
  cap.className = 'arrow-cap'
  cap.setAttribute('aria-hidden', 'true')
  cap.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 12H21M12 3l9 9-9 9"/></svg>'
  button.append(cap.cloneNode(true), label, cap)
  button.classList.add('exchange')
}

const strokeTargets = all('.ink-word, .scroll-cue')
if ('IntersectionObserver' in window && strokeTargets.length) {
  const ink = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        target.classList.toggle('written', isIntersecting)
    },
    { threshold: 0.6 },
  )
  strokeTargets.forEach((el) => {
    el.classList.add('draw')
    ink.observe(el)
  })
}

// A small, shared, non-interactive preview follows the pointer across the index.
const entries = all('.journal-row, .project-row')
if (entries.length) {
  const preview = document.createElement('div')
  preview.className = 'cursor-photo'
  preview.setAttribute('aria-hidden', 'true')
  one('main').append(preview)
  let active = null,
    frame = 0,
    x = 0,
    y = 0,
    goalX = 0,
    goalY = 0
  function paint() {
    frame = 0
    if (!active || !preview.isConnected) return
    x += (goalX - x) * 0.3
    y += (goalY - y) * 0.3
    preview.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
    if (Math.abs(goalX - x) + Math.abs(goalY - y) > 0.4) frame = requestAnimationFrame(paint)
  }
  function clear() {
    active = null
    preview.classList.remove('show')
  }
  function move(event) {
    if (
      reduced.matches ||
      event.pointerType !== 'mouse' ||
      innerWidth < 741 ||
      event.target.closest('.button')
    )
      return clear()
    const row = event.currentTarget
    if (row !== active) {
      const img = one('.hover-shot img', row)
      const copy = img.cloneNode()
      copy.loading = 'eager'
      preview.classList.toggle('project', row.matches('.project-row'))
      preview.replaceChildren(copy)
      preview.classList.add('show')
      active = row
      x = event.clientX
      y = event.clientY
    }
    const half = preview.offsetWidth / 2
    goalX = Math.max(half + 6, Math.min(innerWidth - half - 6, event.clientX))
    goalY = event.clientY
    if (!frame) frame = requestAnimationFrame(paint)
  }
  for (const row of entries) {
    row.addEventListener('pointermove', move)
    row.addEventListener('pointerleave', clear)
    row.addEventListener('pointercancel', clear)
    row.addEventListener('click', clear)
  }
  window.addEventListener('scroll', clear, { passive: true })
  window.addEventListener('blur', clear)
}

const spreads = all('.spread')
const expanding = all('.expand')
const article = one('.article')
const progressLine = article ? document.createElement('div') : null
if (article) {
  progressLine.className = 'reading-progress'
  progressLine.setAttribute('aria-hidden', 'true')
  one('main').append(progressLine)
}
for (const item of all('.prose section, .prose > h2, .prose > blockquote')) {
  item.classList.add('passage')
}
function editorialMotion(h, motion) {
  for (const strip of spreads) {
    const rect = strip.getBoundingClientRect()
    const progress = motion ? clamp((h * 0.64 - rect.top) / (Math.min(h, rect.height) + h * 0.36)) : 0
    strip.style.setProperty('--separation', progress)
  }
  for (const box of expanding) {
    const rect = box.getBoundingClientRect()
    const progress = motion ? clamp((rect.top - h * 0.04) / (h * 0.71)) : 0
    box.style.setProperty('--zoom', 1 + progress * 0.255)
    box.style.setProperty('--inset', progress * 5 + '%')
  }
  if (article) {
    const read = one('.reading', article).getBoundingClientRect()
    progressLine.style.transform = 'scaleX(' + clamp((h * 0.52 - read.top) / read.height) + ')'
    for (const a of all('.contents a[href*="#"]', article)) {
      const section = document.getElementById(
        decodeURIComponent(a.getAttribute('href').split('#').pop()),
      )
      const r = section?.getBoundingClientRect()
      if (r && r.top < h * 0.36 && r.bottom > h * 0.36) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    }
  }
}

// Reuse the real enquiry form in the home page overlay. There is only one form and one draft.
const contactSection = one('.homepage #contact')
if (contactSection && typeof HTMLDialogElement !== 'undefined') {
  const panel = document.createElement('dialog')
  panel.className = 'lead-panel'
  const close = document.createElement('button')
  close.className = 'lead-close'
  close.textContent = menu.dataset.close
  close.autofocus = true
  const marker = document.createComment('enquiry')
  contactSection.before(marker)
  panel.append(close)

  const title = one('h2', contactSection)
  title.id = 'enquiry-title'
  panel.setAttribute('aria-labelledby', title.id)
  function openPanel(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    one('main').append(panel)
    panel.append(contactSection)
    panel.showModal()
    panel.scrollTop = 0
    syncClips()
    document.dispatchEvent(new Event('enquirychange'))
  }
  for (const a of all('a[href$="#contact"]')) {
    if (a.getAttribute('href').startsWith('#')) {
      a.setAttribute('aria-haspopup', 'dialog')
      a.addEventListener('click', openPanel)
    }
  }
  close.onclick = () => panel.close()
  panel.addEventListener('click', (e) => {
    if (e.target === panel && e.clientX < panel.getBoundingClientRect().left) panel.close()
  })
  panel.onclose = () => {
    marker.after(contactSection)
    panel.remove()
    syncClips()
    document.dispatchEvent(new Event('enquirychange'))
  }
}

const form = one('#project')
if (form) {
  const submit = one('[type=submit]', form),
    alert = one('[role=alert]', form)
  const selected = new URLSearchParams(location.search).get('service')
  for (const input of all('[name=service]', form)) if (input.value === selected) input.checked = true
  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (submit.disabled) return
    const fd = new FormData(form)
    const data = { ...Object.fromEntries(fd), service: fd.getAll('service'), page: location.pathname }
    submit.disabled = true
    form.setAttribute('aria-busy', 'true')
    alert.textContent = ''
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || !(await response.json()).ok) throw Error('Could not save')
      form.reset()
      form.hidden = true
      const sent = one('#sent')
      sent.hidden = false
      sent.focus()
    } catch {
      alert.textContent = form.dataset.error
    } finally {
      submit.disabled = false
      form.removeAttribute('aria-busy')
    }
  })
}
// Navigation can outlive a cancelled transition when the next page loads quickly.
function onPageChange(event) {
  const animation = event.viewTransition
  if (!animation) return
  for (const stage of [animation.ready, animation.finished, animation.updateCallbackDone]) {
    stage.catch((error) => {
      if (!['AbortError', 'InvalidStateError'].includes(error.name)) throw error
    })
  }
  if (reduced.matches) animation.skipTransition()
}
window.addEventListener('pageswap', onPageChange)
window.addEventListener('pagereveal', onPageChange)
