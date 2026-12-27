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
  if (e.key === 'Tab' && navigation.classList.contains('is-open')) {
    const first = navigation.querySelector('button, a')
    if (!e.shiftKey && e.target === menu) {
      e.preventDefault()
      first.focus()
    } else if (e.shiftKey && e.target === first) {
      e.preventDefault()
      menu.focus()
    }
  }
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
const innerPage = document.body.classList.contains('inner')
if (!innerPage && !reduced.matches && 'IntersectionObserver' in window) {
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
if (!reduced.matches && !menu.offsetWidth) {
  mast.classList.add('arriving')
  const endEntrance = () => mast.classList.remove('arriving')
  navigation.addEventListener('pointerenter', endEntrance, { once: true })
  navigation.addEventListener('focusin', endEntrance, { once: true })
  setTimeout(endEntrance, 900)
}
const pathHere = one('main').dataset.path
// Several menus link to the same page. Only one top-level item owns the route.
let owner, bestRank = -1
for (const a of all('#navigation a,.mast .connect')) {
  const href = a.getAttribute('href').replace(/^#\//, '/')
  const exact = href === pathHere
  if (!exact && (href === '/' || !pathHere.startsWith(href + '/'))) continue
  if (exact) a.setAttribute('aria-current', 'page')
  const trigger = a.closest('.dropdown')?.querySelector('.nav-trigger')
  const rank = (exact ? 1000 : 0) + (trigger ? 0 : 500) + href.length
  if (rank > bestRank && !a.matches('.mobile-contact')) {
    owner = trigger || a
    bestRank = rank
  }
}
owner?.classList.add('active')
let lastY = scrollY
const triggers = all('.nav-trigger')
function showDrop(selected) {
  // A route change can leave a scroll frame pending when the pointer enters.
  if (selected && innerPage) lastY = Math.max(0, scrollY)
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
// Preference storage is restricted to the consent decision and optional video playback.
const bar = one('.choice-bar')
const choices = one('.choice-box')
const consentKey = 'aurelium.consent.v1'
const videoKey = 'aurelium.autoplay.v1'
const readChoice = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(consentKey))
    if (saved && saved.until > Date.now() && typeof saved.allow === 'boolean')
      return { allow:saved.allow, play:!saved.allow || localStorage.getItem(videoKey) !== 'off' }
    if (saved) localStorage.removeItem(consentKey)
    if (localStorage.getItem(videoKey) !== null) localStorage.removeItem(videoKey)
  } catch {}
  return null
}
const preferences = readChoice() || window.aureliumChoice
let autoPlay = preferences?.play ?? true
let rememberPlayback = preferences?.allow ?? false
bar.hidden = !!preferences
function saveChoice(allow, play) {
  rememberPlayback = allow
  autoPlay = play
  window.aureliumChoice = {allow, play}
  try {
    if (allow) localStorage.setItem(videoKey, play ? 'on' : 'off')
    else localStorage.removeItem(videoKey)
    localStorage.setItem(consentKey, JSON.stringify({allow, until:Date.now() + 180 * 86400000}))
  } catch {}
  bar.hidden = true
  if (choices.open) choices.close()
  refreshFilms()
}
function refreshFilms() {
  syncClips()
  document.dispatchEvent(new Event('enquirychange'))
}
one('[data-essential]').onclick = () => saveChoice(false, true)
one('[data-allow]').onclick = () => saveChoice(true, autoPlay)
one('[data-dismiss]').onclick = () => choices.close()
choices.onclose = refreshFilms
const remember = one('[data-remember]')
const background = one('[data-playback]')
for (const control of all('[data-preferences]')) control.onclick = () => {
  remember.checked = rememberPlayback
  background.checked = autoPlay
  choices.showModal()
  refreshFilms()
}
one('[data-store]').onclick = () => saveChoice(remember.checked, background.checked)


