const quoteText = document.getElementById("quote-text");
const quoteButton = document.getElementById("quote-btn");
const copyButton = document.getElementById("copy-quote")
const copyLabel = document.getElementById("copy-label");
const quoteStatus = document.getElementById("quote-status");

const welcomeScreen = document.getElementById("welcome-screen");
const changeUsernameScreen = document.getElementById("change-username-screen");
const cancelUsernameBtn = document.getElementById("cancel-username-btn");
const enterBtn = document.getElementById("enter-btn");
const changeUsernameBtn = document.getElementById("change-username-btn");
const dateToday = document.getElementById("current-date");

const userNameInput = document.getElementById("user-name-input");
const changeUsernameInput = document.getElementById("change-username-input");
const userName = document.getElementById("username");
const welcomeUserName = document.getElementById("welcome-username");
const contentCard = document.querySelector(".content");
const favoriteContent = document.querySelector(".favorite-content");
const changeUsername = document.getElementById("change-user")
const goToFavorites = document.getElementById("favorites")

const dropdown = document.querySelector('.dropdown');
const menuButton = dropdown.querySelector('.menu-button');
const menu = dropdown.querySelector('.dropdown-menu');

const streakBadge = document.getElementById("streak-count");

const favBtn = document.getElementById("add-to-favorites");
const favIcon = favBtn.querySelector("img");

const favoriteQuotes = document.getElementById("favorites-list");
let favorites = JSON.parse(localStorage.getItem("favoriteQuotes")) || [];
const closeFavoritesBtn = document.getElementById("close-favorites-btn");
const templateBtn = document.getElementById('template-btn');


const newQuoteInput = document.getElementById("new-quote-input");
const newAuthorInput = document.getElementById("new-author-input");
const saveQuoteBtn = document.getElementById("save-quote-btn");

let customQuotes = JSON.parse(localStorage.getItem("customQuotes")) || [];

let quotes = [];
let ready = false;
const yourQuotesMenuBtn = document.getElementById("your-quotes-btn");
const yourQuotesContent = document.querySelector(".your-quotes-content");
const closeYourQuotesBtn = document.getElementById("close-your-quotes-btn");

const customQuotesList = document.getElementById("custom-quotes-list");
let defaultQuotes = [];

const today = new Date().toDateString();
const yesterdayDate = new Date();
yesterdayDate.setDate(yesterdayDate.getDate() - 1);
const yesterday = yesterdayDate.toDateString();

const savedName = localStorage.getItem("savedUserName");
displaySavedName(savedName);


function displaySavedName(savedUserName) {
  if (savedUserName) {
    userName.textContent = `, ${savedUserName}`;
    welcomeUserName.textContent = `, ${savedUserName}`;
  }
}

if (savedName){
  userNameInput.style.display = "none";
}

if (localStorage.getItem("welcomeDate") !== today) {
  welcomeScreen.classList.remove("hidden");
}

loadDate();

enterBtn.addEventListener("click", () => {
  const typedName = userNameInput.value.trim();
  if (typedName !== "") {
    localStorage.setItem("savedUserName", typedName);
    displaySavedName(typedName);
  }
  welcomeScreen.classList.add("hidden");
  localStorage.setItem("welcomeDate", today);
});

changeUsernameBtn.addEventListener("click", () => {
  const typedName = changeUsernameInput.value.trim();
  if (typedName !== "") {
    localStorage.setItem("savedUserName", typedName);
    displaySavedName(typedName);
  } else {
    localStorage.removeItem("savedUserName");
    userName.textContent = "";
    welcomeUserName.textContent = "";
  }

  changeUsernameScreen.classList.add("hidden");
});


userNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    enterBtn.click();
  }
});

changeUsernameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    changeUsernameBtn.click();
  }
});

cancelUsernameBtn.addEventListener("click", () => {
  changeUsernameScreen.classList.add("hidden");
});

changeUsername.addEventListener("click", () => {
  menu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.classList.remove("active");

  changeUsernameInput.style.display = "block";
  changeUsernameInput.value = localStorage.getItem("savedUserName") || "";
  changeUsernameScreen.classList.remove("hidden");
  changeUsernameInput.focus();
});

function lockQuote() {
  ready = true;
  quoteButton.disabled = true;
  quoteButton.textContent = "Come back tomorrow!";
  copyButton.style.display = "inline-flex";
  quoteButton.style.opacity = "0.3";
  quoteStatus.textContent = "Claimed";
  quoteButton.style.cursor = "default";
  favBtn.style.display = "inline-flex";
  updateFavIcon();
}

if (localStorage.getItem("savedDate") === today && localStorage.getItem("savedQuote")) {
  quoteText.textContent = localStorage.getItem("savedQuote");
  lockQuote();
}

let streak = Number(localStorage.getItem("streakCount")) || 0;
const lastClaimed = localStorage.getItem("savedDate");
if (lastClaimed !== today && lastClaimed !== yesterday) {
  streak = 0;
}
streakBadge.textContent = `Streak: ${streak} 🔥`;

contentCard.classList.remove("loading");
contentCard.style.display = "block";

function loadDate() {
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  dateToday.textContent = formattedDate;
}

if (!ready) {
  quoteButton.disabled = true;
}

async function loadQuotes() {
  const load = await fetch("data/quotes.json");
  defaultQuotes = await load.json();
  quotes = [...defaultQuotes, ...customQuotes];
  if (!ready) {
    quoteButton.disabled = false;
  }
}

