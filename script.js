/**
 * Habitly – Modern Habit Tracking Application
 * CodGen Frontend Development Internship | Week 2 Assignment
 * Technology: Pure Vanilla JavaScript (ES6+)
 */

// =============================================================================
// 1. CONSTANTS & INITIAL DATA
// =============================================================================

const STORAGE_KEY = 'habitlyHabits';
const QUOTE_API_URL = 'https://dummyjson.com/quotes/random';

const AVAILABLE_EMOJIS = ['💧', '📚', '🏃', '🧘', '💻', '🎨', '🎯', '🥗', '🚴', '🎵', '🌱', '💤'];

const DEFAULT_HABITS = [
  { id: 'habit-1', name: 'Drink 2L Water', emoji: '💧', completedDates: [] },
  { id: 'habit-2', name: 'Read 20 Pages', emoji: '📚', completedDates: [] },
  { id: 'habit-3', name: 'Morning Exercise', emoji: '🏃', completedDates: [] },
  { id: 'habit-4', name: 'Meditation', emoji: '🧘', completedDates: [] },
  { id: 'habit-5', name: 'Learn Coding', emoji: '💻', completedDates: [] }
];

const FALLBACK_QUOTES = [
  { quote: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { quote: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { quote: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { quote: "Small daily improvements are the key to staggering long-term results.", author: "Unknown" }
];

// Emoji-to-category mapping for styling badges
const EMOJI_CATEGORY_MAP = {
  '💧': { name: 'Health', badgeClass: 'badge-health', wrapClass: 'emoji-health' },
  '📚': { name: 'Learning', badgeClass: 'badge-learning', wrapClass: 'emoji-learning' },
  '🏃': { name: 'Fitness', badgeClass: 'badge-fitness', wrapClass: 'emoji-fitness' },
  '🧘': { name: 'Wellness', badgeClass: 'badge-wellness', wrapClass: 'emoji-wellness' },
  '💻': { name: 'Productivity', badgeClass: 'badge-productivity', wrapClass: 'emoji-productivity' },
  '🎨': { name: 'Creative', badgeClass: 'badge-learning', wrapClass: 'emoji-learning' },
  '🎯': { name: 'Focus', badgeClass: 'badge-productivity', wrapClass: 'emoji-productivity' },
  '🥗': { name: 'Nutrition', badgeClass: 'badge-health', wrapClass: 'emoji-health' },
  '🚴': { name: 'Fitness', badgeClass: 'badge-fitness', wrapClass: 'emoji-fitness' },
  '🎵': { name: 'Mindfulness', badgeClass: 'badge-wellness', wrapClass: 'emoji-wellness' },
  '🌱': { name: 'Growth', badgeClass: 'badge-wellness', wrapClass: 'emoji-wellness' },
  '💤': { name: 'Rest', badgeClass: 'badge-health', wrapClass: 'emoji-health' }
};

// =============================================================================
// 2. APPLICATION STATE
// =============================================================================

let habits = [];
let selectedEmoji = AVAILABLE_EMOJIS[0];
let feedbackTimeout = null;

// =============================================================================
// 3. DATE UTILITIES
// =============================================================================

/**
 * Returns today's date formatted as YYYY-MM-DD in the local calendar.
 * Uses en-CA to avoid timezone shift errors from toISOString().
 */
function getTodayDate() {
  return new Date().toLocaleDateString('en-CA');
}

/**
 * Formats today's human-readable date for the header.
 */
function updateHeaderDate() {
  const headerDateEl = document.getElementById('header-date');
  if (!headerDateEl) return;
  const now = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  headerDateEl.textContent = now.toLocaleDateString('en-GB', options);
}

// =============================================================================
// 4. STORAGE FUNCTIONS
// =============================================================================

/**
 * Loads habits from localStorage.
 * Initializes default habits ONLY when there is no valid saved user data.
 * Safe against missing data, invalid JSON, or storage quota errors.
 */
function loadHabits() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);

    if (rawData === null) {
      // First time loading the app – initialize default habits
      habits = DEFAULT_HABITS.map(h => ({
        id: h.id,
        name: h.name,
        emoji: h.emoji,
        completedDates: [...h.completedDates]
      }));
      saveHabits();
      return habits;
    }

    const parsedData = JSON.parse(rawData);

    if (Array.isArray(parsedData)) {
      // Validate object structure
      habits = parsedData.filter(item => (
        item &&
        typeof item === 'object' &&
        item.id !== undefined &&
        typeof item.name === 'string' &&
        typeof item.emoji === 'string' &&
        Array.isArray(item.completedDates)
      ));
      return habits;
    }

    console.warn('Invalid habit data structure in localStorage. Re-initializing defaults.');
    habits = DEFAULT_HABITS.map(h => ({ ...h, completedDates: [...h.completedDates] }));
    saveHabits();
    return habits;
  } catch (error) {
    console.error('Failed to read habits from localStorage:', error);
    if (!habits || habits.length === 0) {
      habits = DEFAULT_HABITS.map(h => ({ ...h, completedDates: [...h.completedDates] }));
    }
    return habits;
  }
}

