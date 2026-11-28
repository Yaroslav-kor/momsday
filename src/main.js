/* ============================================================
   СТЕНА МАМ — данные и логика
   ------------------------------------------------------------
   КАК ПОДСТАВИТЬ ИМЕНА И ПОДПИСИ:
   у каждой мамы ниже заполните поля (можно прямо поверх):
   - name   : имя мамы, например "Ольга"
   - from   : кто подписывает, например "Аня"
   - phrase : тёплая фраза от ребёнка (можно оставить нашу)
   Фото уже на месте: mom-01.jpg … mom-12.jpg в папке photos/.
   Порядок = порядок, в котором фотографии присылал класс.
   Чтобы добавить ещё маму — скопируйте блок и допишите фото.
============================================================ */

const CLASS_NAME = "10 «И»";

const MOMS = [
  {
    name: "",
    from: "",
    phrase: "Спасибо за всё, что ты делаешь для меня.",
    photo: "photos/mom-01.jpg",
  },
  {
    name: "",
    from: "",
    phrase:
      "Спасибо за заботу, которую ты даришь каждый день, не ожидая ничего взамен.",
    photo: "photos/mom-02.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо, что всегда находишь время меня выслушать.",
    photo: "photos/mom-03.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо, что рядом с тобой всегда спокойно.",
    photo: "photos/mom-04.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо, что помнишь о мелочах, которые важны для меня.",
    photo: "photos/mom-05.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо, что радуешься моим успехам, как своим.",
    photo: "photos/mom-06.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо за твои объятия.",
    photo: "photos/mom-07.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Мама, я тобой горжусь.",
    photo: "photos/mom-08.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо за то, что принимаешь меня таким, какой я есть.",
    photo: "photos/mom-09.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо за вкусную еду и уют.",
    photo: "photos/mom-10.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо, что ты у меня есть. Это самое главное.",
    photo: "photos/mom-11.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо за дом, в который всегда хочется возвращаться.",
    photo: "photos/mom-12.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Люблю тебя. Просто потому что ты моя мама.",
    photo: "photos/mom-13.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо за то, что веришь в мои планы",
    photo: "photos/mom-14.jpg",
  },
  {
    name: "",
    from: "",
    phrase: "Спасибо за твою поддержку.",
    photo: "photos/mom-15.jpg",
  },
/*{
   name: "",
   from: "",
   phrase: "Стёпа",
   photo: "photos/stepya.jpg",
   },*/
];

/* ============================================================
   Дальше служебный код, его менять не нужно :)
============================================================ */

const grid = document.getElementById("grid");

// строим плитки
MOMS.forEach((mom, i) => {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "tile";
  tile.setAttribute(
    "aria-label",
    `${mom.name ? mom.name + ". " : ""}${mom.phrase}${mom.from ? " От: " + mom.from : ""}`,
  );
  tile.setAttribute("aria-pressed", "false");
  tile.style.transitionDelay = `${(i % 3) * 90}ms`;

  const img = document.createElement("img");
  img.src = mom.photo;
  img.alt = mom.name ? `Мама ${mom.name}` : "Фото мамы";
  img.loading = i < 3 ? "eager" : "lazy";
  img.decoding = "async";

  const veil = document.createElement("span");
  veil.className = "tile__veil";
  veil.setAttribute("aria-hidden", "true");

  if (mom.name) {
    const name = document.createElement("span");
    name.className = "tile__name";
    name.textContent = mom.name;
    veil.appendChild(name);
  }

  const phrase = document.createElement("span");
  phrase.className = "tile__phrase";
  phrase.textContent = `«${mom.phrase}»`;
  veil.appendChild(phrase);

  if (mom.from) {
    const from = document.createElement("span");
    from.className = "tile__from";
    from.textContent = `— ${mom.from}`;
    veil.appendChild(from);
  }

  tile.append(img, veil);

  // клик (на телефоне — тап) открывает/закрывает подпись
  tile.addEventListener("click", () => {
    const open = tile.classList.toggle("is-open");
    tile.setAttribute("aria-pressed", String(open));
  });

  grid.appendChild(tile);
});

// плавное появление плиток при прокрутке
const tiles = [...grid.querySelectorAll(".tile")];
if (
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  !("IntersectionObserver" in window)
) {
  tiles.forEach((t) => t.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  tiles.forEach((t) => io.observe(t));
}
