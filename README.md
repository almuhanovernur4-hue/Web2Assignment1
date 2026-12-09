# PulseLog

## Description
PulseLog is a personal all-in-one web journal. In the final project it will
combine a convenient schedule, a calorie calculator, workout programs, a
mental diary for writing down thoughts, and a separate block for quotes.

This repository contains **Assignment 1**: a server built only with the
built-in Node.js modules `http`, `fs` and `path` (no Express, no third-party
libraries).

## Team
- [Your Full Name], group [Your Group]

## Installation and Run
1. Install Node.js (https://nodejs.org).
2. Open a terminal in the project folder.
3. Start the server:
   ```bash
   node server.js
   ```
4. Open http://localhost:3000 in the browser.

No `npm install` is needed because there are no dependencies.

## Routes
| Method | Route                           | Description                         | Status |
|--------|---------------------------------|-------------------------------------|--------|
| GET    | `/`                             | Home page (`views/index.html`)      | 200    |
| GET    | `/about`                        | About page (`views/about.html`)     | 200    |
| GET    | `/contact`                      | Contact page (`views/contact.html`) | 200    |
| GET    | `/style.css`, `/public/style.css` | Stylesheet (`text/css`)           | 200    |
| GET    | any other route                 | 404 page (`views/404.html`)         | 404    |
| any    | file read error                 | Plain text error                    | 500    |
| non-GET| any route                       | Method not allowed                  | 405    |

Every incoming request is logged to the console as `METHOD URL`.

## Project Structure
```
project-root/
├── public/style.css
├── views/index.html, about.html, contact.html, 404.html
├── server.js
├── package.json
└── README.md
```

## Use of AI Tools
I used an AI assistant (Claude by Anthropic) to help generate the initial
version of the code and the explanations. I reviewed, tested and understood
the code, and I can explain every part of it during the defense.