/**
 * Persists habits array to browser localStorage.
 */
function saveHabits() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    return true;
  } catch (error) {
    console.error('Failed to save habits to localStorage:', error);
    return false;
  }
}

// =============================================================================
// 5. HELPER FUNCTIONS
// =============================================================================

/**
 * Escapes HTML entities to prevent XSS attacks when rendering user inputs.
 */
function escapeHtml(string) {
  if (typeof string !== 'string') return '';
  return string
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Returns category info for a given emoji.
 */
function getCategoryInfo(emoji) {
  return EMOJI_CATEGORY_MAP[emoji] || {
    name: 'Habit',
    badgeClass: 'badge-wellness',
    wrapClass: 'emoji-wellness'
  };
}

// =============================================================================
// 6. CARD GENERATION & RENDERING
// =============================================================================

/**
 * Generates the HTML markup for a single habit card.
 * @param {Object} habit
 * @returns {string}
 */
function createHabitCard(habit) {
  const today = getTodayDate();
  const isCompleted = habit.completedDates.includes(today);
  const category = getCategoryInfo(habit.emoji);
  const safeName = escapeHtml(habit.name);

  // Status indicator
  const streakText = isCompleted ? '1 day' : '7 days';

  return `
    <article class="habit-card ${isCompleted ? 'is-completed' : ''}" data-id="${habit.id}">
      <div class="habit-top">
        <div class="habit-emoji-wrap ${category.wrapClass}" aria-hidden="true">${habit.emoji}</div>
        <div class="habit-top-actions">
          <span class="category-badge ${category.badgeClass}">${category.name}</span>
          <button
            type="button"
            class="btn-delete"
            data-action="delete"
            data-id="${habit.id}"
            title="Delete ${safeName}"
            aria-label="Delete ${safeName}"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </div>
      </div>

      <div class="habit-body">
        <h3 class="habit-name">${safeName}</h3>
        <div class="streak-row">
          <span class="streak-fire" aria-hidden="true">🔥</span>
          <span class="streak-text">Streak: <strong class="streak-highlight">${streakText}</strong></span>
        </div>
      </div>

      <button
        type="button"
        class="btn-complete ${isCompleted ? 'completed' : ''}"
        data-action="toggle"
        data-id="${habit.id}"
        aria-pressed="${isCompleted}"
        aria-label="${isCompleted ? 'Undo completion for ' + safeName : 'Complete ' + safeName}"
      >
        <span class="btn-icon" aria-hidden="true">✓</span> ${isCompleted ? '✓ Completed' : 'Complete'}
      </button>
    </article>
  `;
}

/**
 * Returns HTML markup for the empty state when no habits exist.
 * @returns {string}
 */
function showEmptyState() {
  return `
    <div class="empty-state" role="status">
      <div class="empty-state-icon" aria-hidden="true">🌱</div>
      <h3 class="empty-state-title">No habits yet! 🌱</h3>
      <p class="empty-state-desc">Every great journey begins with one small step. Add your first habit today.</p>
    </div>
  `;
}

/**
 * Reads habits array, generates cards, and updates UI summary statistics.
 */
function renderHabits() {
  const grid = document.getElementById('habits-grid');
  if (!grid) return;

  if (habits.length === 0) {
    grid.innerHTML = showEmptyState();
  } else {
    grid.innerHTML = habits.map(createHabitCard).join('');
  }

  updateSummary();
}

/**
 * Updates dynamic statistics (Done Today, percentage, circular ring, and counts).
 */
function updateSummary() {
  const today = getTodayDate();
  const total = habits.length;
  const completedToday = habits.filter(h => h.completedDates.includes(today)).length;
  const percentage = total > 0 ? Math.round((completedToday / total) * 100) : 0;

  // Stat Card 1: Done Today
  const statDoneEl = document.getElementById('stat-done-today');
  if (statDoneEl) {
    statDoneEl.textContent = `${completedToday}/${total}`;
  }

  // Circular Progress Ring
  const ringEl = document.getElementById('stat-progress-ring');
  const ringTextEl = document.getElementById('stat-ring-text');
  if (ringEl) {
    ringEl.style.background = `conic-gradient(var(--teal) 0% ${percentage}%, var(--border) ${percentage}% 100%)`;
    ringEl.setAttribute('aria-valuenow', percentage);
    ringEl.setAttribute('aria-label', `${percentage}% of habits completed today`);
  }
  if (ringTextEl) {
    ringTextEl.textContent = `${percentage}%`;
  }

  // Section Header Counts (e.g. "0 completed  5 total habits")
  const completedCountEl = document.getElementById('habits-completed-count');
  if (completedCountEl) {
    completedCountEl.textContent = completedToday;
  }

  const totalCountEl = document.getElementById('habits-total-count');
  if (totalCountEl) {
    totalCountEl.textContent = total;
  }

  // Active Habits Badge in Section Header (if present)
  const activeCountEl = document.getElementById('active-habits-count');
  if (activeCountEl) {
    activeCountEl.textContent = `${total} Active Habit${total === 1 ? '' : 's'}`;
  }

  // Hero Rhythm Tracker Widget
  const rhythmScoreEl = document.getElementById('rhythm-score-main');
  if (rhythmScoreEl) {
    rhythmScoreEl.innerHTML = `${completedToday}<span class="score-dim">/${total}</span>`;
  }

  const rhythmTagEl = document.getElementById('rhythm-score-tag');
  if (rhythmTagEl) {
    rhythmTagEl.textContent = `${percentage}% Completed`;
  }

  const rhythmRemainingEl = document.getElementById('rhythm-remaining');
  if (rhythmRemainingEl) {
    const remaining = Math.max(0, total - completedToday);
    rhythmRemainingEl.textContent = `${remaining} habit${remaining === 1 ? '' : 's'} remaining`;
  }

  const rhythmDayCurrentEl = document.getElementById('rhythm-day-current');
  if (rhythmDayCurrentEl) {
    rhythmDayCurrentEl.textContent = `${completedToday}/${total}`;
  }
}

// =============================================================================
// 7. HABIT ACTIONS: TOGGLE COMPLETE & DELETE
// =============================================================================

/**
 * Toggles completion status for today's date for a specific habit.
 * @param {string} habitId
 */
function toggleComplete(habitId) {
  const habit = habits.find(h => String(h.id) === String(habitId));
  if (!habit) return;

  const today = getTodayDate();
  const dateIndex = habit.completedDates.indexOf(today);

  if (dateIndex === -1) {
    // Add today's date
    habit.completedDates.push(today);
  } else {
    // Remove today's date (undo completion)
    habit.completedDates.splice(dateIndex, 1);
  }

  saveHabits();
  renderHabits();
}

/**
 * Prompts user for confirmation and removes habit from state and storage.
 * @param {string} habitId
 */
function deleteHabit(habitId) {
  const habit = habits.find(h => String(h.id) === String(habitId));
  if (!habit) return;

  const confirmed = confirm(`Are you sure you want to delete "${habit.name}"?`);
  if (!confirmed) return;

  habits = habits.filter(h => String(h.id) !== String(habitId));
  saveHabits();
  renderHabits();
}

// =============================================================================
// 8. ADD HABIT COMPONENT & VALIDATION
// =============================================================================

/**
 * Displays an inline validation or success message.
 * @param {string} message
 * @param {'error'|'success'} type
 */
function showFormFeedback(message, type = 'error') {
  const msgEl = document.getElementById('habit-form-msg');
  if (!msgEl) return;

  if (feedbackTimeout) {
    clearTimeout(feedbackTimeout);
    feedbackTimeout = null;
  }

  msgEl.textContent = message;
  msgEl.className = `form-feedback show ${type}`;

  // Automatically hide message after 3.5 seconds
  feedbackTimeout = setTimeout(() => {
    msgEl.className = 'form-feedback';
    msgEl.textContent = '';
  }, 3500);
}

/**
 * Clears any active inline feedback.
 */
function clearFormFeedback() {
  const msgEl = document.getElementById('habit-form-msg');
  if (msgEl) {
    msgEl.className = 'form-feedback';
    msgEl.textContent = '';
  }
  if (feedbackTimeout) {
    clearTimeout(feedbackTimeout);
    feedbackTimeout = null;
  }
}

/**
 * Handles adding a new habit.
 */
function addHabit() {
  const inputEl = document.getElementById('habit-name-input');
  if (!inputEl) return;

  const rawValue = inputEl.value;
  const trimmedName = rawValue.trim();

  // Validation 1: Empty or whitespace-only input
  if (!trimmedName) {
    showFormFeedback('Please enter a habit name.', 'error');
    inputEl.focus();
    return;
  }

  // Validation 2: Case-insensitive duplicate detection
  const isDuplicate = habits.some(
    h => h.name.trim().toLowerCase() === trimmedName.toLowerCase()
  );

  if (isDuplicate) {
    showFormFeedback('This habit already exists!', 'error');
    inputEl.focus();
    return;
  }

  // Create new habit object
  const newHabit = {
    id: `habit-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: trimmedName,
    emoji: selectedEmoji,
    completedDates: []
  };

  habits.push(newHabit);
  saveHabits();
  renderHabits();

  // Clear input & display success feedback
  inputEl.value = '';
  showFormFeedback('Habit added successfully! 🎉', 'success');
  inputEl.focus();
}

/**
 * Renders the emoji picker buttons.
 */
function setupEmojiPicker() {
  const pickerEl = document.getElementById('emoji-picker');
  if (!pickerEl) return;

  pickerEl.innerHTML = AVAILABLE_EMOJIS.map(emoji => `
    <button
      type="button"
      class="emoji-btn ${emoji === selectedEmoji ? 'selected' : ''}"
      data-emoji="${emoji}"
      role="radio"
      aria-checked="${emoji === selectedEmoji}"
      aria-label="Select ${emoji} icon"
    >
      ${emoji}
    </button>
  `).join('');

  pickerEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.emoji-btn');
    if (!btn) return;

    selectedEmoji = btn.dataset.emoji;

    // Update active class & aria-checked
    pickerEl.querySelectorAll('.emoji-btn').forEach(b => {
      const isSelected = b.dataset.emoji === selectedEmoji;
      b.classList.toggle('selected', isSelected);
      b.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    });
  });
}

// =============================================================================
// 9. DAILY MOTIVATIONAL QUOTE API
// =============================================================================

/**
 * Fetches a random quote from DummyJSON Quotes API.
 * Falls back to local curated list on network failure or rate limit.
 */
async function loadDailyQuote() {
  const quoteTextEl = document.getElementById('daily-quote-text');
  const quoteAuthorEl = document.getElementById('daily-quote-author');
  if (!quoteTextEl) return;

  quoteTextEl.textContent = 'Loading your daily inspiration... ✨';
  quoteTextEl.classList.add('loading');
  if (quoteAuthorEl) quoteAuthorEl.textContent = '';

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const response = await fetch(QUOTE_API_URL, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Quote API returned status ${response.status}`);
    }

    const data = await response.json();

    if (data && data.quote && data.author) {
      quoteTextEl.textContent = data.quote;
      if (quoteAuthorEl) quoteAuthorEl.textContent = data.author;
    } else {
      throw new Error('Invalid quote data payload');
    }
  } catch (error) {
    console.warn('Quote API failed or timed out. Using curated fallback quote.', error);

    // Pick a random fallback quote
    const randomIndex = Math.floor(Math.random() * FALLBACK_QUOTES.length);
    const fallback = FALLBACK_QUOTES[randomIndex];

    quoteTextEl.textContent = fallback.quote;
    if (quoteAuthorEl) quoteAuthorEl.textContent = fallback.author;
  } finally {
    quoteTextEl.classList.remove('loading');
  }
}

