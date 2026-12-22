
// ===============================
// HABITLY - WEEK 3
// ===============================

// Initial habits
let habits = [
    { id: 1, name: "Drink Water", emoji: "💧", completedDates: [] },
    { id: 2, name: "Read a Book", emoji: "📚", completedDates: [] },
    { id: 3, name: "Exercise", emoji: "🏃", completedDates: [] },
    { id: 4, name: "Meditation", emoji: "🧘", completedDates: [] },
    { id: 5, name: "Journaling", emoji: "✍️", completedDates: [] }
];

let activeFilter = "all";


// ===============================
// DATE HELPERS
// ===============================

function getDateString(daysAgo = 0) {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getTodayDate() {
    return getDateString(0);
}


// ===============================
// LOCAL STORAGE
// ===============================

function saveHabits() {
    localStorage.setItem("habitlyHabits", JSON.stringify(habits));
}

function loadHabits() {
    const savedHabits = localStorage.getItem("habitlyHabits");

    if (savedHabits !== null) {
        try {
            habits = JSON.parse(savedHabits);

            if (!Array.isArray(habits)) {
                habits = [];
            }

            habits.forEach(function(habit) {
                if (!Array.isArray(habit.completedDates)) {
                    habit.completedDates = [];
                }
            });

        } catch (error) {
            console.error("Could not load habits:", error);
        }
    }
}


// ===============================
// STREAK CALCULATION
// ===============================

function calculateStreak(completedDates) {
    if (!completedDates || completedDates.length === 0) {
        return 0;
    }

    let daysAgo = completedDates.includes(getTodayDate()) ? 0 : 1;
    let streak = 0;

    while (completedDates.includes(getDateString(daysAgo))) {
        streak++;
        daysAgo++;
    }

    return streak;
}


// ===============================
// SUMMARY STATISTICS
// ===============================

function updateSummary() {
    const today = getTodayDate();

    const doneToday = habits.filter(function(habit) {
        return habit.completedDates.includes(today);
    }).length;

    const doneTodayElement = document.getElementById("doneToday");
    const bestStreakElement = document.getElementById("bestStreak");
    const thisWeekElement = document.getElementById("thisWeek");

    if (doneTodayElement) {
        doneTodayElement.textContent = doneToday;
    }

    let bestStreak = 0;

    habits.forEach(function(habit) {
        const streak = calculateStreak(habit.completedDates);

        if (streak > bestStreak) {
            bestStreak = streak;
        }
    });

    if (bestStreakElement) {
        bestStreakElement.textContent = bestStreak;
    }

    let weeklyCompleted = 0;
    let weeklyPossible = habits.length * 7;

    habits.forEach(function(habit) {
        for (let i = 0; i < 7; i++) {
            if (habit.completedDates.includes(getDateString(i))) {
                weeklyCompleted++;
            }
        }
    });

    const weeklyPercentage = weeklyPossible === 0
        ? 0
        : Math.round((weeklyCompleted / weeklyPossible) * 100);

    if (thisWeekElement) {
        thisWeekElement.textContent = weeklyPercentage + "%";
    }
}


// ===============================
// WEEKLY CHART
// ===============================

function renderWeeklyChart() {
    const weeklyChart = document.getElementById("weeklyChart");

    if (!weeklyChart) return;

    weeklyChart.innerHTML = "";

    for (let i = 6; i >= 0; i--) {
        const dateString = getDateString(i);

        const date = new Date();
        date.setDate(date.getDate() - i);

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const completedCount = habits.filter(function(habit) {
            return habit.completedDates.includes(dateString);
        }).length;

        const percentage = habits.length === 0
            ? 0
            : Math.round((completedCount / habits.length) * 100);

        const dayContainer = document.createElement("div");
        dayContainer.className = "chart-day";

        if (i === 0) {
            dayContainer.classList.add("today");
        }

        const percentageLabel = document.createElement("span");
        percentageLabel.className = "chart-percentage";
        percentageLabel.textContent = percentage + "%";

        const track = document.createElement("div");
        track.className = "chart-bar-track";

        const bar = document.createElement("div");
        bar.className = "chart-bar";

        // Calculate exact pixel height.
        // Track height is 150px.
        bar.style.height = (percentage * 1.5) + "px";

        if (i === 0) {
            bar.style.backgroundColor = "#0B1F3A";
        } else {
            bar.style.backgroundColor = "#14B8A6";
        }

        const dayLabel = document.createElement("span");
        dayLabel.className = "chart-label";
        dayLabel.textContent = dayName;

        track.appendChild(bar);

        dayContainer.appendChild(percentageLabel);
        dayContainer.appendChild(track);
        dayContainer.appendChild(dayLabel);

        weeklyChart.appendChild(dayContainer);
    }
}


// ===============================
// FILTERS
// ===============================

function updateFilterButtons() {
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(function(button) {
        button.classList.toggle(
            "active",
            button.dataset.filter === activeFilter
        );
    });
}

function setupFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            activeFilter = button.dataset.filter;
            updateFilterButtons();
            renderHabits();
        });
    });
}


// ===============================
// RENDER HABITS
// ===============================

