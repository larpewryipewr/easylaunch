import { readPack, packs } from './mods.js'
const $ = (id) => document.getElementById(id)
const V = ['1.4', '1.3', '1.2', '1.1.2', '1.1.1', '1.1', '1.0', '0.1.2']
const editions = [
  'Большие города',
  'Большое путешествие',
  'Новые горизонты',
  'Дуэли и RP',
  'Новогодняя охота',
  'Зимняя ферма',
  'Первая арена',
  'Архивная сборка',
]
const paths = {
  home: 'M3 10 12 3 21 10V21H15V14H9V21H3Z',
  layers: 'M2 7 12 2 22 7 12 12Z M2 12 12 17 22 12 M2 17 12 22 22 17',
  box: 'M2 7 12 2 22 7V17L12 22 2 17ZM2 7 12 12 22 7M12 12V22',
  ring: 'M3 10A9 9 0 1 1 3 15 M3 15 9 13A4 4 0 1 0 10 9L5 4',
  tool: 'M14 4A6 6 0 0 1 20 3L16 7 18 9 22 5A6 6 0 0 1 14 13L6 21A2.8 2.8 0 0 1 2 17L10 9Q9 6 11 4Z',
  code: 'M7 6 1 12 7 18M17 6 23 12 17 18M14 3 10 21',
  download: 'M12 2V16 M6 10 12 16 18 10 M3 16V21H21V16',
  play: 'M6 4 20 12 6 20Z',
  arrow: 'M3 12H21M14 5L21 12 14 19',
}
const svg = (k) =>
  `<svg viewBox="0 0 24 24" fill="${k === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="${paths[k]}"/></svg>`
document
  .querySelectorAll('[data-icon]')
  .forEach((a) => a.insertAdjacentHTML('afterbegin', svg(a.dataset.icon)))
const view = $('view'),
  modal = $('modal'),
  repo = 'https://github.com/larpewryipewr/easylaunch'
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const button = (href, label, primary = false) =>
  `<a class="btn ${primary ? 'primary' : ''}" href="${esc(href)}">${label}</a>`
const bar = (t, path, label) =>
  `<div class="bar"><h2>${t}</h2>${path ? `<a href="#${path}">${label} ${svg('arrow')}</a>` : ''}</div>`
const tile = (href, title, sub, cover, tag) =>
  `<a class="tile" href="${esc(href)}"><div class="cover">${cover}<span class="tag">${tag}</span></div><div class="info"><h3>${esc(title)}</h3><p>${esc(sub)}</p></div></a>`
const art = (id) => `<img alt="" src="art/${id}.webp">`
const local = location.hostname === '127.0.0.1' && location.port === '48143'
const webGame = (v) =>
  v === '1.4' && !local && location.hostname.endsWith('.github.io')
    ? 'https://larpewryipewr.github.io/perobah/play.html'
    : 'games/' + v + '.html'
