const steps = document.querySelector("#steps")
const cards = document.querySelector("#cards")
const info = document.querySelector("#info")
const back = document.querySelector("#back")
const save = document.querySelector("#save")

const names = ["Транспорт", "Марка", "Модель", "Поломка"]
const questions = ["На чём ты ездишь?", "Кто производитель?", "Какая у тебя модель?", "Что сломалось?"]

let favorites = []
try {
  favorites = JSON.parse(localStorage.repairPaths || "[]")
} catch {
  // Если браузер запретил хранение, избранное работает до перезагрузки.
}

// В catalog.js для каждого вида транспорта записаны марки, модели и поломки.
function choices(path) {
  if (path.length === 0) return catalog.map(item => item[0])

  const transport = catalog.find(item => item[0] === path[0])
  const brands = transport[1]
  if (path.length === 1) return Object.keys(brands)
  if (path.length === 2) return brands[path[1]]
  return transport[2]
}

// Запоминаем выбор в адресе страницы, чтобы работала кнопка «Назад».
function go(path) {
  location.hash = path.map(encodeURIComponent).join("/")
}

function button(parent, label, action) {
  const b = document.createElement("button")
  b.textContent = label
  b.onclick = action
  parent.append(b)
  return b
}

function showInfo(title, text) {
  document.querySelector("#heading").textContent = title
  document.querySelector("#text").textContent = text

  info.showModal()
}

const article = document.querySelector("article")
const title = document.querySelector("#title")

function showProblem(path) {
  const [type, brand, model, issue] = path
  const guide = guides[type + "/" + issue]
  const key = JSON.stringify(path)
  const status = document.querySelector("#status")
  const fromFavorites = location.hash.endsWith("/favorites")
  const stepsList = [...guide.steps]
  let source = guide.source

  if (model === "Mi Electric Scooter 1S" && issue === "Не реагирует на газ") {
    stepsList[2] = "Проверь блокировку в приложении. У Xiaomi 1S курок начинает работать только после разгона свыше 4 км/ч. Отсутствие тяги на месте само по себе не означает поломку."
    source = "throttle"
  }

  title.textContent = issue
  document.title = issue + " — " + brand + " " + model
  article.hidden = false
  cards.hidden = true
  steps.hidden = true
  back.hidden = false
  back.textContent = fromFavorites ? "← В избранное" : "← К списку поломок"
  back.onclick = () => fromFavorites ? location.hash = "favorites" : go(path.slice(0,3))

  const intro = document.querySelector("#intro")
  intro.replaceChildren(picture(issue, 3))
  const description = document.createElement("div")
  const vehicle = document.createElement("strong")
  vehicle.textContent = brand + " " + model
  description.append(vehicle, "Общие шаги для этого вида транспорта. Сверь их с руководством своей модели и года выпуска.")
  intro.append(description)

  document.querySelector("#warning").textContent = guide.warning
  document.querySelector("#action").textContent = "Что делать по шагам"
  const list = document.querySelector("#instructions")
  list.replaceChildren()
  for (const step of stepsList) {
    const item = document.createElement("li")
    item.textContent = step
    list.append(item)
  }

  const reference = document.querySelector("#source")
  reference.replaceChildren()
  if (source) {
    const link = document.createElement("a")
    link.href = sources[source][1]
    link.textContent = sources[source][0]
    link.target = "_blank"
    link.rel = "noopener noreferrer"
    reference.append("Дополнительно на английском — ", link)
  }

  function updateSave() {
    save.textContent = favorites.includes(key) ? "★ Убрать из избранного" : "☆ В избранное"
  }
  status.textContent = ""
  updateSave()
  save.onclick = function () {
    if (favorites.includes(key)) favorites = favorites.filter(item => item !== key)
    else favorites.push(key)
    updateSave()
    try {
      localStorage.repairPaths = JSON.stringify(favorites)
      status.textContent = favorites.includes(key) ? "Статья сохранена" : "Статья удалена из избранного"
    } catch {
      status.textContent = "Изменения сохранятся только до обновления страницы."
    }
  }
  window.scrollTo(0, 0)
}
function showFavorites() {
  cards.replaceChildren()
  steps.hidden = true
  cards.className = "transport"
  back.hidden = false
  back.onclick = () => go([])
  document.querySelector("#title").textContent = "Избранное"
  if (!favorites.length) {
    cards.append("Пока ничего нет. Выбери поломку и нажми «В избранное».")
  }
  for (const key of favorites) {
    const path = JSON.parse(key)
    const card = button(cards, path[3], () => go(path.concat("favorites")))
    card.className = "card"
    const model = document.createElement("small")
    model.textContent = path.slice(0, 3).join(" — ")
    card.prepend(picture(path[3], 3), model)
  }
}

function render() {
  info.close()
  article.hidden = true
  cards.hidden = false
  document.title = "Рембаза — каталог ремонта транспорта"
  back.textContent = "← Назад"
  if (location.hash === "#favorites") return showFavorites()

  const path = []
  for (const part of location.hash.slice(1).split("/")) {
    let value
    try { value = decodeURIComponent(part) } catch { break }
    if (path.length === 4 || !choices(path).includes(value)) break
    path.push(value)
  }

  if (path.length === 4) return showProblem(path)
  const step = path.length
  document.querySelector("#title").textContent = questions[step]
  back.hidden = step === 0
  back.onclick = () => go(path.slice(0, -1))

  steps.hidden = false
  steps.replaceChildren()
  for (let i = 0; i < names.length; i++) {
    if (i > 0) steps.append("→")
    if (i < step) {
      button(steps, path[i], () => go(path.slice(0, i)))
    } else {
      const label = document.createElement("span")
      label.textContent = names[i]
      if (i === step) label.className = "current"
      steps.append(label)
    }
  }

  cards.replaceChildren()
  cards.className = "transport"
  choices(path).forEach((name, i) => {
    const card = button(cards, name, function () {
      const next = path.concat(name)
      go(next)
    })
    card.className = "card"

    // В одной картинке 6 фотографий, по 3 в каждом ряду.
    if (step === 0) {
      const photo = document.createElement("span")
      photo.className = "photo"
      photo.style.backgroundPosition = (i % 3) * 50 + "% " + (i < 3 ? 0 : 100) + "%"
      card.prepend(photo)
    } else {
      card.prepend(picture(name, step))
    }
  })
  window.scrollTo(0, 0)
}

document.querySelector("#close").onclick = () => info.close()
document.querySelector("#help").onclick = function () {
  showInfo("О сайте", "Здесь можно выбрать транспорт, марку и модель, а потом найти свою поломку. Открой поломку, чтобы прочитать инструкцию. Нажми на звёздочку в конце статьи, чтобы сохранить её в этом браузере.")
}
window.onhashchange = render
render()


