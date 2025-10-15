# JavaScript Challenge Urdu 🇵🇰

A fully client-side **React.js** learning platform inspired by [JSChallenger.com](https://www.jschallenger.com/), designed for Urdu-speaking students to **practice JavaScript step by step** — from beginner to advanced concepts.

---

## 🌐 Overview

**JavaScript Challenge Urdu** is a browser-based interactive platform where students can learn JavaScript in **Roman Urdu**, solve exercises, and instantly see their results in the browser — without needing any backend.

---

## 🧱 Tech Stack

- **React.js (Vite or CRA)** — Frontend framework  
- **LocalStorage** — To save user progress  
- **Tailwind CSS** — For modern UI styling  
- **Prism.js** — Syntax highlighting for code editor  
- **React CodeMirror** or **Monaco Editor** — For writing and testing code  
- **Static Deployment** — Build and upload directly to cPanel

---

## 🎯 Learning Structure

The app is divided into sections just like JSChallenger, covering **Beginner**, **Intermediate**, and **DOM** levels — all in **Urdu explanations** but **English code practice**.

Each topic has:
- Intro in Roman Urdu (explaining the concept simply)
- 5–30 exercises
- Instant output checker
- “Mark Complete” system using LocalStorage

---

## 🧩 Categories & Exercises

### 🔰 Beginner JavaScript

| Topic | Exercises | Description |
|-------|------------|-------------|
| Variables | 15 | Variables declare aur assign karna seekhiye |
| Booleans | 5 | True/False values ka use seekhiye |
| Operators | 19 | Numbers aur comparison operators par practice |
| Strings | 27 | Text ko combine, slice, aur manipulate karna |
| Conditionals | 16 | If/else se decision making |
| Functions I | 23 | Functions likhna aur arguments use karna |
| Arrays | 17 | Arrays banana, access aur modify karna |
| Objects | 15 | Objects ke sath kaam karna aur unke properties access karna |
| Loops | 9 | For aur While loops ka use karna |

---

### ⚙️ Intermediate JavaScript

| Topic | Exercises | Description |
|-------|------------|-------------|
| Array Methods | 29 | map(), filter(), reduce() jaise methods seekhiye |
| Objects II | 5 | Advanced object features aur utilities |
| Scope | 9 | Function, block aur global scope samajhiye |
| Functions II | 8 | Arrow functions aur rest parameters |
| Async JS | 12 | setTimeout, Promises, async/await ka use |

---

### 🧠 DOM Manipulation

| Topic | Exercises | Description |
|-------|------------|-------------|
| DOM Selector Methods | 4 | Elements ko querySelector se select karna |
| Events & User Interaction | 5 | Click aur input events handle karna |
| DOM Manipulation | 4 | Elements create, remove aur modify karna |
| DOM Fundamentals | 5 | DOM ke mixed exercises |
| DOM Recursive Functions | 1 | Recursive DOM traversal |

---

### 🚀 JavaScript Practice Challenges

| Topic | Exercises | Description |
|-------|------------|-------------|
| JS Fundamentals | 24 | Strings, numbers, aur logic par challenges |
| JS Arrays | 22 | Array operations aur real challenges |
| JS Objects | 19 | Object creation aur manipulation |
| JS Dates | 8 | Date objects ke sath kaam karna |
| JS Sets | 7 | Sets create karna aur un par operations |

---

## 🧠 Features

✅ 100% Client-Side (No Backend Required)  
✅ Urdu Descriptions + English Code Practice  
✅ Progress Tracking with LocalStorage  
✅ Auto Theme (Light/Dark)  
✅ Responsive for all devices  
✅ “Check Answer” and “Show Solution” options  
✅ Separate score & completion page

---

## ⚙️ Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/js-challenge-urdu.git

# Enter directory
cd js-challenge-urdu

# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build
```

Then simply **upload the build folder to your cPanel** and launch your site.

---

## 📁 Project Structure

```
src/
 ┣ components/
 ┃ ┣ Editor.jsx
 ┃ ┣ ExerciseCard.jsx
 ┃ ┣ ProgressBar.jsx
 ┃ ┗ Navbar.jsx
 ┣ data/
 ┃ ┣ beginner.js
 ┃ ┣ intermediate.js
 ┃ ┣ dom.js
 ┃ ┗ challenges.js
 ┣ pages/
 ┃ ┣ Home.jsx
 ┃ ┣ Category.jsx
 ┃ ┣ Exercise.jsx
 ┃ ┗ Progress.jsx
 ┣ utils/
 ┃ ┗ localStorage.js
 ┣ App.jsx
 ┣ index.jsx
 ┗ styles/
    ┗ global.css
```

---

## 🏁 Future Enhancements

- Add **Leaderboard system**  
- Add **Urdu audio explanations** for beginners  
- Add **Random challenge mode**  
- Add **Code sharing** via link  

---

## ✨ Credits

Inspired by [JSChallenger.com](https://www.jschallenger.com/)  
Developed with ❤️ by **Mentor Abdullah Waseem** for Urdu learners.
# javascript-challange