quoteButton.addEventListener("click", () => {
  if (quotes.length === 0) return;

    const lastClaimed = localStorage.getItem("savedDate");
    if (lastClaimed === yesterday) {
      streak += 1;
    } else if (lastClaimed !== today) {
      streak = 1;
    }
  localStorage.setItem("streakCount", streak);
  streakBadge.textContent = `Streak: ${streak} 🔥`;

  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
  quoteText.classList.remove("reveal");
    void quoteText.offsetWidth;
    quoteText.classList.add("reveal");
  localStorage.setItem("savedQuote", quoteText.textContent);
  localStorage.setItem("savedDate", today);
  lockQuote();
});

async function copyReady() {
  if (ready === true) {
    await navigator.clipboard.writeText(quoteText.textContent);
    copyLabel.textContent = "Copied to Clipboard!";

    setTimeout(() => {
      copyLabel.textContent = "Copy to clipboard";
    }, 3000);
  }
}

menuButton.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.classList.toggle('active', isOpen);
});

document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.classList.remove('active');
  }
});

function updateFavIcon() {
  const isFav = favorites.includes(quoteText.textContent);
  favBtn.classList.toggle("is-favorited", isFav);
  favIcon.src = isFav ? "Icons/star-active.svg" : "Icons/star.svg";
}

function renderFavorites() {
  favoriteQuotes.innerHTML = "";
  if (favorites.length === 0) {
    favoriteQuotes.innerHTML = "<li class='empty-fav'>No favorite quotes saved yet.</li>";
    return;
  }

  favorites.forEach((quote, index) => {
    const li = document.createElement("li");

    const removeBtn = templateBtn.cloneNode(true);
    removeBtn.removeAttribute("id");
    removeBtn.hidden = false;
    removeBtn.addEventListener("click", () => {
      favorites.splice(index, 1);
      localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));
      renderFavorites();
      updateFavIcon();
    });

    const quoteBox = document.createElement("div");
    quoteBox.className = "favorites-screen";

    const span = document.createElement("span");
    span.className = "favorite-quotes";
    span.textContent = quote;

    quoteBox.appendChild(removeBtn);
    quoteBox.appendChild(span);
    li.appendChild(quoteBox);
    favoriteQuotes.appendChild(li);
  });
}

goToFavorites.addEventListener("click", () => {
  menu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.classList.remove("active");

  renderFavorites();
  contentCard.style.display = "none";
  favoriteContent.classList.remove("hidden");
  favoriteContent.style.display = "block";
});

closeFavoritesBtn.addEventListener("click", () => {
  favoriteContent.style.display = "none";
  favoriteContent.classList.add("hidden");
  contentCard.style.display = "block";
});

favBtn.addEventListener("click", () => {
  const currentQuote = quoteText.textContent;
  if (favorites.includes(currentQuote)) {
    favorites = favorites.filter((q) => q !== currentQuote);
  } else {
    favorites.push(currentQuote);
  }
  localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));
  updateFavIcon();
});

function renderCustomQuotes() {
  customQuotesList.innerHTML = "";
  if (customQuotes.length === 0) {
    customQuotesList.innerHTML = "<li class='empty-fav'>You haven't added any quotes yet.</li>";
    return;
  }

  customQuotes.forEach((quote, index) => {
    const li = document.createElement("li");

    const removeBtn = templateBtn.cloneNode(true);
    removeBtn.removeAttribute("id");
    removeBtn.hidden = false;
    removeBtn.addEventListener("click", () => {
      const deletedQuote = customQuotes[index];
      customQuotes.splice(index, 1);
      localStorage.setItem("customQuotes", JSON.stringify(customQuotes));
      quotes = [...defaultQuotes, ...customQuotes];

      if (favorites.includes(deletedQuote)) {
        favorites = favorites.filter((q) => q !== deletedQuote);
        localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));
        updateFavIcon();
      }

      renderCustomQuotes();
    });

    const quoteBox = document.createElement("div");
    quoteBox.className = "favorites-screen";

    const span = document.createElement("span");
    span.className = "favorite-quotes";
    span.textContent = quote;

    quoteBox.appendChild(removeBtn);
    quoteBox.appendChild(span);
    li.appendChild(quoteBox);
    customQuotesList.appendChild(li);
  });
}

yourQuotesMenuBtn.addEventListener("click", () => {
  menu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.classList.remove("active");

  renderCustomQuotes();
  contentCard.style.display = "none";
  yourQuotesContent.classList.remove("hidden");
  yourQuotesContent.style.display = "block";
});

closeYourQuotesBtn.addEventListener("click", () => {
  yourQuotesContent.style.display = "none";
  yourQuotesContent.classList.add("hidden");
  contentCard.style.display = "block";
});

saveQuoteBtn.addEventListener("click", () => {
  const rawQuote = newQuoteInput.value.trim();
  const rawAuthor = newAuthorInput.value.trim();

  if (rawQuote === "") return;

  const formattedQuote = rawAuthor
    ? `"${rawQuote}" - ${rawAuthor}`
    : `"${rawQuote}"`;

  if (customQuotes.includes(formattedQuote)) return;

  customQuotes.push(formattedQuote);
  quotes = [...defaultQuotes, ...customQuotes];
  localStorage.setItem("customQuotes", JSON.stringify(customQuotes));

  newQuoteInput.value = "";
  newAuthorInput.value = "";
  renderCustomQuotes();
});

newAuthorInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    saveQuoteBtn.click();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.classList.remove("active");
    changeUsernameScreen.classList.add("hidden");
  }
});

copyButton.addEventListener("click", () => {
  copyReady();
});
loadQuotes();
