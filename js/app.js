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

let quotes = [];
let ready = false;

const today = new Date().toDateString();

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
  if (!savedName && typedName !== "") {
    localStorage.setItem("savedUserName", typedName);
    displaySavedName(typedName);
  }

  welcomeScreen.classList.add("hidden");
  localStorage.setItem("welcomeDate", today);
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

function loadDate() {
  dateToday.textContent = today;
}

async function loadQuotes() {
  const load = await fetch("data/quotes.json");
  quotes = await load.json();
}

quoteButton.addEventListener("click", () => {
  if(quotes.length === 0) return;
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

copyButton.addEventListener("click", () => {
  copyReady();
});
loadQuotes();
