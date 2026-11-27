# 🚀 Habitly – Modern Habit Tracking Application

> **CodGen Frontend Development Internship | Habitly**  
> **Week 2 Assignment: MAKE IT WORK – Turn Habitly into a Functional Habit Tracking Application**  
> Built by **Antriksh Manwadkar**

---

## 📌 Project Overview

**Habitly** is a clean, modern, and fully functional SaaS habit-tracking dashboard. Upgraded for **CodGen Week 2**, it transforms the static Week 1 design into an interactive, data-driven web application using **Pure Vanilla JavaScript (ES6+)**, browser `localStorage`, and the **DummyJSON Quotes API**.

- **Technologies**: Pure HTML5, CSS3, Vanilla JavaScript (Zero external frameworks/libraries)
- **Live Demo (GitHub Pages)**: [https://antrikshh-coder.github.io/Habitly/](https://antrikshh-coder.github.io/Habitly/)
- **GitHub Repository**: [https://github.com/Antrikshh-Coder/Habitly](https://github.com/Antrikshh-Coder/Habitly)

---

## ✨ Features & Week 2 Implementation

### 1. Data-First JavaScript Array Architecture
- Dynamic habit management storing habits in an array of objects:
  ```javascript
  {
    id: "habit-1",
    name: "Drink 2L Water",
    emoji: "💧",
    completedDates: []
  }
  ```
- 5 Default habits initialized on first launch:
  1. 💧 Drink 2L Water
  2. 📚 Read 20 Pages
  3. 🏃 Morning Exercise
  4. 🧘 Meditation
  5. 💻 Learn Coding
- Safe initialization: User modifications and deleted states are persisted and never overwritten with defaults on refresh.

### 2. Dynamic Habit Rendering
- `renderHabits()` and `createHabitCard(habit)` dynamically construct cards with semantic HTML.
- Preserved category pastel tags (Health, Learning, Fitness, Wellness, Productivity) and teal-highlighted active streak tags.

### 3. Add New Habit Component
- Input field with keyboard Enter submission support.
- Interactive 12-icon emoji picker (`💧 📚 🏃 🧘 💻 🎨 🎯 🥗 🚴 🎵 🌱 💤`).
- Full inline validation (no blocking `alert()` popups):
  - Rejects empty or whitespace-only inputs ("Please enter a habit name.").
  - Case-insensitive duplicate detection ("This habit already exists!").
  - Success feedback toast ("Habit added successfully! 🎉").

### 4. Complete & Undo Tracking
- Toggle completion button with real-time state feedback.
- Incomplete: `Complete`
- Completed: `✓ Completed` (teal highlight, active background).
- Uses local calendar dates formatted as `YYYY-MM-DD` via `new Date().toLocaleDateString('en-CA')` (preventing UTC timezone shift bugs).

### 5. Delete with Confirmation
- Clean trash icon on every habit card.
- Native `confirm()` dialog prevents accidental deletion.
- Immediately removes habit, updates localStorage, and updates live statistics.

### 6. Live Dynamic Summary Metrics
- **Done Today**: Dynamically displays completed/total ratio (e.g., `3/5`).
- **Circular Progress Ring**: Dynamically updates conic-gradient and percentage label (`60%`).
- **Rhythm Tracker Widget**: Updates upper box score, percentage, and remaining counts.
- **Empty State**: Beautiful illustration and message (`No habits yet! 🌱`) when all habits are deleted.

### 7. Local Storage Persistence
- Storage key: `habitlyHabits`.
- Robust `try/catch` wrapper protecting against missing data, invalid JSON, and quota limitations.
- Preserves IDs, emojis, names, and completion history across browser sessions.

### 8. Daily Motivational Quote API
- Live fetch from `https://dummyjson.com/quotes/random` using `async/await` and `try/catch`.
- Initial loading state: `Loading your daily inspiration... ✨`
- Fallback system: 5 curated motivational quotes automatically displayed if the network or API fails.
- Manual "New Quote" refresh button.

---

## 📋 CodGen Week 2 Checklist & Requirements Verification

| Requirement | Specification | Implementation Details |
| :--- | :--- | :--- |
| **Vanilla Stack** | HTML5, CSS3, ES6+ JS | Zero external UI libraries, frameworks, or bundlers. |
| **Initial Array** | 5 default habits | Initialized when localStorage is empty; preserved across refreshes. |
| **Dynamic Cards** | `habits.map(createHabitCard).join("")` | Generated dynamically inside `renderHabits()`. |
| **Add Habit** | Input, button, 12 emojis, Enter key | Validated for empty and case-insensitive duplicates with inline feedback. |
| **Complete Today** | `YYYY-MM-DD` with `en-CA` | Toggles date in `completedDates`; button shifts between Complete and ✓ Completed. |
| **Delete Habit** | Trash icon with `confirm()` | Prompts user; safely removes habit and updates statistics on confirmation. |
| **Live Statistics** | Done Today ratio & ring | Dynamically reflects done/total habits and progress ring gradient. |
| **Empty State** | Illustration + guidance | Appears when all habits are deleted; auto-clears on new habit creation. |
| **localStorage** | Key `habitlyHabits` | Encapsulated in `saveHabits()` and `loadHabits()` with error handling. |
| **Quote API** | DummyJSON + 5 fallbacks | Loaded asynchronously via `loadDailyQuote()`; non-blocking. |

---

## 📁 Project Structure

```text
Habitly/
│
├── index.html        # Semantic HTML5 markup with dynamic containers
├── style.css         # Pure CSS3 stylesheet using CSS variables, Grid, and Flexbox
├── script.js         # Modular Vanilla JavaScript (ES6+) application logic
├── logo.jpg          # Official Habitly brand logo
├── .nojekyll         # GitHub Pages static deploy marker
└── README.md         # Comprehensive project documentation
```

---

## 🚀 How to Run Locally

```bash
# Option 1: Direct open in default browser
open index.html

# Option 2: Lightweight local HTTP server
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

---

## 👨‍💻 Author

**Antriksh Manwadkar**  
*CodGen Frontend Development Internship – Week 2*  
Built with the CodGen Frontend Internship | [codgen.in](https://codgen.in)