const loops = all('video.loop')
const watching = new Set()
function syncClips() {
  for (const v of loops) {
    const play =
      autoPlay && watching.has(v) &&
      !document.hidden &&
      !one('dialog[open]') &&
      !reduced.matches && !navigator.connection?.saveData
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
document.addEventListener('visibilitychange', syncClips)
reduced.addEventListener('change', syncClips)
const clamp = (n) => Math.max(0, Math.min(1, n))
for (const title of all(
  '.prose section > h2,.columns:not(.related) > h2,.report h2',
)) {
  if (!title.children.length) title.dataset.words = ''
}
const typography = innerPage ? [] : all('[data-words]').map((el) => {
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
  studioScroll = one('.studio-scroll')
let request = 0,
  previousScene = -1
function layout() {
  request = 0
  if (!mast.isConnected) return
  const y = Math.max(0, scrollY),
    h = innerHeight,
    w = innerWidth,
    motion = !reduced.matches
  const change = y - lastY
  if (y < 94 || (change > 2 && !menu.matches('[aria-expanded=true]'))) mast.classList.remove('pinned')
  else if (change < -2 && y > 105) mast.classList.add('pinned')
  lastY = y
  if (Math.abs(change) > 4 && !menu.offsetWidth && one('.nav-trigger[aria-expanded=true]'))
    showDrop(null)
  moveStages(h, motion)
  editorialMotion(h, motion)
  scrollFeatures(h, motion)
  for (const { el, parts } of typography) {
    const b = el.getBoundingClientRect()
    if (b.bottom < 0 || b.top > h) continue
    const count = motion
      ? clamp((h * 0.98 - b.top) / (h * 0.27 + b.height * 0.58)) * parts.length
      : parts.length
    parts.forEach((part, i) => {
      const alpha = motion ? 0.23 + 0.77 * clamp((count - i) * 0.7 + 0.3) : 1
      part.style.opacity = alpha
    })
  }
  if (!promise) return
  const fraction = motion ? clamp(y / h) : 0
  cinema.style.translate = '0 ' + fraction * 21 + '%'
  promise.style.translate = '0 ' + -fraction * 120 + 'px'
  promise.style.opacity = 1 - clamp(fraction * 1.85)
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
      if (motion && !footage.paused && footage.readyState >= 2) {
        // Keep the outgoing frame until the new clip can paint.
        const hold = document.createElement('canvas')
        hold.className = 'outgoing'
        hold.width = Math.min(1200, footage.videoWidth)
        hold.height = Math.round((hold.width * footage.videoHeight) / footage.videoWidth)
        hold.getContext('2d').drawImage(footage, 0, 0, hold.width, hold.height)
        hold.style.transform = footage.style.transform
        one('.outgoing', stage)?.remove()
        footage.after(hold)
        footage.addEventListener(
          'loadeddata',
          () => {
            if (!hold.isConnected) return
            hold.animate([{ opacity: 1 }, { opacity: 0 }], {
              duration: 460,
              easing: 'ease-out',
            }).onfinish = () => hold.remove()
          },
          { once: true },
        )
        setTimeout(() => hold.remove(), 2600)
      }
      footage.dataset.src = file
      if (autoPlay && watching.has(footage) && !reduced.matches && !navigator.connection?.saveData) {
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
  const introFrame = motion && w > 900 && h > 550 ? clamp(box.top / (h * 0.7)) : 0
  stage.style.setProperty('--arrival', introFrame)
  if (motion && box.top < h && box.bottom > 0) {
    const shrink = clamp(box.top / h)
    stage.style.transform = 'scale(' + (1 - 0.05 * shrink) + ')'
    one('video', stage).style.transform =
      'scale(' + (1.02 + 0.13 * clamp(-box.top / box.height)) + ')'
  } else stage.style.transform = ''
  if (studioScroll) {
    const box = studioScroll.getBoundingClientRect()
    // Expand from the centre, hold for the pinned interval, then reverse on exit.
    const visible = motion ? clamp(Math.min(h - box.top, box.bottom) / h) : 1
    const open = box.top > 0 ? clamp((visible - .47) / .52) : clamp((visible - .19) / .8)
    const edge = box.top > 0 ? 1 - open : open - 1
    const style = studioScroll.style
    const radius = Math.hypot(w, h) * .51
    style.setProperty('--aperture', Math.min(radius * open, h * 1.19) + 'px')
    style.setProperty('--zoom', .37 + .63 * clamp(open * 1.4))
    style.setProperty('--tilt', 12 * edge + 'deg')
    style.setProperty('--drift', 10 * Math.abs(edge) + 'vw')
    style.setProperty('--caption', clamp((open - .65) * 4))
  }
}
if (studioScroll) {
  const player = one('#studio-player')
  const video = one('video', player)
  function syncBackground() {
    syncClips()
    document.dispatchEvent(new Event('enquirychange'))
  }
  function toggleStudio() {
    if (video.paused) video.play().catch(() => video.focus())
    else video.pause()
  }
  video.onclick = toggleStudio
  video.onkeydown = event => {
    if ([' ', 'Enter'].includes(event.key)) {
      event.preventDefault()
      toggleStudio()
    }
  }
  video.onended = () => player.close()
  function playStudioFilm() {
    player.showModal()
    syncBackground()
    if (!video.hasAttribute('src')) video.src = video.dataset.src
    video.currentTime = 0
    video.play().catch(() => video.focus())
  }
  for (const trigger of all('[aria-controls="studio-player"]', studioScroll))
    trigger.onclick = playStudioFilm
  one('button', player).onclick = () => player.close()
  player.onclick = (event) => {
    if (event.target === player) player.close()
  }
  player.onclose = () => {
    video.pause()
    syncBackground()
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

if (one('.theatre')) {
  const trailer = one('.trailer')
  const theatre = one('.theatre'),
    film = one('video', theatre),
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
    if (autoPlay && visible && playing && !one('dialog[open]') && !document.hidden) {
      if (!trailer.hasAttribute('src'))
        trailer.src = innerWidth < 950 ? trailer.dataset.mobile : trailer.dataset.src
      trailer.play().catch((e) => {
        if (e.name !== 'AbortError') {
          playing = false
        }
      })
    } else trailer.pause()
  }
  if (trailer) {
    const originalPoster = trailer.poster
    let portrait = innerWidth < 950
    if (portrait && trailer.dataset.poster) trailer.poster = trailer.dataset.poster
    window.addEventListener('resize', () => {
      if (portrait === (innerWidth < 950)) return
      portrait = innerWidth < 950
      trailer.poster = portrait ? trailer.dataset.poster : originalPoster
      trailer.removeAttribute('src')
      trailer.load()
      syncTrailer()
    })
    trailer.muted = true
    document.addEventListener('enquirychange', syncTrailer)
    reduced.addEventListener('change', () => {
      playing = !reduced.matches && !navigator.connection?.saveData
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

// Full-page filters use a draft selection. Escape cancels pending edits.
const sorting = one('.sorting')
if (sorting) {
  const open = one('.open-filters')
  const reset = one('.reset-filter')
  const apply = one('.apply-filter')
  const rows = all('.project-row')
  const more = one('.show-projects')
  const count = one('[data-filter-count]')
  const controls = all('[data-filter],[data-discipline]', sorting)
  let applied = [],
    draft = [],
    limit = 12
  const base = one('[data-filter=all]')
  function matches(row) {
    const kind = draft.find((b) => b.dataset.filter)?.dataset.filter
    const focuses = draft.filter((b) => b.dataset.discipline)
    return (
      (!kind || kind === row.dataset.type) &&
      (!focuses.length ||
        focuses.some((b) =>
          row.dataset.focus.toLowerCase().includes(b.dataset.discipline.toLowerCase()),
        ))
    )
  }
  function preview() {
    controls.forEach((c) =>
      c.setAttribute(
        'aria-pressed',
        String(c === base ? !draft.some((b) => b.dataset.filter) : draft.includes(c)),
      ),
    )
    one('[data-matches]').textContent = ' (' + rows.filter(matches).length + ')'
  }
  function commit() {
    applied = draft.slice()
    const matchesList = rows.filter(matches)
    count.textContent = applied.length
    one('[data-total]').textContent = matchesList.length
    let index = 0
    for (const row of rows) {
      row.hidden = !matches(row) || ++index > limit
    }
    more.hidden = matchesList.length <= limit
    one('.featured-row').hidden = applied.length > 0
  }
  open.onclick = () => {
    if (rows.length) {
      draft = applied.slice()
      preview()
    }
    sorting.showModal()
    sorting.scrollTop = 0
    syncClips()
  }
  sorting.onclose = syncClips
  one('.dismiss', sorting).onclick = () => sorting.close()
  if (rows.length) {
    for (const button of controls)
      button.onclick = () => {
        if (button === base) draft = draft.filter((b) => !b.dataset.filter)
        else if (draft.includes(button)) draft = draft.filter((b) => b !== button)
        else {
          if (button.dataset.filter) draft = draft.filter((b) => !b.dataset.filter)
          draft.push(button)
        }
        preview()
      }
    reset.onclick = () => {
      draft = []
      preview()
    }
    apply.onclick = () => {
      limit = draft.length ? rows.length : 12
      commit()
      sorting.close()
      one('.index-bar').scrollIntoView({ block: 'start' })
    }
    more.onclick = () => {
      const was = limit
      limit += 12
      commit()
      rows[was]?.focus({ preventScroll: true })
    }
    if (location.hash === '#interface-studies') {
      draft = [one('[data-filter=concept]')]
      limit = rows.length
      one('.listing').scrollIntoView()
    }
    commit()
  } else {
    const group = one('.topic-filter .current')
    count.textContent = group === one('.topic-filter a') ? '0' : '1'
    reset.onclick = () => one('.topic-filter a').click()
    apply.onclick = () => {
      sorting.close()
      one('.library').scrollIntoView()
    }
    const now = new Date()
    one('.issue time').dateTime = now.toISOString().slice(0, 10)
    one('.issue time').textContent = new Intl.DateTimeFormat(document.documentElement.lang, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now)
  }
}
const search = one('.library input#search')
if (search) {
  const links = all('.library .guide-link'),
    more = one('.show-guides')
  let limit = 8
  const normalize = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  const refresh = () => {
    const term = normalize(search.value)
    let n = 0
    for (const row of links) {
      const include = normalize(one('h3', row).textContent + ' ' + row.dataset.topic).includes(term)
      row.hidden = !include || (++n > limit && !term)
    }
    one('#empty').hidden = !!n
    more.hidden = !!term || n <= limit
  }
  search.oninput = refresh
  more.onclick = () => {
    const next = links[limit]
    limit += 8
    refresh()
    next?.focus({ preventScroll: true })
  }
  window.addEventListener('pageshow', refresh)
  refresh()
}
for (const arrow of all('[data-dir]')) {
  arrow.onclick = () => {
    const rail = arrow.parentElement.nextElementSibling
    rail.classList.add('manual')
    const step = rail.children[1]
      ? (rail.children[1].offsetLeft - rail.children[0].offsetLeft) * Math.max(1, Math.floor(rail.clientWidth / rail.children[0].offsetWidth))
      : rail.clientWidth
    const direction = Number(arrow.dataset.dir)
    const max = rail.scrollWidth - rail.clientWidth
    rail.scrollTo({
      left:
        direction < 0 && rail.scrollLeft < 1
          ? max
          : direction > 0 && rail.scrollLeft >= max - 1
            ? 0
            : rail.scrollLeft + step * direction,
      behavior: reduced.matches ? 'instant' : 'smooth',
    })
  }
}
for (const copy of all('[data-copy]')) {
  const label = one('[aria-live]', copy) || copy
  const original = label.textContent
  const current = new URL(window.location.href)
  const url = current.hash.startsWith('#/') && current.protocol.startsWith('http')
    ? current.href.split('#').slice(0, 2).join('#')
    : copy.dataset.url
  const group = copy.parentElement
  const manual = one('input[readonly]', group)
  for (const link of all('[data-social]', group)) {
    const target = new URL(link.href)
    target.searchParams.set('url', url)
    link.href = target.href
  }
  let reset
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url)
      if (manual) manual.hidden = true
      label.textContent = copy.dataset.done
      copy.classList.add('copied')
      clearTimeout(reset)
      reset = setTimeout(() => {
        label.textContent = original
        copy.classList.remove('copied')
      }, 2000)
    } catch {
      if (!manual) return window.prompt(original, url)
      manual.value = url
      manual.hidden = false
      manual.focus()
      manual.select()
      manual.onkeydown = e => {
        if (e.key === 'Escape') {
          manual.hidden = true
          copy.focus()
        }
      }
    }
  }
  const share = one('[data-share]', group)
  if (share) share.onclick = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url })
      } catch (e) {
        if (e.name !== 'AbortError') copy.click()
      }
    } else copy.click()
  }
}
one('[data-top]').onclick = () => {
  window.scrollTo({ top: 0 })
  one('.mast .logo').focus({ preventScroll: true })
}
for (const faq of all('.questions details')) {
  faq.addEventListener('toggle', () => {
    if (faq.open && !reduced.matches)
      one('p', faq).animate(
        [
          { opacity: 0, transform: 'translateY(-10px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 430, easing: 'ease-out' },
      )
  })
}
// Split the pill and two end caps so the pointer stays on the same link during the exchange.
for (const button of all('.button:not(.openfilm, .fineprint .button)')) {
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

// Use inline words so the line breaking, selectable text and pencil marks
// stay the same at every viewport and at higher text zoom.
function splitWords(title) {
  const words = []
  function split(el) {
    for (const node of [...el.childNodes]) {
      if (node.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment()
        for (const token of node.data.split(/(\s+)/)) {
          if (!token) continue
          if (/^\s+$/.test(token)) {
            fragment.append(token)
            continue
          }
          const part = document.createElement('span')
          part.textContent = token
          fragment.append(part)
          words.push(part)
        }
        node.replaceWith(fragment)
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.matches('.ink-word')) words.push(node)
        else if (!node.matches('svg,.topic,.studio-badge,[aria-hidden],.issue h1 strong')) split(node)
      }
    }
  }
  split(title)
  return words
}
// Keep semantic headings, text selection and natural line wrapping intact.
function stageCopy() {
  if (!innerPage || reduced.matches || !('IntersectionObserver' in window)) return
  const observer = new IntersectionObserver((changes) => {
    for (const {target, isIntersecting} of changes) {
      if (!isIntersecting) continue
      target.classList.add('in-view')
      observer.unobserve(target)
    }
  }, { rootMargin: '0px 0px -7% 0px' })
  function register(el, name) {
    el.classList.add(name)
    observer.observe(el)
  }
  for (const title of all('main h1, main h2, .showcase-copy h3, .speech, .service-head .topic, .question-line .topic')) {
    if (title.closest('form, dialog, .review-brief, [hidden]')) continue
    const words = splitWords(title)
    if (!words.length) continue
    const first = title.matches('h1')
    const pace = Math.min(first ? 42 : 46, 510 / words.length)
    words.forEach((word, index) => {
      word.classList.add('rise-word')
      word.style.setProperty('--delay', (first ? 180 : 30) + pace * index + 'ms')
    })
    register(title, 'staged-title')
  }
  const blocks = 'main [data-reveal], .prose p, .prose blockquote, .questions details, .project-row, .journal-row, .explore-services a, .showcase-copy .button, .studio-badge, .invitation .ctas, .contact-choices form, .step-controls, .deck-controls, .offer-list a, .process-steps > div, .policy > p, .enquiry form'
  for (const el of all(blocks)) {
    if (el.matches('.staged-title, .showcase .story-media, .contact-choices, .question-line') ||
        el.closest('dialog, .showcase-detail, .project-track')) continue
    register(el, 'staged-block')
  }
}
stageCopy()

const serviceDeck = one('.service-deck')
if (serviceDeck) {
  const track = one('.directory-links', serviceDeck)
  const buttons = all('[data-dir]', serviceDeck)
  function syncDeck() {
    for (const button of buttons) button.hidden = track.scrollWidth <= track.clientWidth + 1
  }
  syncDeck()
  window.addEventListener('resize', syncDeck)
}
const nextServices = one('.explore-services')
const triptychs = all('.story-grid, .featured-row .work-highlights, .work-grid')
const colourSection = serviceDeck || one('.related .story-grid, .more-projects, .featured-row, .editor-choice, .work-grid')
function scrollFeatures(h, motion) {
  if (!innerPage) return
  if (nextServices) {
    const rect = nextServices.getBoundingClientRect()
    const enter = clamp((h - rect.top) / Math.min(h * .48, rect.height * .88))
    const exit = clamp(rect.bottom / Math.min(h * .38, rect.height * .8))
    const fraction = motion ? Math.min(enter, exit) : 1
    nextServices.style.setProperty('--iris', (1 - (1 - fraction) ** 2) * 74 + '%')
  }
  if (colourSection) {
    const box = colourSection.getBoundingClientRect()
    const amount = motion ? clamp(Math.min(h * .82 - box.top, box.bottom - h * .03) / (h * .47)) : 0
    if (amount > 0) {
      const rgb = [234 - 14 * amount, 232 - 46 * amount, 228 + 27 * amount]
      document.body.style.backgroundColor = 'rgb(' + rgb.join(',') + ')'
    } else if (!washes) document.body.style.removeProperty('background-color')
  }
  for (const gallery of triptychs) {
    const r = gallery.getBoundingClientRect()
    if (r.top >= h || r.bottom < 0) continue
    gallery.style.setProperty('--approach', motion ? clamp((r.top - h * .16) / (h * .84)) : 0)
  }
}

const sequenceStages = all('.project-sequence').map((section) => ({
  section, stage: one('.project-stage', section), track: one('.project-track', section),
}))
function moveStages(height, motion) {
  for (const {section, stage, track} of sequenceStages) {
    const r = section.getBoundingClientRect()
    if (r.top > height || r.bottom < 0) continue
    const distance = r.height - stage.offsetHeight
    const progress = motion && distance > 1 ? clamp(-r.top / distance) : 0
    stage.style.setProperty('--position', progress)
    track.style.setProperty('--travel', -progress * Math.max(0, track.scrollWidth - stage.clientWidth) + 'px')
  }
}

// Measure the actual type after web fonts load, including mixed-font titles.
const longTitles = all('main h1, main h2, main h3').filter((el) =>
  el.querySelector('.card-end') || /[\p{L}\p{M}\d]{9,}/u.test(el.textContent),
)
function fitTitles() {
  if (!longTitles[0]?.isConnected) return
  for (const el of longTitles) el.style.removeProperty('font-size')
  const range = new Range()
  const changes = []
  for (const el of longTitles) {
    const width = el.clientWidth
    if (!width) continue
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    // Include the attached arrow when the final word fills the column.
    let widest = el.querySelector('.card-end')?.scrollWidth || 0
    while (walker.nextNode()) {
      const node = walker.currentNode
      for (const match of node.data.matchAll(/[\p{L}\p{M}\d]{9,}[.,?!:;]*/gu)) {
        range.setStart(node, match.index)
        range.setEnd(node, match.index + match[0].length)
        const length = Array.from(range.getClientRects()).reduce((sum, r) => sum + r.width, 0)
        widest = Math.max(widest, length)
      }
    }
    if (widest > width - 1) {
      const size = parseFloat(getComputedStyle(el).fontSize)
      changes.push([el, size * (width - 2) / widest])
    }
  }
  for (const [el, size] of changes) el.style.fontSize = size + 'px'
}
if (longTitles.length) {
  document.fonts.ready.then(fitTitles)
  let pending
  window.addEventListener('resize', () => {
    cancelAnimationFrame(pending)
    pending = requestAnimationFrame(fitTitles)
  })
}

// Keep the pen a constant thickness. Non-scaling strokes measure dashes in screen
// pixels, so map the absolute control points to the rendered word before drawing.
function drawRing(word) {
  const svg = one('svg', word)
  const path = one('path', svg)
  const { width, height } = svg.getBoundingClientRect()
  if (width && height) {
    const scale = [width / svg.viewBox.baseVal.width, height / svg.viewBox.baseVal.height]
    let i = 0
    const d = path.getAttribute('d').replace(/-?\d+(?:\.\d+)?/g, (v) => v * scale[i++ % 2])
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height)
    path.setAttribute('d', d)
  }
  word.classList.add('written')
}

const strokeTargets = all('.ink-word, .scroll-cue')
if (!reduced.matches && 'IntersectionObserver' in window && strokeTargets.length) {
  const ink = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (target.matches('.scroll-cue')) {
        target.classList.toggle('written', isIntersecting)
      } else if (isIntersecting && intersectionRatio >= 0.35) {
        ink.unobserve(target)
        drawRing(target)
      }
    }
  }, { threshold: [0, 0.35] })
  strokeTargets.forEach((el) => {
    el.classList.add('draw')
    ink.observe(el)
  })
}