// =============================================================================
// 10. EVENT DELEGATION & INITIALIZATION
// =============================================================================

/**
 * Sets up all event listeners with clean delegation.
 */
function setupEventListeners() {
  // Add Habit Form submission (clicks and Enter key)
  const addHabitForm = document.getElementById('add-habit-form');
  if (addHabitForm) {
    addHabitForm.addEventListener('submit', (event) => {
      event.preventDefault();
      addHabit();
    });
  }

  // Clear feedback on typing in habit input
  const habitInputEl = document.getElementById('habit-name-input');
  if (habitInputEl) {
    habitInputEl.addEventListener('input', () => {
      clearFormFeedback();
    });
  }

  // Event Delegation for Habit Grid actions (Toggle Complete & Delete)
  const habitsGrid = document.getElementById('habits-grid');
  if (habitsGrid) {
    habitsGrid.addEventListener('click', (event) => {
      // Complete / Undo toggle
      const toggleBtn = event.target.closest('[data-action="toggle"]');
      if (toggleBtn) {
        const habitId = toggleBtn.dataset.id;
        if (habitId) toggleComplete(habitId);
        return;
      }

      // Delete habit
      const deleteBtn = event.target.closest('[data-action="delete"]');
      if (deleteBtn) {
        const habitId = deleteBtn.dataset.id;
        if (habitId) deleteHabit(habitId);
        return;
      }
    });
  }

  // Refresh Quote button
  const refreshQuoteBtn = document.getElementById('btn-refresh-quote');
  if (refreshQuoteBtn) {
    refreshQuoteBtn.addEventListener('click', () => {
      loadDailyQuote();
    });
  }
}

/**
 * Initializes the Habitly application.
 */
function init() {
  updateHeaderDate();
  setupEmojiPicker();
  setupEventListeners();

  // Load habits and render
  loadHabits();
  renderHabits();

  // Load daily quote asynchronously (does not block initial load)
  loadDailyQuote();
}

// Bootstrap when DOM is fully loaded
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

// Expose application methods for testing/inspection
if (typeof window !== 'undefined') {
  window.HabitlyApp = {
    loadHabits,
    saveHabits,
    renderHabits,
    createHabitCard,
    addHabit,
    toggleComplete,
    deleteHabit,
    updateSummary,
    showEmptyState,
    loadDailyQuote,
    getTodayDate,
    getHabits: () => habits
  };
}
