const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const addressForm = document.querySelector("#address-form");
const addressInput = document.querySelector("#address-input");
const reloadButton = document.querySelector(".reload-button");
const newTabButton = document.querySelector(".new-tab");
const resultsSection = document.querySelector("#search-results");
const resultsTitle = document.querySelector("#results-title");
const resultsCount = document.querySelector("#results-count");
const resultList = document.querySelector("#result-list");

const siteCatalog = [
  {
    title: "YouTube",
    url: "https://www.youtube.com/",
    description: "Видео, музыка, трансляции и каналы авторов со всего мира.",
    keywords: "видео ролики музыка клипы трансляции блогеры смотреть youtube",
  },
  {
    title: "Карты Google",
    url: "https://maps.google.com/",
    description: "Поиск мест, маршрутов, кафе и интересных точек на карте.",
    keywords: "карты маршрут навигация адрес место кафе дорога maps",
  },
  {
    title: "Википедия",
    url: "https://www.wikipedia.org/",
    description: "Свободная энциклопедия со статьями на самые разные темы.",
    keywords: "энциклопедия статьи знания история наука факты wikipedia",
  },
  {
    title: "GitHub",
    url: "https://github.com/",
    description: "Проекты с открытым кодом, разработка и сообщества программистов.",
    keywords: "код программирование разработка проекты репозитории github",
  },
  {
    title: "Gmail",
    url: "https://mail.google.com/",
    description: "Электронная почта для личной и рабочей переписки.",
    keywords: "почта электронная письма email gmail",
  },
  {
    title: "Reddit",
    url: "https://www.reddit.com/",
    description: "Обсуждения, сообщества и новости по интересам.",
    keywords: "форум сообщества обсуждения новости reddit",
  },
  {
    title: "Spotify",
    url: "https://open.spotify.com/",
    description: "Музыка, альбомы и подкасты для любого настроения.",
    keywords: "музыка песни альбомы подкасты spotify",
  },
  {
    title: "Netflix",
    url: "https://www.netflix.com/",
    description: "Фильмы, сериалы и документальные истории.",
    keywords: "фильмы сериалы кино смотреть netflix",
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/",
    description: "Фото, короткие видео и истории от друзей и авторов.",
    keywords: "фото фотографии видео соцсеть instagram",
  },
  {
    title: "TikTok",
    url: "https://www.tiktok.com/",
    description: "Короткие видео и новые идеи от авторов со всего мира.",
    keywords: "короткие видео клипы тренды tiktok",
  },
];

function searchSites(value) {
  const query = value.trim().toLocaleLowerCase("ru");
  if (!query) return;

  searchInput.value = value.trim();
  addressInput.value = value.trim();
  resultsSection.hidden = false;
  resultsTitle.textContent = `Результаты: ${value.trim()}`;
  resultList.replaceChildren();

  const terms = query.split(/\s+/).filter(Boolean);
  const matches = siteCatalog
    .map((site) => {
      const searchable = `${site.title} ${site.description} ${site.keywords} ${new URL(site.url).hostname}`
        .toLocaleLowerCase("ru");
      const score = terms.reduce((total, term) => {
        if (site.title.toLocaleLowerCase("ru").includes(term)) return total + 4;
        return total + (searchable.includes(term) ? 1 : 0);
      }, 0);
      return { site, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 7);

  const lastTwoDigits = matches.length % 100;
  const lastDigit = matches.length % 10;
  const countNoun =
    lastTwoDigits >= 11 && lastTwoDigits <= 14
      ? "сайтов"
      : lastDigit === 1
        ? "сайт"
        : lastDigit >= 2 && lastDigit <= 4
          ? "сайта"
          : "сайтов";
  resultsCount.textContent = `${matches.length} ${countNoun}`;

  if (matches.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-results";
    emptyMessage.textContent = "В каталоге пока нет подходящих сайтов. Попробуйте запрос вроде «видео», «музыка» или «программирование».";
    resultList.append(emptyMessage);
  } else {
    for (const { site } of matches) {
      const link = document.createElement("a");
      link.className = "result-card";
      link.href = site.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const domain = document.createElement("span");
      domain.className = "result-domain";
      domain.textContent = new URL(site.url).hostname;

      const title = document.createElement("span");
      title.className = "result-title";
      title.textContent = site.title;

      const description = document.createElement("span");
      description.className = "result-description";
      description.textContent = site.description;

      link.append(domain, title, description);
      resultList.append(link);
    }
  }

  resultsSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function openDestination(value) {
  const query = value.trim();
  if (!query) return;

  const looksLikeAddress =
    /^(https?:\/\/|www\.)/i.test(query) ||
    (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(query) && !/\s/.test(query));

  if (looksLikeAddress) {
    const url = /^https?:\/\//i.test(query) ? query : `https://${query}`;
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }

  searchSites(query);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  openDestination(searchInput.value);
});

addressForm.addEventListener("submit", (event) => {
  event.preventDefault();
  openDestination(addressInput.value);
});

reloadButton.addEventListener("click", () => {
  window.location.reload();
});

newTabButton.addEventListener("click", () => {
  searchInput.focus();
});

document.querySelector(".tab-close").addEventListener("click", () => {
  searchInput.focus();
});

document.querySelector(".voice-button").addEventListener("click", () => {
  searchInput.focus();
});

document.querySelector(".address-star").addEventListener("click", () => {
  addressInput.focus();
});

document.querySelector(".bookmark-manage").addEventListener("click", () => {
  document.querySelector(".shortcuts").scrollIntoView({ behavior: "smooth", block: "center" });
});