// A small, shared, non-interactive preview follows the pointer across the index.
const entries = all('.reading-list .journal-row, .project-row, .related .journal-row')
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
  // A wheel or trackpad can move a different link under a stationary pointer.
  let pointer = null, hitFrame = 0
  const links = new Set(entries)
  function refresh() {
    hitFrame = 0
    if (!pointer || !preview.isConnected || reduced.matches || innerWidth < 741) return clear()
    const { x: px, y: py } = pointer
    const target = document.elementFromPoint(px, py)
    const row = target?.closest('a')
    if (!links.has(row) || target.closest('.button')) return clear()
    if (row !== active) {
      const copy = one('.hover-shot img', row).cloneNode()
      copy.loading = 'eager'
      preview.classList.toggle('project', row.matches('.project-row'))
      preview.replaceChildren(copy)
      preview.classList.add('show')
      active = row
      x = px
      y = py
    }
    const half = preview.offsetWidth / 2
    goalX = Math.max(half + 6, Math.min(innerWidth - half - 6, px))
    goalY = py
    if (!frame) frame = requestAnimationFrame(paint)
  }
  function schedulePreview() {
    if (pointer && !hitFrame) hitFrame = requestAnimationFrame(refresh)
  }
  function resetPreview() {
    pointer = null
    clear()
  }
  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return resetPreview()
    pointer = { x: event.clientX, y: event.clientY }
    schedulePreview()
  }, { passive: true })
  document.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget) resetPreview()
  })
  document.addEventListener('pointercancel', resetPreview)
  document.addEventListener('click', resetPreview)
  window.addEventListener('scroll', schedulePreview, { passive: true })
  window.addEventListener('resize', schedulePreview)
  window.addEventListener('blur', resetPreview)
}