const titles = {
  home: 'Главная',
  library: 'Библиотека версий',
  perobah: 'ПероБах!',
  qitin: 'Мастерская',
  minecraft: 'Minecraft',
  modrinth: 'Modrinth',
  install: 'Скачать EasyLauncher',
  editor: 'Редактор модов',
}
let version = localStorage.lastPB || '1.4'
if (!V.includes(version)) version = '1.4'
$('close').onclick = () => modal.close()
function show(html) {
  $('detail').innerHTML = html
  if (!modal.open) modal.showModal()
}
function home() {
  view.innerHTML =
    `<section class="hero"><img class="bird" src="art/hero.webp" alt=""><div class="label" id="edition"></div><h1>ПероБах!</h1><p id="intro"></p><div class="row"><a class="btn primary" id="start">${svg('play')} Играть</a><select aria-label="Версия игры" id="version">${V.map((v) => `<option value="${v}">Версия ${v}</option>`).join('')}</select></div></section>` +
    bar('Мастерская Qitin', 'qitin', 'Все моды') +
    `<div class="grid">${packCard(packs[0], 0)}${packCard(packs[1], 1)}${packCard(packs[2], 2)}</div>` +
    bar('Библиотека', 'library', 'Все версии') +
    `<div class="row">${button('#minecraft', svg('box') + ' Minecraft')}${button('#modrinth', svg('ring') + ' Modrinth')}${button('#install', svg('download') + ' EasyLauncher')}</div>`
  $('version').value = version
  $('version').onchange = () => {
    version = $('version').value
    localStorage.lastPB = version
    $('start').href = webGame(version)
    $('edition').textContent = version + '   /   ' + editions[V.indexOf(version)]
    $('intro').textContent =
      version === '1.4'
        ? 'Строй города, меняй физику с модами Qitin и играй с друзьями в 3D.'
        : 'Архивная версия с отдельным профилем на этом устройстве.'
  }
  $('version').onchange()
}
function library() {
  view.innerHTML = `<h1>ПероБах!</h1><p>Выбери сборку для запуска или скачай автономный HTML. Для старых версий используются отдельные локальные профили. Сетевые функции старых версий могут быть недоступны.</p><div class="list">${V.map((v, i) => `<div class="entry">${art(['map16', 'map10', 'map14', 'captain', 'fox', 'map15', 'hero', 'dj'][i])}<div><h3>${v} · ${editions[i]}</h3><p>${i ? 'Архив' : 'Актуальная версия · Qitin'}</p></div><a class="btn" aria-label="Скачать ${v}" href="games/${v}.html" download="Perobah-${v}.html">${svg('download')}</a>${button(webGame(v), 'Играть', !i)}</div>`).join('')}</div>${button('https://larpewryipewr.github.io/perobah/#get', 'Сборки для ПК и телефона')}`
}
const names = ['Лунная гравитация', 'Крепкие стены', 'Суперскорость', 'Хрупкий мир']
const help = [
  'Гравитация ×0,44 · Прыжок ×1,15',
  'Прочность построек ×3',
  'Скорость ×1,6 · Прыжок ×1,25',
  'Прочность ×0,5 · Гравитация ×1,3',
]
function packCard(p, i) {
  return tile(
    '#qitin/' + i,
    names[i] || p.name,
    help[i] || 'Мой мод',
    art(['map16', 'map17', 'map12', 'map15'][i] || 'map10'),
    'ПероБах! 1.4',
  )
}
function custom() {
  try {
    return JSON.parse(localStorage.qitinPacks || '[]').map(readPack)
  } catch {
    return []
  }
}
function tabs(m) {
  return `<h2>Qitin - моды на Minecraft и ПероБах</h2><div class="tabs"><a class="${m ? '' : 'on'}" href="#qitin">ПероБах!</a><a class="${m ? 'on' : ''}" href="#modrinth">Minecraft · Modrinth</a><a href="#editor">＋ Создать мод</a></div>`
}
function savePack(p) {
  const list = custom()
  list.unshift(readPack(p))
  localStorage.qitinPacks = JSON.stringify(list.slice(0, 64))
  location.hash = 'qitin/4'
  render()
}
function qitin(i) {
  const list = packs.concat(custom())
  view.innerHTML =
    tabs(false) +
    `<div class="grid">${list.map(packCard).join('')}</div><div class="panel"><div class="row"><button id="open">Импорт JSON</button>${button(repo + '/issues/new?template=qitin.yml', 'Предложить мод')}</div><input hidden type="file" id="file" accept=".json"><p>Скачай мод и выбери Qitin → Загрузить мод в игре или запусти его сразу. Моды действуют в песочнице и RP. Файлы из редактора хранятся на этом устройстве. Для каталога отправь JSON на проверку через GitHub.</p></div>`
  $('open').onclick = () => $('file').click()
  $('file').onchange = async (e) => {
    try {
      let f = e.target.files[0]
      if (!f) return
      if (f.size > 2048) throw Error()
      savePack(JSON.parse(await f.text()))
    } catch {
      show('<h3>Проверь формат Qitin и размер до 2 КБ.</h3>')
    }
  }
  if (!Number.isInteger(i) || !list[i]) return
  const p = list[i],
    json = JSON.stringify(p, null, 2)
  show(
    `<h2>${esc(names[i] || p.name)}</h2><p>ПероБах! 1.4 · ${esc(p.name)}</p><div class="panel">Гравитация ×${p.gravity} · Скорость ×${p.speed}<br>Прыжок ×${p.jump} · Прочность ×${p.strength}</div><p>После запуска нажми «Играть». В комнате правила задаёт ведущий.</p><div class="row">${button(webGame('1.4') + '#qitin=' + encodeURIComponent(json), 'Играть с модом', true)}<a class="btn" href="data:application/json;charset=utf-8,${encodeURIComponent(json)}" download="Qitin-${i}.json">Скачать JSON</a>${i >= 4 ? '<button id="delete">Убрать из моих модов</button>' : ''}</div>`,
  )
  if (i >= 4)
    $('delete').onclick = () => {
      const mine = custom()
      mine.splice(i - 4, 1)
      localStorage.qitinPacks = JSON.stringify(mine)
      modal.close()
    }
}
modal.onclose = () => {
  if (location.hash.startsWith('#qitin/')) history.replaceState(null, '', '#qitin')
}
function editor() {
  view.innerHTML = `<h2>Новый мод для ПероБах!</h2><form class="panel" id="create"><label>Название<input name="name" maxlength="42" required placeholder="Моя планета"></label><div class="editor">${[
    ['gravity', 'Гравитация', 0.35, 2],
    ['speed', 'Скорость', 0.6, 1.8],
    ['jump', 'Прыжок', 0.6, 1.6],
    ['strength', 'Прочность', 0.5, 4],
  ]
    .map(
      ([k, t, min, max]) =>
        `<label>${t}<input required type="number" step=".01" min="${min}" max="${max}" value="1" name="${k}"></label>`,
    )
    .join(
      '',
    )}</div><label>Цвет неба<input type="color" name="sky" value="#89baff"></label><p>1 означает обычную физику. Сохранённый мод можно скачать и передать друзьям.</p><button class="primary">Сохранить в Qitin</button></form>`
  $('create').onsubmit = (e) => {
    e.preventDefault()
    let p = Object.fromEntries(new FormData(e.target))
    for (const k of ['gravity', 'speed', 'jump', 'strength']) p[k] = Number(p[k])
    try {
      savePack({ ...p, format: 'qitin-1' })
    } catch {
      show('<h3>Проверь параметры мода</h3>')
    }
  }
}
const mcSite = 'https://www.minecraft.net/download',
  mrSite = 'https://modrinth.com/app'
