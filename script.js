
// Habit data
let habits = [
    {
        id: 1,
        name: "Drink Water",
        emoji: "💧",
        description: "Stay hydrated throughout the day.",
        completedDates: []
    },
    {
        id: 2,
        name: "Read a Book",
        emoji: "📚",
        description: "Read at least 10 pages today.",
        completedDates: []
    },
    {
        id: 3,
        name: "Exercise",
        emoji: "🏃",
        description: "Move your body and stay active.",
        completedDates: []
    },
    {
        id: 4,
        name: "Meditation",
        emoji: "🧘",
        description: "Take a moment to relax your mind.",
        completedDates: []
    },
    {
        id: 5,
        name: "Journaling",
        emoji: "✍️",
        description: "Write down your thoughts today.",
        completedDates: []
    }
];

// Get today's date
function getTodayDate() {
    return new Date().toLocaleDateString("en-CA");
}

// Save habits
function saveHabits() {
    try {
        localStorage.setItem("habitlyHabits", JSON.stringify(habits));
    } catch (error) {
        console.log("Could not save habits:", error);
    }
}

// Load habits
function loadHabits() {
    try {
        const savedHabits = localStorage.getItem("habitlyHabits");

        if (savedHabits) {
            const parsedHabits = JSON.parse(savedHabits);

            if (Array.isArray(parsedHabits)) {
                habits = parsedHabits;
            }
        }
    } catch (error) {
        console.log("Could not load habits:", error);
    }
}

// Display habit cards
function renderHabits() {
    const habitGrid = document.getElementById("habitGrid");
    const today = getTodayDate();

    if (habits.length === 0) {
        habitGrid.innerHTML = `
            <p class="empty-message">
                🌱 No habits yet! Add your first habit to get started.
            </p>
        `;
    } else {
        habitGrid.innerHTML = habits.map(function(habit) {
            const isCompleted = habit.completedDates.includes(today);

            return `
                <article class="habit-card">
                    <h3>${habit.emoji} ${habit.name}</h3>
                    <p>${habit.description}</p>

                    <button
                        onclick="toggleHabit(${habit.id})"
                        style="${isCompleted ? 'background-color: #0B1F3A;' : ''}">
                        ${isCompleted ? '✓ Completed' : 'Complete'}
                    </button>

                    <button
                        onclick="deleteHabit(${habit.id})"
                        style="background-color: #EF4444; margin-left: 8px;">
                        Delete
                    </button>
                </article>
            `;
        }).join("");
    }

    const completedCount = habits.filter(function(habit) {
        return habit.completedDates.includes(today);
    }).length;

    document.getElementById("doneToday").textContent =
        `${completedCount}/${habits.length}`;
}

// Complete or undo a habit
function toggleHabit(id) {
    const today = getTodayDate();

    habits = habits.map(function(habit) {
        if (habit.id === id) {
            if (habit.completedDates.includes(today)) {
                habit.completedDates = habit.completedDates.filter(
                    date => date !== today
                );
            } else {
                habit.completedDates.push(today);
            }
        }

        return habit;
    });

    saveHabits();
    renderHabits();
}

// Add a new habit
document.getElementById("habitForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const nameInput = document.getElementById("habitName");
    const emojiInput = document.getElementById("habitEmoji");
    const message = document.getElementById("habitMessage");

    const name = nameInput.value.trim();
    const emoji = emojiInput.value;

    if (name === "") {
        message.textContent = "Please enter a habit name!";
        return;
    }

    const duplicate = habits.some(function(habit) {
        return habit.name.toLowerCase() === name.toLowerCase();
    });

    if (duplicate) {
        message.textContent = "This habit already exists!";
        return;
    }

    const newHabit = {
        id: Date.now(),
        name: name,
        emoji: emoji,
        description: "Keep building this healthy habit.",
        completedDates: []
    };

    habits.push(newHabit);

    saveHabits();
    renderHabits();

    nameInput.value = "";
    message.textContent = "Your new habit has been added! 🎉";
});

// Delete a habit
function deleteHabit(id) {
    const confirmDelete = confirm("Are you sure you want to delete this habit?");

    if (confirmDelete) {
        habits = habits.filter(function(habit) {
            return habit.id !== id;
        });

        saveHabits();
        renderHabits();
    }
}

// Start the app
loadHabits();
renderHabits();

// Daily motivational quote
async function loadDailyQuote() {
    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");

    const fallbackQuotes = [
        {
            quote: "Small steps every day lead to big results.",
            author: "Unknown"
        },
        {
            quote: "Great things are done by a series of small things brought together.",
            author: "Vincent van Gogh"
        },
        {
            quote: "Success is the sum of small efforts repeated daily.",
            author: "Robert Collier"
        }
    ];

    quoteText.textContent = "Loading...";
    quoteAuthor.textContent = "";

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Could not fetch quote");
        }

        const data = await response.json();

        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `— ${data.author}`;

    } catch (error) {
        console.log("Quote API failed:", error);

        const randomQuote = fallbackQuotes[
            Math.floor(Math.random() * fallbackQuotes.length)
        ];

        quoteText.textContent = `"${randomQuote.quote}"`;
        quoteAuthor.textContent = `— ${randomQuote.author}`;
    }
}

loadDailyQuote();

// Daily motivational quote
async function loadDailyQuote() {
    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");

    const fallbackQuotes = [
        {
            quote: "Small steps every day lead to big results.",
            author: "Unknown"
        },
        {
            quote: "Great things are done by a series of small things brought together.",
            author: "Vincent van Gogh"
        },
        {
            quote: "Success is the sum of small efforts repeated daily.",
            author: "Robert Collier"
        }
    ];

    quoteText.textContent = "Loading...";
    quoteAuthor.textContent = "";

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Could not fetch quote");
        }

        const data = await response.json();

        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `— ${data.author}`;

    } catch (error) {
        console.log("Quote API failed:", error);

        const randomQuote = fallbackQuotes[
            Math.floor(Math.random() * fallbackQuotes.length)
        ];

        quoteText.textContent = `"${randomQuote.quote}"`;
        quoteAuthor.textContent = `— ${randomQuote.author}`;
    }
}

loadDailyQuote();
document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });