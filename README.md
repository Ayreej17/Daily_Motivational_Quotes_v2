# Daily Motivational Quotes

A lightweight, static web application that delivers random motivational and programming quotes at the click of a button, complete with one-click clipboard copying.

**Live Demo:** [View Live Site](https://your-live-link-here.vercel.app)

## Features
- **Random Quote Generator:** Fetches quotes asynchronously from a local `quotes.json` dataset and displays a random entry without page reloads.
- **One-Click Copy:** Uses the browser Clipboard API (`navigator.clipboard`) with instant UI feedback and safeguards against copying placeholder text.
- **Zero Backend Dependencies:** Built purely with vanilla HTML, CSS, and JavaScript for instant static deployment.

## Project Structure
```text
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── data/
│   └── quotes.json
└── Icons/
    ├── copy-alt.svg
    ├── pencil.svg
    └── scroll-document-story.svg