const cutaway = one('.cutaway')
const washes = one('.case-page,.agency-page,.contact-page,.topic-page')
const projectFeature = one('.showcase')
const topicTint = washes?.classList.contains('topic-page')
  ? getComputedStyle(washes).getPropertyValue('--topic-tint').split(',').map(Number)
  : null
const portraits = all('.story-photo,.service-image,.story-media,.tile .picture')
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
  const y = Math.max(scrollY, 0)
  if (washes) {
    const returnColor = cutaway
      ? 1 -
        clamp(
          Math.abs(cutaway.getBoundingClientRect().top + cutaway.offsetHeight / 2 - h / 2) /
            (h * 0.81),
        )
      : 0
    const mix = motion ? Math.min(1 - returnColor, clamp(y / (h * 0.93))) : 1
    const hue = washes.classList.contains('case-page')
      ? [255, 204, 204]
      : washes.classList.contains('topic-page')
        ? topicTint
        : washes.classList.contains('contact-page')
          ? [255, 222, 174]
          : [255, 185, 235]
    const base = [234, 232, 228]
    const color = hue.map((v, i) => Math.round(v + (base[i] - v) * mix))
    washes.style.backgroundColor = 'rgb(' + color.join(',') + ')'
  }
  if (projectFeature) {
    const r = projectFeature.getBoundingClientRect()
    // The three project frames meet at different speeds as the example comes into view.
    const distance = motion ? clamp((r.top + r.height * .36 - h * .23) / (h * .87)) : 0
    projectFeature.style.setProperty('--approach', distance * distance)
  }
  for (const shot of portraits) {
    const rect = shot.getBoundingClientRect()
    if (rect.bottom < 0 || rect.top > h) continue
    const delta = motion ? clamp((h - rect.top) / (h + rect.height)) - 0.5 : 0
    shot.style.setProperty('--drift', delta * 14 + '%')
  }
  for (const strip of spreads) {
    const rect = strip.getBoundingClientRect()
    const progress = motion ? clamp((h * 0.7 - rect.top) / (h * 0.98)) : 0
    strip.style.setProperty('--separation', progress)
  }
  for (const box of expanding) {
    const rect = box.getBoundingClientRect()
    const progress = motion ? clamp((rect.top - h * 0.04) / (h * 0.71)) : 0
    box.style.setProperty('--zoom', 1 + progress * 0.255)
    box.style.setProperty('--inset', progress * (box.closest('.case-head,.article') ? 9 : 6) + '%')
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

const serviceRail = one('#service-track')
if (serviceRail) {
  const items = all('.service-item', serviceRail)
  const progress = one('.rail-progress')
  const next = one('.next-service')
  function shift() {
    const max = serviceRail.scrollWidth - serviceRail.clientWidth
    progress.style.setProperty('--shift', max > 0 ? clamp(serviceRail.scrollLeft / max) : 0)
  }
  next.onclick = () => {
    const itemWidth = items[1].offsetLeft - items[0].offsetLeft
    const index = (Math.round(serviceRail.scrollLeft / itemWidth) + 1) % items.length
    serviceRail.scrollTo({ left:index * itemWidth, behavior:reduced.matches ? 'instant' : 'smooth' })
  }
  serviceRail.addEventListener('scroll', shift, {passive:true})
  window.addEventListener('resize', shift)
  shift()
}

// These checks only use illustrative values on the page. They never submit a form.
const study = one('[data-study]')
if (study) {
  const fields = all('input,select', study)
  const output = one('output', study)
  const rules = {
    'salt-anchor-inn': (room, dogs) => {
      const cap = [1,2,0][room]
      if (!dogs) return 'No pet charge. Check availability for your dates.'
      if (dogs > cap) return dogs > 2 ? 'No room accepts three dogs. Contact the inn before paying.' : 'Choose the garden suite instead. It allows two dogs.'
      return 'Room suitable. Add £' + dogs * 15 + ' for the whole stay.'
    },
    'northfield-analytics': (stores, group) => group || stores > 5
      ? 'Network · £' + (120 + Math.max(stores-5,0)*12) + ' per month. ' + (group ? 'Includes the group report.' : 'Covers all ' + stores + ' stores.')
      : stores === 1 ? 'Single · £30 per month for one store.' : 'Team · £90 per month for up to five stores.',
    'still-point-studio': (level,pace) => [
      'Start with Foundations. Allow ten minutes for a mat and a walk-through of each pose.',
      'Try Intro Flow. The teacher demonstrates each transition before the group picks up speed. Mats supplied.',
      'Choose Slow Stretch. Bring a towel and pick up two blocks at the door.',
      'Join Flow. The session moves through familiar poses without a demonstration. Bring a mat.'
    ][level*2+pace],
    'patel-sons-heating': (area,job) => area === 2 ? 'Outside this route. Check another local provider.' :
      area && job ? 'BD2 covers maintenance only. Repair visits are outside this route.' :
      job ? 'BD1 is on the repair route. Call to confirm an available time.' : 'Maintenance is available in this district. Request the next service date.',
    'castellan-software': (page,map) => {
      const destination=['/support/billing','/support/export','/support/password'][page]
      if (!map && page===0) return 'Two hops · 301 → /help/invoices → 301 → ' + destination + ' → 200'
      if (!map && page===1) return '404 · No destination. Map this article to ' + destination + '.'
      return 'One hop · 301 → ' + destination + ' → 200'
    },
    'content-workspace': (source,approval) => ['Hold the draft. Add the source for the claim.', 'Hold the draft. Check the latest edition and update the claim.', approval ? 'Ready for the publisher’s final check.' : 'Send the sourced draft to the editor.'][source],
    'ember-oak': (day,dinner) => day===2 ? 'Closed Monday. The next lunch sitting is Tuesday.' :
      dinner ? 'Dinner menu. The weekday lunch offer has ended for the day.' :
      day ? 'Saturday brunch menu. The weekday offer is unavailable.' : 'Tuesday lunch offer available from noon to 2 pm.',
    'furniture-modular-sofas': (door,carton) => {
      const gap=door-carton
      if (gap<0) return 'Package exceeds the opening by '+(-gap)+' cm. Ask about smaller modules.'
      return gap+' cm clearance. '+(gap<5 ? 'Check the opening with the delivery team.' : 'The straight opening passes. Check the turns next.')
    },
    'greenleaf-supplies': (quantity,size) => {
      const pack = size ? 24 : 12, count = Math.ceil(quantity / pack)
      return count+(count===1?' pack':' packs')+' · '+count*pack+' items · '+(count*pack-quantity)+' spare · £'+count*(size?32:18)
    },
    'lumen-creative': (approval,test) => approval===2 ? 'Request fresh approval for the edited copy.' : !approval ? 'Wait for client sign-off.' : !test ? 'Run the release test against the approved version.' : 'Both checks passed. Hand over to the release owner.',
    'restaurant-private-events': (guests,standing) => guests<=(standing?20:12) ? 'Library · confirm your date with the events team.' : guests<=(standing?40:24) ? 'Hall · confirm your date with the events team.' : 'Neither room fits this layout. Ask about a different arrangement.',
    'retail-discovery': (branch,size) => {
      const count = [[3,0,0],[1,2,0]]
      return count[branch][size] ? count[branch][size]+' in stock. Request a hold before travelling.' :
        count[1-branch][size] ? 'Sold out here. Station Road has two in this size.' : 'Sold out at both branches in this size.'
    },
    'saas-answers': (owner,format) => !owner ? 'Ask the account owner for an export before cancelling.' :
      ['Download the records as CSV. This file excludes attachments.', 'Download the ZIP archive of attachments separately.', 'Download both the CSV records and the ZIP archive. Check both files before closing the account.'][format],
    'saas-onboarding-activation': (source,recipient) => !source ? 'Connect a data source to build your report.' : source===1 ? 'Preview only. Switch to your connected source before sending.' : !recipient ? 'Add and confirm a recipient.' : 'Review the finished report and recipient before sending.',
    'fashion-collection-launch': (width,layer) => {
      const target=width+(layer?3:0), match=[50,54,58,62].find(w=>w>=target)
      return 'Target width '+target+' cm. '+(match ? 'Closest available width at or above target is '+match+' cm.' : 'No listed width meets the target.')
    },
  }
  function checkStudy() {
    if (fields.some(f=>!f.validity.valid)) {
      output.textContent = 'Enter a whole number within the limits shown.'
      return
    }
    output.textContent=rules[study.dataset.study](...fields.map(f=>Number(f.value)))
  }
  study.addEventListener('input',checkStudy)
  one('button',study).onclick=()=>{
    for (const field of fields) field.value=field.dataset.initial
    checkStudy()
  }
  checkStudy()
}


const form = one('#project')
if (form) {
  const submit = one('[type=submit]', form),
    alert = one('[role=alert]', form)
  const params = new URLSearchParams(location.search)
  const summary = one('[data-plans]')
  const plan = summary && JSON.parse(summary.dataset.plans).find(p => p.key === params.get('plan'))
  const services = plan?.services ?? [params.get('service')]
  for (const input of all('[name=service]', form)) if (services.includes(input.value)) input.checked = true
  if (plan) {
    summary.hidden = false
    one('strong', summary).textContent = plan.text
    const message = one('textarea[name=project]', form)
    if (!message.value) message.value = plan.text + '\n'
  }
  const chat = form.closest('.contact-choices')
  if (chat) {
    for (const input of all(':scope > label input', form)) input.placeholder = ' '
    const panels = all(':scope > label, :scope > fieldset, :scope > .send-brief', form)
    const controls = one('.step-controls', chat)
    const dots = one('.progress-dots', controls)
    const next = one('.next-step', controls)
    const back = one('.back-step', controls)
    const review = one('.review-brief', chat)
    const last = panels.length - 1
    panels[last].prepend(review)
    controls.hidden = false
    form.noValidate = true
    let current = 0
    dots.setAttribute('aria-valuemin', '1')
    dots.setAttribute('aria-valuemax', panels.length)
    for (const step of panels) dots.append(document.createElement('span'))
    for (const field of all('[name=service]', form)) {
      if (field.value === chat.dataset.focus) field.checked = true
    }
    function showStep(step, focus = true) {
      current = step
      panels.forEach((panel, i) => {
        panel.hidden = i !== current
        dots.children[i].classList.toggle('now', i === current)
      })
      dots.setAttribute('aria-valuenow', step + 1)
      back.hidden = !step
      next.hidden = step === last
      review.hidden = step !== last
      alert.textContent = ''
      const panel = panels[step]
      if (step === last) {
        const answers = one('dl', review)
        answers.replaceChildren()
        for (const part of panels.slice(0, last)) {
          const value = part.matches('fieldset')
            ? all('input:checked + span', part).map(el => el.textContent).join(', ')
            : one('input,textarea', part).value.trim()
          if (!value) continue
          const label = document.createElement('dt'), answer = document.createElement('dd')
          label.textContent = part.matches('fieldset') ? one('legend', part).firstChild.textContent : part.firstChild.textContent
          answer.textContent = value
          answers.append(label, answer)
        }
      }
      if (!focus) return
      if (!reduced.matches) panel.animate([{opacity:0,translate:'0 10px'}, {opacity:1,translate:'none'}], {duration:280})
      ;(step === last ? review : one('input,textarea', panel)).focus({preventScroll:true})
      if (panel.getBoundingClientRect().bottom > innerHeight - 100 || panel.getBoundingClientRect().top < 92)
        panel.scrollIntoView({block:'center', behavior:reduced.matches ? 'instant' : 'smooth'})
    }
    function forward() {
      const field = one('input,textarea', panels[current])
      if (field?.required) field.value = field.value.trim()
      if (current < last && (!field || field.reportValidity())) showStep(current + 1)
    }
    back.onclick = () => showStep(current - 1)
    next.onclick = forward
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing && e.target.matches('input') && current < last) {
        e.preventDefault()
        forward()
      }
    })
    form.onsubmit = (event) => {
      const invalid = panels.findIndex(step => one(':invalid', step))
      if (current !== last || invalid >= 0) {
        event.preventDefault()
        event.stopImmediatePropagation()
        if (current < last) forward()
        else {
          showStep(invalid)
          one(':invalid', panels[invalid]).reportValidity()
        }
      }
    }
    showStep(0, false)
  }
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
      if (chat) one('.step-controls', chat).hidden = true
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
  if (reduced.matches) {
    animation.skipTransition()
    return
  }
  const out = event.type === 'pageswap'
  const target = out ? event.activation?.entry?.url : window.navigation?.activation?.from?.url
  if (!target) return
  const other = new URL(target).pathname
  const cover = one('.case-head .panorama,.article .panorama,.solution-film')
  const link = all('main a').find(
    (a) =>
      a.pathname === other &&
      a.getBoundingClientRect().top < innerHeight &&
      a.getBoundingClientRect().bottom > 0 &&
      one('.story-media,.story-photo,.picture,.service-image', a),
  )
  const media = link ? one('.story-media,.story-photo,.picture,.service-image', link) : cover
  if (
    media &&
    media.getBoundingClientRect().top < innerHeight &&
    media.getBoundingClientRect().bottom > 0
  ) {
    // Only pair gallery covers when moving between a listing and its detail.
    const list = ['/work', '/', '/insights', '/services', '/about'].includes(other)
    if (!link && !list) return
    media.style.viewTransitionName = 'editorial-media'
    const clean = () => media.style.removeProperty('view-transition-name')
    animation.finished.then(clean, clean)
  }
}
window.addEventListener('pageswap', onPageChange)
window.addEventListener('pagereveal', onPageChange)
