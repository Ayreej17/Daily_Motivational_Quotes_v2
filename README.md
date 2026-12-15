# Daily Motivational Quotes ✏️

A lightweight, mobile-first daily quote web app built with HTML, CSS, and Vanilla JavaScript.

## Features
- **One-a-Day Quote Lock:** Limits users to one random quote per calendar day using `localStorage`.
- **Daily Streak Tracker:** Tracks consecutive daily visits (`Streak: X 🔥`) and resets if a day is missed.
- **Favorites Collection:** Save, view, and remove favorite quotes.
- **Custom Quotes ("Your Quotes"):** Add personal quotes with optional authors that merge directly into the daily random pool.
- **One-Click Copy:** Copy the daily quote straight to the clipboard.

**Live Demo:** [View Live Site](https://dailymotivationalquotes.vercel.app/)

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
    ├── drawer-alt.svg
    ├── menu-burger.svg
    ├── pencil.svg
    ├── scroll-document-story.svg
    ├── star-active.svg
    ├── star.svg
    ├── user-logout.svg
    ├── user-pen.svg
    └── user-writer.svg