const native = (app, label, url) =>
  local ? `<button class="primary" data-launch="${app}">${label}</button>` : button(url, label, true)
function minecraft() {
  view.innerHTML = `<section class="panel"><div class="kicker">Java Edition</div><h1>Minecraft</h1><p>Для игры нужен свой аккаунт с доступом к Minecraft. Выбери версию в официальном лаунчере в разделе «Установки» или создай профиль в Modrinth App.</p><div class="row">${native('minecraft', local ? 'Запустить Minecraft Launcher' : 'Скачать Minecraft Launcher', mcSite)}${button('#modrinth', 'Найти моды')}</div></section>
 <div class="panel"><h2>Modrinth App</h2><p>Собирай профили с разными загрузчиками. Для автоматической установки зависимостей найди выбранный мод в приложении.</p>${native('modrinth', local ? 'Запустить Modrinth App' : 'Скачать Modrinth App', mrSite)}</div>
 <div class="panel"><h3>Версия для поиска модов</h3><p>Этот выбор применяется к каталогу Qitin. Установки Minecraft остаются в официальном лаунчере.</p><div class="row"><select id="mcVersion" aria-label="Версия Minecraft"></select>${button('#modrinth', 'Подобрать моды')}</div></div>`
  loadVersions($('mcVersion'))
}
async function request(path) {
  const r = await fetch('https://api.modrinth.com/v2/' + path, { signal: AbortSignal.timeout(14000) })
  if (!r.ok) throw Error('HTTP ' + r.status)
  return r.json()
}
async function loadVersions(select) {
  const prev = localStorage.mc || ''
  function fill(list) {
    select.replaceChildren(new Option('Все версии', ''))
    for (const v of new Set([prev, ...list])) if (v) select.add(new Option(v, v))
    select.value = prev
  }
  fill(['1.21.8', '1.21.5', '1.21.4', '1.21.1', '1.20.1', '1.19.2', '1.18.2', '1.16.5', '1.12.2'])
  select.onchange = () => {
    localStorage.mc = select.value
  }
  try {
    const items = await request('tag/game_version')
    if (select.value === prev) fill(items.filter((x) => x.version_type === 'release').map((x) => x.version))
  } catch {}
}
function modrinth() {
  view.innerHTML =
    tabs(true) +
    `<form class="row" id="search"><input aria-label="Поиск модов" placeholder="Например, Sodium" maxlength="80" id="query"><select aria-label="Версия Minecraft" id="mcVersion"></select><select id="loader" aria-label="Загрузчик"><option value="">Все загрузчики</option><option>Fabric</option><option>Forge</option><option>NeoForge</option><option>Quilt</option></select><button class="primary">Найти</button></form>
 <p class="note">Каталог Modrinth · Java Edition · <a class="link" href="https://modrinth.com/mods">Открыть на Modrinth ↗</a></p><div id="results" class="list"></div><button hidden id="more">Показать ещё</button>`
  loadVersions($('mcVersion'))
  $('loader').value = localStorage.loader || ''
  $('query').value = sessionStorage.query || ''
  const results = $('results'),
    more = $('more')
  let seq = 0,
    offset = 0
  async function search(append) {
    const q = $('query').value.trim(),
      v = $('mcVersion').value,
      l = $('loader').value.toLowerCase(),
      n = ++seq
    localStorage.loader = $('loader').value
    localStorage.mc = v
    sessionStorage.query = q
    const facets = [['project_type:mod']]
    if (v) facets.push(['versions:' + v])
    if (l) facets.push(['categories:' + l])
    if (!append) {
      offset = 0
      results.textContent = 'Поиск на Modrinth…'
    }
    more.hidden = true
    try {
      const data = await request(
        'search?' + new URLSearchParams({ query: q, limit: 12, offset, facets: JSON.stringify(facets) }),
      )
      if (n !== seq) return
      if (!append) results.textContent = ''
      if (!data.hits.length) results.textContent = 'Для этого фильтра модов нет.'
      for (const m of data.hits) {
        let row = document.createElement('div')
        row.className = 'entry'
        let img = String(m.icon_url || '').startsWith('https://cdn.modrinth.com/')
          ? `<img alt="" loading="lazy" src="${esc(m.icon_url)}">`
          : '<div class="box">' + svg('box') + '</div>'
        row.innerHTML =
          img +
          `<div><h3>${esc(m.title)}</h3><p>${esc(m.author)} · ${Number(m.downloads).toLocaleString('ru')} загрузок</p><p>${esc(m.description)}</p></div><button>Версии</button>`
        row.querySelector('button').onclick = () => files(m, v, l)
        results.append(row)
      }
      offset += data.hits.length
      more.hidden = offset >= data.total_hits
    } catch {
      if (n === seq)
        results.innerHTML =
          'Не удалось загрузить каталог. Повтори поиск или открой сайт Modrinth.' +
          button('https://modrinth.com/mods?q=' + encodeURIComponent(q), 'Открыть поиск')
    }
  }
  $('search').onsubmit = (e) => {
    e.preventDefault()
    search(false)
  }
  more.onclick = () => search(true)
  search(false)
}
async function files(m, v, l) {
  const url = 'https://modrinth.com/mod/' + encodeURIComponent(m.slug)
  show(
    `<h2>${esc(m.title)}</h2><p>Выбери файл для своей версии игры и загрузчика. Проверь зависимости на странице проекта. Загружай моды только от авторов, которым доверяешь.</p><div class="row">${button(url, 'Проект ↗')}${native('modrinth', local ? 'Открыть Modrinth' : 'Modrinth App', mrSite)}</div><div class="list" id="versions">Загрузка…</div>`,
  )
  const target = $('versions')
  try {
    const params = new URLSearchParams()
    if (v) params.set('game_versions', JSON.stringify([v]))
    if (l) params.set('loaders', JSON.stringify([l]))
    const vs = await request('project/' + encodeURIComponent(m.project_id) + '/version?' + params)
    target.textContent = ''
    for (const release of vs.slice(0, 40)) {
      const f = release.files.find((f) => f.primary) || release.files[0]
      if (!f?.url.startsWith('https://cdn.modrinth.com/data/')) continue
      target.insertAdjacentHTML(
        'beforeend',
        `<div class="entry"><div>${esc(release.version_number)}<p>${esc(release.loaders.join(', '))} · ${esc(release.game_versions.join(', '))} · ${esc(release.version_type)}</p><p>${esc(f.filename)}</p></div>${button(f.url, 'Скачать')}</div>`,
      )
    }
    if (!target.children.length) target.textContent = 'Нет подходящих файлов. Измени версию или загрузчик.'
  } catch {
    target.textContent = 'Открой версии на странице проекта.'
  }
}
document.addEventListener('click', async (e) => {
  const k = e.target.closest('[data-launch]')?.dataset.launch
  if (!local || !k) return
  try {
    const r = await fetch('/start/' + k, { method: 'POST', headers: { 'X-EasyLauncher': '1' } })
    if (!r.ok) throw Error()
  } catch {
    show(
      '<h2>Приложение не найдено</h2><p>Установи его с официального сайта или открой вручную.</p>' +
        button(k === 'minecraft' ? mcSite : mrSite, 'Скачать'),
    )
  }
})
function install() {
  const url = 'https://raw.githubusercontent.com/larpewryipewr/easylaunch/downloads/'
  view.innerHTML = `<h1>EasyLauncher</h1><p>Восемь версий ПероБах!, редактор Qitin и каталог Modrinth. Архив для компьютера содержит все версии игры. Для сетевых функций нужен интернет.</p><div class="row">${button(url + 'EasyLauncher-Windows.zip', 'Windows x64', true)}${button(url + 'EasyLauncher-Fedora.tar.gz', 'Fedora x86_64', true)}${button(repo, 'GitHub')}</div><div class="panel"><h3>Запуск</h3><p>Распакуй архив и открой EasyLauncher.exe или запусти ./EasyLauncher в Fedora. Интерфейс откроется в браузере. Оставь программу запущенной на время игры.</p><p>На телефоне пользуйся веб-версией. Minecraft и Modrinth App устанавливаются отдельно. EasyLauncher — независимый проект.</p>${button(url + 'SHA256SUMS.txt', 'Контрольные суммы')}</div>`
}
function render() {
  let [route, num] = location.hash.slice(1).split('/')
  if (!Object.hasOwn(titles, route)) route = 'home'
  if (modal.open) modal.close()
  $('crumb').textContent = titles[route]
  $('status').textContent = local ? 'Версия для ПК' : 'Веб-версия'
  for (const el of document.querySelectorAll('aside a')) el.classList.toggle('on', el.hash === '#' + route)
  ;({
    home,
    library,
    perobah: library,
    minecraft,
    modrinth,
    install,
    editor,
    qitin: () => qitin(Number(num)),
  })[route]()
  window.scrollTo(0, 0)
}
addEventListener('hashchange', render)
render()
