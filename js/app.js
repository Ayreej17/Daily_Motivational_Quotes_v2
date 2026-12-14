const quoteText = document.getElementById("quote-text");
const quoteButton = document.getElementById("quote-btn");
const copyButton = document.getElementById("copy-quote")
const copyLabel = document.getElementById("copy-label");
const quoteStatus = document.getElementById("quote-status");
const welcomeScreen = document.getElementById("welcome-screen");
const enterBtn = document.getElementById("enter-btn");
const dateToday = document.getElementById("current-date");
const userNameInput = document.getElementById("user-name-input");
const userName = document.getElementById("username");
const welcomeUserName = document.getElementById("welcome-username");
const contentCard = document.querySelector(".content");
const changeUsername = document.getElementById("change-user")
const dropdown = document.querySelector('.dropdown');
const button = dropdown.querySelector('.menu-button');
const menu = dropdown.querySelector('.dropdown-menu');
const streakBadge = document.getElementById("streak-count");

let quotes = [];
let ready = false;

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

userNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    enterBtn.click();
  }
});

changeUsername.addEventListener("click", () => {
  menu.classList.remove("open");
  button.setAttribute("aria-expanded", "false");
  button.classList.remove("active");

  userNameInput.style.display = "block";
  userNameInput.value = localStorage.getItem("savedUserName") || "";
  welcomeScreen.classList.remove("hidden");
  userNameInput.focus();
});

function lockQuote() {
  ready = true;
  quoteButton.disabled = true;
  quoteButton.textContent = "Come back tomorrow!";
  copyButton.style.display = "inline-flex";
  quoteButton.style.opacity = "0.3";
  quoteStatus.textContent = "Claimed";
  quoteButton.style.cursor = "default";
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

function loadDate() {
  dateToday.textContent = today;
}

async function loadQuotes() {
  const load = await fetch("data/quotes.json");
  quotes = await load.json();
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

button.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = menu.classList.toggle('open');
  button.setAttribute('aria-expanded', isOpen);
  button.classList.toggle('active', isOpen);
});

document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    menu.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.classList.remove('active');
  }
});

copyButton.addEventListener("click", () => {
  copyReady();
});
loadQuotes();
