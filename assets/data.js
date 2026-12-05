/* ==========================================================================
   ДАННЫЕ САЙТА — единственный файл, который нужно редактировать.
   • girl — именинница: имя в трёх падежах, фото, дата (ГГГГ-ММ-ДД).
   • Каждый человек редактирует ТОЛЬКО свой блок ниже.
   • theme: "neon" | "letter" | "sunset" | "cosmos"  — оформление страницы.
   • accent / accent2 — свои цвета страницы (hex).
   • video: { type:"file", src:"assets/video/ИМЯ.mp4" }
            { type:"youtube", id:"ID ролика" }  или  null (пока нет видео).
   • Пока файлов фото/видео нет — сайт рисует аккуратные заглушки.
   ========================================================================== */
window.SITE = {
  girl: {
    name: "Софья", nameGen: "Софьи", nameDat: "Софье",
    photo: "assets/img/sofi.jpg",
    date: "03.12.2026",
    tagline: "сегодня можно всё"
  },

  finalMessage: {
    title: "Когда зажглись все звёзды",
    text: [
      "Соня, если ты читаешь это — значит, ты обошла всех нас, посмеялась с поздравлений и очень красивых фотографий. (Создатель сначала не полностью понял объем и тяжесть работы, но надеется, что главной звездочке все понравилось)",
      "Мы все тебя очень сильно любим и ценим!❤️‍🔥❤️‍🔥❤️‍🔥", 
      "Не 21 год губит - а к одиннацати туз"
    ]
  },

  people: [
    /* ============================== Аня ============================== */
    {
      slug: "Anna", name: "Аня", hug: "Аню", relation: "Хоровая коллега-альт",
      hue: 335, theme: "letter", accent: "#be3455", accent2: "#b45309",
      photo: "assets/img/people/AnnaK.jpg",
      quote: "Ура, опять уроки французского💜",
      greeting: [
        "Желаю быть молодцом",
        "И не быть огурцом"
      ],
      sign: "Спонсор",
      moments: [
        { year: "03.2026", text: "На могиле Канта" },
        { year: "03.2026", text: "Зеленоградск, начало поездки" },
        { year: "03.2026", text: "В поисках янтаря" }
      ],
      photos: [
        { src: "assets/img/AnnaK/1.jpg", caption: "Окантовка" },
        { src: "assets/img/AnnaK/2.jpg", caption: "" },
        { src: "assets/img/AnnaK/3.jpg", caption: "" }
      ],
      video: null
    },
    /* ============================== Даша ============================= */
    {
      slug: "Daria", name: "Даша", hug: "Дашу", relation: "Подружка",
      hue: 210, theme: "cosmos", accent: "#60a5fa", accent2: "#a78bfa",
      photo: "assets/img/people/Daria.jpg",
      quote: "Ножки в сапожки и нахуй с дорожки",
      greeting: [
        "Сонечка, желаю тебе от всей души быть счастливой, много денег и хороших людей рядом💞💞💞🥰",
        "Пусть все мечты исполняются🩷"
      ],
      sign: "Дашка",
      moments: null,
      photos: [
        { src: "assets/img/Daria/1.jpg", caption: "26.05.2026" },
        { src: "assets/img/Daria/2.jpg", caption: "26.05.2026" },
        { src: "assets/img/Daria/3.jpg", caption: "25.12.2025" }
      ],
      video: { type: "file", src: "assets/video/Daria.mp4" }
    },
    /* ============================== Лиза ============================= */
    {
      slug: "Elizaveta", name: "Лиза", hug: "Лизу", relation: "Альтушки",
      hue: 45, theme: "sunset", accent: "#fbbf24", accent2: "#fb923c",
      photo: "assets/img/people/LizaChor.jpg",
      quote: "Можем профессионально похитить ваш унисон",
      greeting: [
        "С днем рождения!",
        "Пусть все будет как надо, а как не надо не будет 🐺",
        "Продолжай сиять ярче звезд, ведь это у тебя отлично получается💫"
      ],
      sign: "sincerely yours товарищ по партии",
      moments: [
        { year: "2025", text: "Не знаю к чему мы готовимся, но мы готовы" },
        { year: "2025", text: "Клеточки девочки" },
        { year: "2025", text: "Лицо Сони, когда я ее буллю😈" }
      ],
      photos: [
        { src: "assets/img/LizaChor/1.jpg", caption: "" },
        { src: "assets/img/LizaChor/2.jpg", caption: "" },
        { src: "assets/img/LizaChor/3.jpg", caption: "" }
      ],
      video: { type: "file", src: "assets/video/LizaChor.mp4" }
    },
    /* ============================== Лиза ============================= */
    {
      slug: "Gramidin", name: "Лиза", hug: "Лизу", relation: "Жена",
      hue: 265, theme: "neon", accent: "#a855f7", accent2: "#22d3ee",
      photo: "assets/img/people/Liza.jpg",
      quote: "Уже пять лет как мы друг друга терпим💥",
      greeting: [
        "Поздравляю. Наконец-то ты можешь пить легально почти во всех странах. Желаю чтобы спина не болела, чтобы нашлось время прочитать, просмотреть все сериалы и книги и все сессии ты закрывала с первой попытки.",
        "И всякие козлы не мешали.",
        "Ты мегамозг справишься вообще"
      ],
      sign: "Жена",
      moments: null,
      photos: [
        { src: "assets/img/Liza/1.jpg", caption: "" },
        { src: "assets/img/Liza/2.jpg", caption: "" },
        { src: "assets/img/Liza/3.jpg", caption: "" }
      ],
      video: { type: "file", src: "assets/video/Liza.mp4" }
    },
    /* ============================== Илья ============================= */
    {
      slug: "Ilya", name: "Илья", hug: "Илью", relation: "Легенда Джанхота",
      hue: 190, theme: "cosmos", accent: "#22d3ee", accent2: "#34d399",
      photo: "assets/img/people/Ilya.jpg",
      quote: "Не кринж - а инвестиция в лор",
      greeting: [
        "Соня, Ты один из самых веселых, светлых, открытых и добрый людей! Я безумно рад быть знакомым и дружить с такой крутой девчонкой🤘😎🤘",
        "Очень рад, что Надя позвала тебя сначала на немафию, потом в Джанхот, а после и ты позвала меня на хор. Желаю тебе идти с моей цитатой всю жизнь и не бояться кринжевать как в последний раз",
        "С днем рождения тебя, Софья ❤️! Надеюсь не ошибся..."
      ],
      sign: "Сахарный человек",
      moments: [
        { year: "2026", text: "Я и подумать не мог, что у меня есть такие хорошие друзья❤️" },
        { year: "2026", text: "Чуть не схватила лезвие ножа" },
        { year: "2026", text: "Исполнили мою мечту сходить большой компанией в кино" }
      ],
      photos: [
        { src: "assets/img/Ilya/1.jpg", caption: "Джанхот forever" },
        { src: "assets/img/Ilya/2.jpg", caption: "Железнодорожные картофельные ***" },
        { src: "assets/img/Ilya/3.jpg", caption: "Дружелюбные соседи" }
      ],
      video: { type: "file", src: "assets/video/Ilya.mp4" }
    },
    /* ============================== Катя ============================= */
    {
      slug: "Kattie", name: "Катя", hug: "Катю", relation: "Мать",
      hue: 15, theme: "sunset", accent: "#fb923c", accent2: "#f43f5e",
      photo: "assets/img/people/Kattie.jpg",
      quote: "А я ебу?",
      greeting: [
        "Моя любимая и единственная дочь💞 Поздравляю тебя с днем рождения🥳 Оставайся такой же красивой, доброй и веселой. Пусть у тебя в жизни будет еще тысяча новых гиперфиксов, о которых ты мне запишешь миллиард кружочков😋",
        "Хочу, чтобы ты была счастлива💓",
        "Безумно люблю, целую и обнимаю💞"
      ],
      sign: "💵Фу, Суки💚",
      moments: [
        { year: "2024", text: "Самый охуенный подарок в жизни для Сони" },
        { year: "2025", text: "Самый охуенный подарок в жизни для Кати" },
        { year: "2025", text: "Куда же без фоток в туалете)" }
      ],
      photos: [
        { src: "assets/img/Kattie/1.jpg", caption: "" },
        { src: "assets/img/Kattie/2.jpg", caption: "Йоу мы такие типо рокеры🤘" },
        { src: "assets/img/Kattie/3.jpg", caption: "" }
      ],
      video: { type: "file", src: "assets/video/Kattie.mp4" }
    },
    /* ============================== Леша ============================ */
    {
      slug: "LeshaBro", name: "Леша", hug: "Лешу", relation: "Брат, братан, братишка",
      hue: 300, theme: "neon", accent: "#e879f9", accent2: "#818cf8",
      photo: "assets/img/people/LeshaBro.jpeg",
      quote: "Я реально помню тебя ВО-О-О-О-О-ОТ 🤏 ТАКОЙ!!!",
      greeting: [
        "Наблюдать за твоим взрослением, принимать в нем активное участие и быть рядом во что бы то ни стало - это счастье, которое я ни на что никогда не променяю!🥹🤗💜",
        "Искренне Ваш... любимый (потому что единственный, гы) брат, братан, братишка!"
      ],
      sign: "Брат, братан, братишка!",
      moments: [
        { year: "26.09.08", text: "Малышарики (во всех смыслах видимо)" },
        { year: "01.07.23", text: "Фам фаталь уже (!😭) выпускается из школы" },
        { year: "12.06.26", text: "Все еще вместе, все еще рядом, и то ли еще будет! 🤞🕊️" }
      ],
      photos: [
        { src: "assets/img/LeshaBro/1.jpg", caption: "" },
        { src: "assets/img/LeshaBro/2.jpg", caption: "" },
        { src: "assets/img/LeshaBro/3.jpg", caption: "" }
      ],
      video: { type: "file", src: "assets/video/LeshaBro.mp4" }
    },
    /* ============================== Маша ============================ */
    {
      slug: "Maria", name: "Мария", hug: "Марию", relation: "Друг детства",
      hue: 90, theme: "letter", accent: "#4d7c0f", accent2: "#b45309",
      photo: "assets/img/people/Maria.jpg",
      quote: "Делим Машу...",
      greeting: [
        "Dear Sofi, примите мои искреннейшие поздравления! Спешу сообщить, что испытываю величайшую гордость за ваше ежегодное стремление к смерти:)",
        "Надеюсь, что все ваши иные стремления, если таковые имеются, будут столь же успешны.",
        "Да будет же ваша жизнь обременена лишь счастьем, покуда дядя Ашот не спиздит вас на опыты в минивэне(✿◕‿◕✿) С ДР!! XD"
      ],
      sign: "Мария",
      moments: [
        { year: "2015", text: "5 класс" },
        { year: "2020", text: "Ай, колено" },
        { year: "????", text: "Я забыл, где это нашел, я не знаю⊙﹏⊙∥" }
      ],
      photos: [
        { src: "assets/img/Maria/1.jpg", caption: "" },
        { src: "assets/img/Maria/2.jpg", caption: "" },
        { src: "assets/img/Maria/3.jpg", caption: "#яумамыпрораб" }
      ],
      video: { type: "file", src: "assets/video/Maria.mp4" }
    },
    /* ============================== Маша ============================= */
    {
      slug: "MariaChor", name: "Маша", hug: "Машу", relation: "Познакомились на хоре",
      hue: 230, theme: "neon", accent: "#818cf8", accent2: "#f472b6",
      photo: "assets/img/people/MariaChor.jpg",
      quote: "Возраст - всего лишь цифра😎",
      greeting: [
        "Пусть любые преграды на твоем пути рушатся так же легко, как стены в Jerico и тональность в кино🥳",
        "С днем рождения!"
      ],
      sign: "Маша",
      moments: [
        { year: "2026", text: "Мы" },
        { year: "2025", text: "Я и Мы" },
        { year: "2025", text: "Медведь и Мы" }
      ],
      photos: [
        { src: "assets/img/MariaChor/1.jpg", caption: "" },
        { src: "assets/img/MariaChor/2.jpg", caption: "" },
        { src: "assets/img/MariaChor/3.jpg", caption: "" }
      ],
      video: { type: "file", src: "assets/video/MariaChor.mp4" }
    },
    /* ============================== Маша =========================== */
    {
      slug: "MariaDavidova", name: "Маша", hug: "Машу", relation: "одногруппница Сони",
      hue: 355, theme: "sunset", accent: "#fb7185", accent2: "#fbbf24",
      photo: "assets/img/people/david.jpg",
      quote: "Привет, хотела спросить, не хотела бы ты быть со мной в паре на лабах по физике?",
      greeting: [
        "С днём рождения! Я считаю, что наше знакомство спустя год после того, как я тебе написала - это судьба.",
        "Поэтому хочу пожелать, чтобы в твоей жизни было много таких забавных и приятных знакомств",
        "(да, знакомство со мной это подарок судьбы)"
      ],
      sign: "Маша обезьянка кошечка",
      moments: [
        { year: "05.10.26", text: "Сидели в падике пили пиво" },
        { year: "17.10.26", text: "Петушки йоооу" },
        { year: "09.06.26", text: "Какая то учеба" }
      ],
      photos: [
        { src: "assets/img/David/1.jpg", caption: "Гопнки" },
        { src: "assets/img/David/2.jpg", caption: "Курочки" },
        { src: "assets/img/David/3.jpg", caption: "Мучения окончены" }
      ],
      video: { type: "file", src: "assets/video/David.mp4" }
    },
    /* ============================== Оксана ============================ */
    {
      slug: "Oxxxy", name: "Оксана", hug: "Оксану", relation: "подружка с хора",
      hue: 175, theme: "cosmos", accent: "#2dd4bf", accent2: "#60a5fa",
      photo: "assets/img/people/Oxxxy.jpg",
      quote: "Главные сплетницы и токсикки хора😎",
      greeting: [
        "Дорогая Соня, я искренне рада, что у меня есть такая чудесная заводная подружка, с которой можно и посмеяться и обосраться🤗",
        "Пусть твоя яркость и жизнерадостность идут с тобой в ногу по жизни, а слезы на твоих глазах будут только из-за фильмов😉",
        "Классно иметь человека, с которым можно не бояться быть собой❤️"
      ],
      sign: "Oxxxy",
      moments: [
        { year: "13.04.25", text: "Эта поездка в Питер - точка невозврата для нашей дружбы. В Стамбул я кстати все еще хочу" },
        { year: "28.03.26", text: "Как ты понимаешь, нормальные фотки отсутствуют. Ели мы действительно вкусно в Калининграде" },
        { year: "11.11.26", text: "Тут без комментариев. Просто Франкенштейн" }
      ],
      photos: [
        { src: "assets/img/Oxxxy/1.jpg", caption: "" },
        { src: "assets/img/Oxxxy/2.jpg", caption: "" },
        { src: "assets/img/Oxxxy/3.jpg", caption: "" }
      ],
      video: { type: "file", src: "assets/video/Oxxxy.mov" }
    },
    /* ============================== Таня ============================== */
    {
      slug: "Tatiana", name: "Таня", hug: "Таню", relation: "Команда 1-х альтов",
      hue: 60, theme: "sunset", accent: "#f59e0b", accent2: "#ef4444",
      photo: "assets/img/people/Tatiana.jpg",
      quote: "У альтов две беды: \"слишком высоко\" и \"слишком низко\". Золотая середина существует только в теории",
      greeting: [
        "Дорогая Соня!",
        "Ты - яркий огонек, звонкий смех и неиссякаемый источник эмоций и чувств.",
        "Пусть твоя звезда с каждым годом горит ярче, счастье находит тебя, где бы ты ни была, а твоя забота и внимание к другим возвращается к тебе еще большей радостью и душевным теплом❤️"
      ],
      sign: "Таня К.",
      moments: [
        { year: "29.12.25", text: "Самые милые девочки в клетчатых рубашках" },
        { year: "30.10.25", text: "Типичные альты на репетиции" },
        { year: "04.04.25", text: "Благовест 2025" }
      ],
      photos: [
        { src: "assets/img/Tatiana/1.jpg", caption: "" },
        { src: "assets/img/Tatiana/2.jpg", caption: "" },
        { src: "assets/img/Tatiana/3.jpg", caption: "" }
      ],
      video: { type: "file", src: "assets/video/Tatiana.mp4" }
    },
    /* ============================== Вероника ============================= */
    {
      slug: "Veronika", name: "Вероника", hug: "Веронику", relation: "Подруга",
      hue: 130, theme: "letter", accent: "#166534", accent2: "#9d174d",
      photo: "assets/img/people/Veronika.jpg",
      quote: null,
      greeting: null,
      sign: null,
      moments: null,
      photos: [
        { src: "assets/img/Veronika/1.jpg", caption: "" },
        { src: "assets/img/Veronika/2.jpg", caption: "" },
        { src: "assets/img/Veronika/3.jpg", caption: "" }
      ],
      video: null
    }
  ]
};