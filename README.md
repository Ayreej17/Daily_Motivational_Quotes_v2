# Daily Motivational Quotes

A lightweight, static web application that delivers random motivational and programming quotes at the click of a button, complete with one-click clipboard copying.

## Features
- **Daily Welcome Screen:** Greets you once per day and remembers your name across visits using `localStorage`.
- **One Quote Per Day Lock:** Claims one random quote per day and automatically locks until the next day (`Claimed` status).
- **One-Click Copy:** Copy your daily quote directly to your clipboard with instant visual feedback.
- **Responsive Design:** Adapts cleanly across desktop and mobile viewports.
- 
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
    ├── pencil.svg
    └── scroll-document-story.svg
