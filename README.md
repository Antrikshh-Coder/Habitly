# 🚀 Habitly – Modern Habit Tracking Application

> **CodGen Frontend Development Internship | Habitly**  
> **Week 3 Assignment: Streaks & Insights – Turn Habitly into an Insightful, Data-Driven Habit Tracker**  
> Built by **Antriksh Manwadkar**

---

## 📌 Project Overview

**Habitly** is a clean, modern, and fully functional SaaS habit-tracking dashboard. Upgraded for **CodGen Week 3: Streaks & Insights**, it enhances the application with real-time consecutive streak calculation, a 7-day weekly progress bar chart, interactive habit filtering (All, Done Today, Pending), dynamic dashboard metrics, and edge-case resilience using **Pure Vanilla JavaScript (ES6+)**, CSS3, and browser `localStorage`.

- **Technologies**: Pure HTML5, CSS3, Vanilla JavaScript (Zero external libraries, frameworks, or chart packages)
- **Live Demo (GitHub Pages)**: [https://antrikshh-coder.github.io/Habitly/](https://antrikshh-coder.github.io/Habitly/)
- **GitHub Repository**: [https://github.com/Antrikshh-Coder/Habitly](https://github.com/Antrikshh-Coder/Habitly)

---

## ✨ Features & Week 3 Implementation

### 1. Real-Time Habit Streak Counter
- Implemented `calculateStreak(completedDates)` using pure JavaScript:
  - If today is completed, begins counting consecutively starting from today (`daysAgo = 0`).
  - If today is not yet completed, begins counting backwards starting from yesterday (`daysAgo = 1`).
  - Continues counting consecutive days backwards until a missed day is encountered.
  - A missed day resets the streak count to zero.
  - Safely handles empty or missing completion date arrays.
- Implemented reusable `getDateString(daysAgo)` helper returning dates in `YYYY-MM-DD` format according to the user's local timezone.
- Each habit card dynamically displays its current streak count alongside a glowing fire icon (`🔥 5 days` or `🔥 0 days`).

### 2. 7-Day Weekly Progress Bar Chart
- Renders the last 7 days in chronological order (from 6 days ago up to today).
- Displays day labels (`Mon`, `Tue`, etc.) and date numbers.
- Visually highlights today's column with glowing teal gradient, elevated bar, and a "Today" pill badge.
- Real-time completion formula:
  $$\text{Completion Percentage} = \left(\frac{\text{Habits completed on that day}}{\text{Total number of habits}}\right) \times 100$$
  *(Safely defaults to 0% when total habits is 0, avoiding any `NaN` or division-by-zero).*
- Hover effects with detailed tooltips and smooth CSS transitions.
- Pure CSS bar rendering without installing Chart.js, Recharts, or ApexCharts.
- Automatically updates whenever a habit is completed, uncompleted, added, or deleted.

### 3. Live Dynamic Summary Statistics
- **Done Today**: Real-time completed/total ratio (`3/5`) and circular progress ring with percentage.
- **Best Streak**: Dynamically computes the maximum consecutive streak achieved among all active habits.
- **This Week**: Calculates the overall completion rate across all habits over the last 7 days:
  $$\text{Weekly Consistency Rate} = \left(\frac{\text{Total completions in the last 7 days}}{\text{Total habits} \times 7}\right) \times 100$$
  *(Handles edge cases with zero habits gracefully by displaying 0%).*

### 4. Interactive Habit Filters
- Three tab filters:
  - **All**: Displays all active habits.
  - **Done Today**: Displays only habits completed today.
  - **Pending**: Displays habits that remain to be completed today.
- Each filter button includes live count badges (`All (5)`, `Done Today (2)`, `Pending (3)`).
- Filter persistence: The selected filter remains active when adding, completing, uncompleting, or deleting a habit.
- Filter-specific empty states with friendly guidance:
  - Empty habits list: *"No habits yet! 🌱 Add your first habit today."*
  - Empty Done Today: *"No habits completed yet today! ⏳ Check off a habit above to build your streak."*
  - Empty Pending: *"All caught up! 🎉 Fantastic job, you have completed all habits for today!"*

### 5. Preserved Core Functionalities
- Add new habits with 12-icon emoji picker and inline duplicate/empty validation.
- Toggle habit completion with immediate state feedback.
- Delete habit with confirmation modal.
- Asynchronous DummyJSON Daily Inspiration quote with 5 curated fallback quotes.
- LocalStorage persistence under key `habitlyHabits`.
- Fully responsive across 360px (mobile), 768px (tablet), and 1140px+ (desktop).

---

## 📋 CodGen Week 3 Requirements Checklist & Verification

| Requirement | Specification | Implementation Details |
| :--- | :--- | :--- |
| **Vanilla Stack** | HTML5, CSS3, ES6+ JS | Zero chart libraries or external frameworks. |
| **Streak Counter** | `calculateStreak(completedDates)` | Consecutive day counter with today/yesterday branching and missed-day reset. |
| **Date Helper** | `getDateString(daysAgo)` | Returns `YYYY-MM-DD` in local time. |
| **Weekly Chart** | 7 vertical CSS bars | Last 7 days, completion percentage, today highlight, hover tooltips. |
| **Best Streak** | Max streak among habits | Dynamic value, auto-updating on completion change. |
| **This Week** | 7-day overall completion rate | Accurately calculates 7-day completion percentage across all habits. |
| **Done Today** | Today's completion ratio | Preserved and updated dynamically with progress ring. |
| **Habit Filters** | All, Done Today, Pending | Instant filtering, active tab styling, filter-specific empty states. |
| **Filter Stability** | Retain filter across actions | Preserves active filter after adding, completing, or deleting habits. |
| **Edge Cases** | 14 test scenarios | Verified 100% pass across all 14 edge cases. |

---

## 📁 Project Structure

```text
Habitly/
│
├── index.html        # Semantic HTML5 markup with chart, filters, cards, and modal containers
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
*CodGen Frontend Development Internship – Week 3*  
Built with the CodGen Frontend Internship | [codgen.in](https://codgen.in)