function renderHabits() {
    const habitGrid = document.getElementById("habitGrid");

    if (!habitGrid) return;

    habitGrid.innerHTML = "";

    const today = getTodayDate();

    let filteredHabits = habits;

    if (activeFilter === "done") {
        filteredHabits = habits.filter(function(habit) {
            return habit.completedDates.includes(today);
        });
    }

    if (activeFilter === "pending") {
        filteredHabits = habits.filter(function(habit) {
            return !habit.completedDates.includes(today);
        });
    }

    if (filteredHabits.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";

        if (habits.length === 0) {
            message.textContent = "No habits yet. Add your first habit!";
        } else if (activeFilter === "done") {
            message.textContent = "No completed habits today yet.";
        } else {
            message.textContent = "No pending habits. Great job!";
        }

        habitGrid.appendChild(message);

    } else {
        filteredHabits.forEach(function(habit) {
            const isCompleted = habit.completedDates.includes(today);
            const streak = calculateStreak(habit.completedDates);

            const card = document.createElement("div");
            card.className = "habit-card";

            card.innerHTML = `
                <div class="habit-info">
                    <span class="habit-emoji">${habit.emoji}</span>
                    <h3>${escapeHTML(habit.name)}</h3>
                    <p>🔥 <span class="streak-number">${streak}</span> day streak</p>
                </div>

                <div class="habit-actions">
                    <button class="complete-btn">
                        ${isCompleted ? "Undo" : "Complete"}
                    </button>

                    <button class="delete-btn">
                        Delete
                    </button>
                </div>
            `;

            if (isCompleted) {
                card.classList.add("completed");
            }

            card.querySelector(".complete-btn").addEventListener("click", function() {
                toggleHabit(habit.id);
            });

            card.querySelector(".delete-btn").addEventListener("click", function() {
                deleteHabit(habit.id);
            });

            habitGrid.appendChild(card);
        });
    }

    updateSummary();
    renderWeeklyChart();
    updateFilterButtons();
}


// ===============================
// BASIC HTML ESCAPING
// ===============================

function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
}


// ===============================
// COMPLETE / UNDO HABIT
// ===============================

function toggleHabit(id) {
    const habit = habits.find(function(item) {
        return item.id === id;
    });

    if (!habit) return;

    const today = getTodayDate();
    const index = habit.completedDates.indexOf(today);

    if (index === -1) {
        habit.completedDates.push(today);
    } else {
        habit.completedDates.splice(index, 1);
    }

    saveHabits();
    renderHabits();
}


// ===============================
// ADD HABIT
// ===============================

const habitForm = document.getElementById("habitForm");

if (habitForm) {
    habitForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const habitName = document.getElementById("habitName");
        const habitEmoji = document.getElementById("habitEmoji");
        const habitMessage = document.getElementById("habitMessage");

        const name = habitName.value.trim();

        if (name === "") {
            if (habitMessage) {
                habitMessage.textContent = "Please enter a habit name.";
            }
            return;
        }

        const duplicate = habits.some(function(habit) {
            return habit.name.toLowerCase() === name.toLowerCase();
        });

        if (duplicate) {
            if (habitMessage) {
                habitMessage.textContent = "This habit already exists!";
            }
            return;
        }

        const newHabit = {
            id: Date.now(),
            name: name,
            emoji: habitEmoji ? habitEmoji.value : "🌱",
            completedDates: []
        };

        habits.push(newHabit);

        saveHabits();

        habitForm.reset();

        if (habitMessage) {
            habitMessage.textContent = "Habit added successfully!";
        }

        renderHabits();
    });
}


// ===============================
// DELETE HABIT
// ===============================

function deleteHabit(id) {
    if (!confirm("Are you sure you want to delete this habit?")) {
        return;
    }

    habits = habits.filter(function(habit) {
        return habit.id !== id;
    });

    saveHabits();
    renderHabits();
}


// ===============================
// DAILY QUOTE
// ===============================

async function loadDailyQuote() {
    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");

    if (!quoteText || !quoteAuthor) return;

    const fallbackQuotes = [
        {
            quote: "Small steps every day lead to big results.",
            author: "Unknown"
        },
        {
            quote: "Success is the sum of small efforts repeated daily.",
            author: "Robert Collier"
        },
        {
            quote: "Great things are done by a series of small things brought together.",
            author: "Vincent van Gogh"
        }
    ];

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Quote request failed");
        }

        const data = await response.json();

        quoteText.textContent = '"' + data.quote + '"';
        quoteAuthor.textContent = "— " + data.author;

    } catch (error) {
        const randomQuote = fallbackQuotes[
            Math.floor(Math.random() * fallbackQuotes.length)
        ];

        quoteText.textContent = '"' + randomQuote.quote + '"';
        quoteAuthor.textContent = "— " + randomQuote.author;
    }
}


// ===============================
// CURRENT DATE
// ===============================

function displayCurrentDate() {
    const currentDate = document.getElementById("currentDate");

    if (currentDate) {
        currentDate.textContent = new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });
    }
}


// ===============================
// START HABITLY
// ===============================

loadHabits();
setupFilters();
displayCurrentDate();
renderHabits();
loadDailyQuote();


// ===============================
// DARK MODE TOGGLE
// ===============================

const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;

    if (theme === "dark") {
        themeToggle.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

function initializeTheme() {
    const savedTheme = localStorage.getItem("habitlyTheme");

    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        const prefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;

        setTheme(prefersDark ? "dark" : "light");
    }
}

initializeTheme();

themeToggle.addEventListener("click", function() {
    const currentTheme =
        document.documentElement.dataset.theme || "light";

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    setTheme(newTheme);
    localStorage.setItem("habitlyTheme", newTheme);
});
