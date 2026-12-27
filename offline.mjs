import { errorPages } from './src/not-found.mjs'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { pages, render } from './src/pages.mjs'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync } from 'node:fs'
const localFiles = process.argv.includes('--folder')
const cache = '.preview-media/'
if(!localFiles) mkdirSync(cache, { recursive: true })
for (const name of localFiles ? [] : readdirSync('assets')) {
  const still = name.endsWith('.webp')
  if (!still && (!name.endsWith('.mp4') || name === 'film.mp4')) continue
  const [width, crf] =
    name === 'trailer.mp4'
      ? [1088, 24]
      : name === 'portrait.mp4'
        ? [480, 27]
        : name === 'mobile.mp4'
          ? [960, 27]
          : [624, 25]
  const settings = still
    ? ['-vf', "scale='min(980,iw)':-2", '-c:v', 'libwebp', '-quality', '74']
    : [
        '-vf',
        'scale=' + width + ':-2',
        '-threads',
        '4',
        '-preset',
        'fast',
        '-crf',
        String(crf),
        '-g',
        '50',
        '-c:v',
        'libx264',
        '-c:a',
        'copy',
        '-movflags',
        '+faststart',
      ]
  execFileSync('ffmpeg', [
    '-v',
    'error',
    '-nostdin',
    '-y',
    '-i',
    'assets/' + name,
    ...settings,
    cache + name,
  ])
}
const read = (path) => readFileSync('assets/' + path, 'utf8')
const dataURL = (name, type) => {
  if(localFiles) return './assets/'+name
  const file = existsSync(cache + name) ? cache + name : 'assets/' + name
  return 'data:' + type + ';base64,' + readFileSync(file).toString('base64')
}
const css = read('site.css')
  .replace('url(arrow.svg)', 'url(' + dataURL('arrow.svg', 'image/svg+xml') + ')')
  .replace(
    /url\((fonts\/[\w-]+\.woff2)\)/g,
    (_, name) => 'url(' + dataURL(name, 'font/woff2') + ')',
  )
