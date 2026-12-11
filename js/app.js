const quoteText = document.getElementById("quote-text");
const quoteButton = document.getElementById("quote-btn");
const copyButton = document.getElementById("copy-quote")
const copyLabel = document.getElementById("btn-label");
let quotes = [];
let ready = false;

async function loadQuotes() {
  const load = await fetch("data/quotes.json");
  quotes = await load.json();
}

quoteButton.addEventListener("click", () => {
  if(quotes.length === 0) return;

  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
  ready = true;
});

async function copyReady() {
  if (ready === true) {
    await navigator.clipboard.writeText(quoteText.textContent);
    copyLabel.textContent = "Copied to Clipboard!";
  }
  else {
    copyLabel.textContent = "Failed to copy.";
    quoteText.textContent = "Generate a quote first!";

    setTimeout(() => {
      if (!ready) {
        quoteText.textContent = "Click the button below for your quote!";
        }
      }, 3000);

  }
  setTimeout(() => {
    copyLabel.textContent = "Copy to clipboard";
      }, 3000);
}

copyButton.addEventListener("click", () => {
  copyReady();
});

loadQuotes();
