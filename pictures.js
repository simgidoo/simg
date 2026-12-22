// Порядок картинок на листах с марками и моделями.
const logos = "Xiaomi Ninebot Kugoo Yamaha Honda Kawasaki Trek Giant Stels LADA Toyota Kia Vespa CFMOTO Polaris Can-Am".split(" ")
const models = [
  "Mi Electric Scooter 1S","Mi Electric Scooter Pro 2","Electric Scooter 4","MAX G30","MAX G2",
  "F25","S3","M4 Pro","MT-07","YZF-R3",
  "MT-09","CB500F","CBR650R","Ninja 400","Z650",
  "Marlin 5","Marlin 7","Talon 2","Talon 3","Navigator 500",
  "Navigator 600","Vesta","Granta","Niva Travel","Camry",
  "Corolla","RAV4","Rio","Sportage",
  "Dio AF34","PCX 125","Jog SA36J","NMAX 155",
  "Primavera 125","GTS 300","CFORCE 500","CFORCE 600",
  "Sportsman 570","Sportsman 850","Outlander 650","Outlander 850"
]

function picture(name, step) {
  const photo = document.createElement("span")
  photo.className = "photo"
  photo.setAttribute("aria-hidden", "true")
  if (step === 3) {
    photo.classList.add("fault")
    photo.innerHTML = drawFault(name)
    return photo
  }
  let index = step === 1 ? logos.indexOf(name) : models.indexOf(name)
  let sheet = step === 1 ? "brands.png" : "models.png"
  let size = step === 1 ? 4 : 5
  if (index >= 25) {
    index -= 25
    sheet = "models2.png"
    size = 4
  }
  const row = Math.floor(index / size)
  const x = (index % size) * 100 / (size - 1)
  const y = size === 5 ? [2, 28.5, 53, 77, 100][row] : row * 100 / 3
  photo.style.backgroundImage = "url(" + sheet + ")"
  photo.style.backgroundSize = size * 100 + "%"
  photo.style.backgroundPosition = x + "% " + y + "%"
  return photo
}

// Простые рисунки для поломок
function drawFault(name) {
  const blue = "#85c8ff", yellow = "#ffdd53", red = "#ff604e"
  const path = (d, fill="none") => '<path d="'+d+'" fill="'+fill+'"/>'
  const circle = (x,y,r,color="white") => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>'
  const wheel = circle(49,51,33,blue)+circle(49,51,22)+circle(49,51,6,yellow)
  const sound = path("M78 25l7-10M84 32l12-5M85 40l10 3")
  const bolt = path("M54 20L32 56H47L41 82L69 43H52Z",yellow)
  const engine = path("M16 41H26L34 32H65V41H76V50H83V42H90V72H83V65H76V78H38L29 68H16Z",yellow)+path("M7 41V68M7 54H16M38 23H57M47 23V32")
  const chain = path("M12 56L35 33Q48 24 56 37Q61 45 49 56L35 70Q14 88 9 67Z M49 43L64 27Q80 12 90 27Q96 36 85 47L68 64Q53 75 43 60Z",blue)+path("M30 66L67 31")
  const gauge = path("M12 74A40 40 0 1 1 88 74Z",blue)+path("M21 41L29 46M50 24V33M79 41L71 46M50 62L23 57")+circle(50,62,6,yellow)
  const belt = path("M23 28L75 34A18 18 0 0 1 75 70L23 76A24 24 0 0 1 23 28Z",blue)+circle(27,52,16)+circle(73,52,11,yellow)+circle(27,52,4)
  const noise = path("M8 30L3 40L10 49M90 30L97 40L91 49")
  const stop = path("M21 81L80 20",red).replace('fill=', 'style="stroke:#ef4838;stroke-width:6" fill=')
  const brake = wheel+path("M20 42Q27 18 53 21L50 38Q39 36 35 49Z",red)+sound
  const art = {
    "Не включается": circle(49,52,35,blue)+path("M39 32A23 23 0 1 0 59 32M49 23V49"),
    "Не заряжается": path("M12 31H79V43H88V59H79V71H12Z",blue)+bolt,
    "Не реагирует на газ": gauge+stop,
    "Люфтит руль": path("M11 33H89V43H11ZM45 43H55V85H45Z",blue)+path("M24 20H76M31 13L24 20L31 27M69 13L76 20L69 27"),
    "Спускает колесо": wheel+path("M11 83H87M75 57L94 52M77 64L93 68M78 71L86 78"),
    "Скрипит тормоз": brake,
    "Скрипят тормоза": brake,
    "Не заводится": circle(31,38,20,yellow)+circle(26,33,6)+path("M49 44L84 79L72 86L61 75L56 77L41 58Z",blue)+stop,
    "Глохнет на ходу": engine+stop,
    "Стучит двигатель": engine+sound,
    "Провисает цепь": chain+path("M69 72V89M61 81L69 89L77 81"),
    "Не работает сцепление": circle(49,51,33,blue)+circle(49,51,25,yellow)+circle(49,51,11)+stop,
    "Течёт вилка": path("M26 14H38V66H26ZM53 14H65V66H53ZM19 27H73V38H19Z",blue)+path("M72 56Q51 85 72 86Q91 85 72 56Z",yellow),
    "Слетает цепь": chain+stop,
    "Не переключаются скорости": wheel+path("M19 12H73L64 5M73 12L64 19M77 90H25L34 82M25 90L34 97"),
    "Люфтит каретка": circle(48,50,24,blue)+circle(48,50,12)+path("M48 50L24 84H9M48 50L71 13H89")+noise,
    "Погнут обод": path("M16 49A34 34 0 1 1 66 82L43 68L28 76Z",blue)+circle(50,48,18),
    "Горит Check Engine": engine,
    "Стук в подвеске": path("M45 11H55V87H45Z",blue)+path("M31 24H69L30 35L70 43L30 54L70 64L33 76H69")+sound,
    "Перегревается двигатель": path("M38 59V18A9 9 0 0 1 56 18V59A17 17 0 1 1 38 59Z",red)+path("M63 23H75M63 33H71M63 43H75"),
    "Не работает кондиционер": path("M50 12V88M17 31L83 69M17 69L83 31M40 18L50 28L60 18M40 82L50 72L60 82M17 44L30 39L29 25M70 75V61L83 56M17 56L30 61V75M70 25V39L83 44")+stop,
    "Бьёт руль": wheel+path("M27 47L49 51L71 47M49 58V73")+noise,
    "Плохо разгоняется": gauge,
    "Рывки при старте": gauge+noise,
    "Шумит вариатор": belt+sound,
    "Глохнет на холостых": gauge+path("M43 44L56 31M43 31L56 44"),
    "Не работает фара": path("M49 25Q-14 49 49 76Z",yellow)+path("M62 33H91M62 50H91M62 67H91")+stop,
    "Не включается полный привод": path("M16 19H31V43H16ZM69 19H84V43H69ZM16 57H31V81H16ZM69 57H84V81H69Z",blue)+path("M31 31H69M31 69H69M50 31V69")+stop,
    "Не работает лебёдка": path("M15 25H85V53H15Z",blue)+path("M26 25V53M38 25V53M50 25V53M62 25V53M74 25V53M50 53V67Q29 90 59 88Q72 87 68 72")
  }
  return '<svg viewBox="0 0 100 100" stroke="#173668" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+art[name]+circle(81,78,15,red)+path("M81 70V79M81 85V85.5")+'</svg>'
}