const scripts = read('site.js')
  .split("  form.addEventListener('submit'")[0]
  .replaceAll('location.search', 'route.search')
  .replaceAll('location.hash', 'route.hash')
  .replace(/(window|document|reduced)\.addEventListener\(/g, 'listen($1, ')
  .replaceAll('new IntersectionObserver(', 'observe(')
const langCopy = {
  en: [
    'Preview mode. Save your answers on this device or open the live contact page to send an enquiry.',
    'Save brief',
    'Contact online',
  ],
  fr: [
    'Aperçu hors ligne. Vos informations restent sur cet appareil.',
    'Enregistrer',
    'Contact en ligne',
  ],
  it: [
    'Anteprima offline. I tuoi dati rimangono su questo dispositivo.',
    'Salva progetto',
    'Contatti online',
  ],
  nl: ['Offline voorbeeld. Je gegevens blijven op dit apparaat.', 'Opslaan', 'Online contact'],
  de: [
    'Offline-Vorschau. Ihre Daten bleiben auf diesem Gerät.',
    'Anfrage speichern',
    'Online-Kontakt',
  ],
  ru: [
    'Просмотр без интернета. Данные остаются на вашем устройстве.',
    'Сохранить',
    'Связаться онлайн',
  ],
}
const assets = {},
  screens = {}
const assetName = (name) =>
  localFiles ? name : name === 'film.mp4' ? 'mobile.mp4' : name
for (const [path, meta] of Object.entries({ ...pages, ...errorPages })) {
  const html = render(path)
  const [, cls, body] = html.match(/<body class="([^"]*)">([\s\S]+)<\/body>/)
  const [note, save, send] = langCopy[meta.lang]
  const content = body
    .replace(/href="(\/[^"]*)"/g, 'href="#$1"')
    .replace(/href="#(?!\/)([^"]*)"/g, (_, id) => 'href="#' + path + '#' + id + '"')
    .replace(/href="https:\/\//g, 'target="_blank" rel="noopener noreferrer" href="https://')
    .replace('action="/api/contact" method="post"', 'action="#/contact" method="post"')
    .replace(
      /<p class="fineprint">.*?<\/p>\s*<button type="submit" class="button">.*?<\/button>/,
      '<p class="fineprint">' +
        note +
        '</p><div class="ctas"><button type="submit" class="button">' +
        save +
        '</button><a class="button button-outline" href="https://aureliumstudio.com' +
        (meta.lang === 'en' ? '/contact' : '/' + meta.lang + '/contact') +
        '#contact" target="_blank" rel="noopener noreferrer">' +
        send +
        '</a></div>',
    )
    .replace(/\/assets\/([a-z0-9-]+\.(webp|mp4))/g, (_, name, ext) => {
      const file = assetName(name)
      assets[file] ??= dataURL(file, ext === 'mp4' ? 'video/mp4' : 'image/webp')
      return '@@media/' + file
    })
  screens[path] = {
    html: content,
    cls,
    lang: meta.lang,
    title: html
      .match(/<title>(.*?)<\/title>/)[1]
      .replaceAll('&amp;', '&')
      .replaceAll('&quot;', '"'),
  }
}
const json = (p) => JSON.stringify(p).replace(/<\//g, '<\\/')
const still = screens['/'].html
  .replace(/@@media\/([a-z0-9-]+\.webp)/g, (_, id) => assets[id])
  .replace(/data-(?:src|mobile|portrait|stay|ocean)="@@media\/[^"]+"/g, '')
const license =
  ['manrope', 'dm-sans', 'newsreader'].map((font) => read('fonts/' + font + '-license.txt').replace(/[ \t]+$/gm, '')).join('\n') +
  '\n' +
  readFileSync('CREDITS.md', 'utf8')
const fallback = still.replace(
  /(<video class="trailer"[^>]+)>/,
  (_, tag) =>
    tag +
    '><source media="(prefers-reduced-motion: no-preference)" type="video/mp4" src="' +
    assets['trailer.mp4'] +
    '">',
)
delete assets['trailer.mp4']
const boot = `
const media=${json(assets)}
const screens=${json(screens)}
media['trailer.mp4']=document.querySelector('.trailer source').getAttribute('src')
const local={}
function mediaLink(name){
 if(local[name])return local[name]
 const data=media[name]
 if(!data.startsWith('data:video/'))return data
 const binary=atob(data.split(',')[1])
 const bytes=new Uint8Array(binary.length)
 for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i)
 return local[name]=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}))
}
function mount(route,controller){
 function listen(obj,event,handler){ obj.addEventListener(event,handler,{signal:controller.signal}) }
 function observe(...args){
   const ob = new IntersectionObserver(...args)
   controller.signal.addEventListener('abort',()=>ob.disconnect(),{once:true})
   return ob
 }
 ${scripts}
  form.addEventListener('submit',event=>{
   event.preventDefault()
   const content=Array.from(new FormData(form)).filter(([key,value])=>value&&key!=='website').map(([key,value])=>key+'  '+value).join('\\n')
   const file=new Blob(['Aurelium Studio\\n\\n'+content],{type:'text/plain;charset=utf-8'})
   const download=document.createElement('a')
   download.href=URL.createObjectURL(file)
   download.download='Aurelium-Brief.txt'
   download.click()
   setTimeout(()=>URL.revokeObjectURL(download.href),10000)
  })
 }
}
let previous='',lifetime=null
function load(){
 const fragment=location.hash.slice(1)
 const route=new URL(fragment.startsWith('/')?fragment:'/','https://aureliumstudio.com/')
 const path=route.pathname.replace(/\\/+$/, '') || '/'
 const localError='/'+path.split('/')[1]+'/404'
 const wanted=Object.hasOwn(screens,path)?path:Object.hasOwn(screens,localError)?localError:'/404'
 const key=wanted+route.search
 if(previous!==key){
   lifetime?.abort()
   lifetime=new AbortController()
   document.querySelectorAll('video').forEach(v=>v.pause())
   const state=screens[wanted]
   document.title=state.title
   document.documentElement.lang=state.lang
   document.body.style.removeProperty('background-color')
   document.body.className=state.cls
   document.getElementById('site').innerHTML=state.html.replace(/@@media\\/([a-z0-9-]+\\.(?:mp4|webp))/g,(_,name)=>mediaLink(name))
   // A jump within the same page must keep its query and any unsaved form fields.
   if(route.search){
    const prefix='#'+wanted+'#'
    for(const link of document.querySelectorAll('#site a[href]')){
     const target=link.getAttribute('href')
     if(target.startsWith(prefix))link.setAttribute('href','#'+key+target.slice(prefix.length-1))
    }
   }
   window.scrollTo({top:0,behavior:'instant'})
   mount(route,lifetime)
   previous=key
 }
 if(route.hash)document.getElementById(route.hash.slice(1))?.scrollIntoView()
}
window.addEventListener('hashchange',()=>{
 const next=location.hash.slice(1).split('#')[0]
 if(document.startViewTransition&&previous!==next&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const art = Array.from(document.querySelectorAll('main a')).find(a=>a.getAttribute('href')==='#'+next&&a.getBoundingClientRect().top<innerHeight&&a.getBoundingClientRect().bottom>0&&a.querySelector('.story-media,.story-photo,.picture,.service-image'))
  const item=art?.querySelector('.story-media,.story-photo,.picture,.service-image')
  if(item)item.style.viewTransitionName='editorial-media'
  let incoming
  const animation=document.startViewTransition(()=>{
    load()
    incoming=document.querySelector('.case-head .panorama,.article .panorama,.solution-film')
    if(item&&incoming)incoming.style.viewTransitionName='editorial-media'
  })
  // Chromium may restore part of the old offset when it swaps the snapshots.
  // Only reset new interior routes, leaving anchors and the homepage alone.
  animation.ready.then(()=>requestAnimationFrame(()=>{
    if(previous===next && location.hash==='#'+next && document.body.classList.contains('inner'))
      window.scrollTo({top:0,behavior:'instant'})
  }),()=>{})
  animation.finished.then(()=>{incoming?.style.removeProperty('view-transition-name')})
 }
 else load()
})
if('scrollRestoration' in history)history.scrollRestoration='manual'
load()
`
const output = `<!doctype html><html lang="en-GB"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#eae8e4"><title>Aurelium Studio</title><style>${css} #site{display:contents}</style></head><body class="homepage"><div id="site">${fallback}</div><script type="text/plain" id="licences">${license}</script><script>${boot}</script></body></html>`
writeFileSync(localFiles?'index.html':'Aurelium-Cinematic.html',output)
console.log(
  Object.keys(pages).length,
  'pages',
  Object.keys(assets).length + 1,
  'embedded assets',
  Math.round((output.length / 1e6) * 10) / 10,
  'MB',
)
