/* ==========================================================
   Abel Bisrat - Portfolio
   Features:
   1. Contact form validation (mandatory)
   2. Dark mode / light mode toggle
   3. Time-based greeting in the hero section
   4. Footer year, mobile menu close, and two mini projects
      (BMI calculator and workout plan generator)
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
  setupGreeting();
  setupThemeToggle();
  setupContactForm();
  setupBmiCalculator();
  setupWorkoutPlanner();
  setupMobileMenu();
  setupFooterYear();
});

/* ----------------------------------------------------------
   Time-based greeting (interactive DOM feature)
   Uses the visitor's local time.
   ---------------------------------------------------------- */
function setupGreeting() {
  var greetingEl = document.getElementById("greeting");
  if (!greetingEl) return;

  var hour = new Date().getHours();
  var greeting;

  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  greetingEl.textContent = greeting;
}

/* ----------------------------------------------------------
   Dark mode / light mode toggle (interactive DOM feature)
   Uses classList.toggle() and remembers the choice.
   ---------------------------------------------------------- */
function setupThemeToggle() {
  var button = document.getElementById("themeToggle");
  var icon = document.getElementById("themeIcon");
  var label = document.getElementById("themeLabel");
  if (!button) return;

  // Update the page, button text and Bootstrap theme to match the mode
  function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    label.textContent = isDark ? "Light mode" : "Dark mode";
    icon.className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  }

  // Load the saved choice (if the browser allows storage)
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }
  applyTheme(saved === "dark");

  button.addEventListener("click", function () {
    var willBeDark = !document.body.classList.contains("dark-mode");
    applyTheme(willBeDark);
    try { localStorage.setItem("theme", willBeDark ? "dark" : "light"); } catch (e) { /* ignore */ }
  });
}

/* ----------------------------------------------------------
   Contact form validation (mandatory feature)
   ---------------------------------------------------------- */
function setupContactForm() {
  var form = document.getElementById("contactForm");
  var feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  // Simple email pattern: text@text.text with no spaces
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Show a red (error) or green (success) message
  function showFeedback(message, isError) {
    feedback.textContent = message;
    feedback.classList.remove("feedback-error", "feedback-success");
    feedback.classList.add(isError ? "feedback-error" : "feedback-success");
  }

  form.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    var nameField = document.getElementById("fullName");
    var emailField = document.getElementById("email");
    var messageField = document.getElementById("message");

    var name = nameField.value.trim();
    var email = emailField.value.trim();
    var message = messageField.value.trim();

    // Clear old error highlights
    [nameField, emailField, messageField].forEach(function (field) {
      field.classList.remove("is-invalid");
    });

    // 1. Check for empty fields (one at a time, so the message is specific)
    if (name === "") {
      nameField.classList.add("is-invalid");
      nameField.focus();
      showFeedback("Please enter your full name.", true);
      return;
    }

    if (email === "") {
      emailField.classList.add("is-invalid");
      emailField.focus();
      showFeedback("Please enter your email address.", true);
      return;
    }

    // 2. Check the email format
    if (!emailPattern.test(email)) {
      emailField.classList.add("is-invalid");
      emailField.focus();
      showFeedback("That email address looks incorrect. Use the format name@example.com.", true);
      return;
    }

    if (message === "") {
      messageField.classList.add("is-invalid");
      messageField.focus();
      showFeedback("Please write a message.", true);
      return;
    }

    // 3. All good: show confirmation and clear the form
    showFeedback("Thank you, " + name + ". Your message is ready to send.", false);
    form.reset();
  });
}

/* ----------------------------------------------------------
   Project 1: BMI calculator
   BMI = weight (kg) / height (m) squared
   Ranges follow the chart in the project card.
   ---------------------------------------------------------- */
function setupBmiCalculator() {
  var form = document.getElementById("bmiForm");
  var result = document.getElementById("bmiResult");
  if (!form || !result) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var weight = parseFloat(document.getElementById("bmiWeight").value);
    var heightCm = parseFloat(document.getElementById("bmiHeight").value);

    result.textContent = "";

    if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
      var error = document.createElement("p");
      error.className = "feedback-error fw-semibold mb-0";
      error.textContent = "Enter your weight in kilograms and your height in centimetres.";
      result.appendChild(error);
      return;
    }

    var heightM = heightCm / 100;
    var bmi = weight / (heightM * heightM);

    var category, color;
    if (bmi < 18.5) {
      category = "Underweight"; color = "#ef7b6c";
    } else if (bmi < 25) {
      category = "Normal weight"; color = "#5fcf80";
    } else if (bmi < 30) {
      category = "Overweight"; color = "#ffc400";
    } else {
      category = "Obesity"; color = "#f59a45";
    }

    var value = document.createElement("div");
    value.className = "bmi-value";
    value.textContent = bmi.toFixed(1);

    var badge = document.createElement("span");
    badge.className = "bmi-category mt-2";
    badge.style.backgroundColor = color;
    badge.textContent = category;

    result.appendChild(value);
    result.appendChild(badge);
  });
}

/* ----------------------------------------------------------
   Project 2: Workout plan generator
   ---------------------------------------------------------- */
var WORKOUT_SESSIONS = {
  fatLoss: [
    { title: "Full body circuit", moves: ["Goblet squat", "Push-ups", "Dumbbell row", "Plank (30-45 seconds)"] },
    { title: "Cardio intervals", moves: ["Jog or fast walk: 1 minute hard, 2 minutes easy", "Repeat for 20 minutes", "Mountain climbers", "Jumping jacks"] },
    { title: "Full body strength", moves: ["Lunges", "Dumbbell shoulder press", "Glute bridge", "Bicycle crunches"] },
    { title: "Steady cardio and core", moves: ["30 minutes brisk walk, run or cycle", "Leg raises", "Side plank (each side)", "Russian twists"] }
  ],
  muscle: [
    { title: "Push (chest, shoulders, triceps)", moves: ["Push-ups or bench press", "Dumbbell shoulder press", "Incline push-ups", "Triceps dips"] },
    { title: "Pull (back, biceps)", moves: ["Pull-ups or assisted pull-ups", "Dumbbell row", "Bicep curls", "Reverse fly"] },
    { title: "Legs and core", moves: ["Squats", "Romanian deadlift", "Walking lunges", "Calf raises", "Plank"] },
    { title: "Upper body and abs", moves: ["Dumbbell bench press", "Lat pulldown or band pull-apart", "Lateral raises", "Hanging knee raises"] }
  ],
  fit: [
    { title: "Full body strength", moves: ["Bodyweight squats", "Push-ups", "Dumbbell row", "Plank"] },
    { title: "Cardio", moves: ["25 minutes jog, swim or cycle", "Jump rope: 3 rounds of 1 minute"] },
    { title: "Mobility and core", moves: ["Cat-cow stretch", "Hip flexor stretch", "Dead bug", "Bird dog", "Glute bridge"] },
    { title: "Full body mix", moves: ["Lunges", "Pike push-ups", "Superman hold", "Burpees (easy pace)"] }
  ]
};

var WORKOUT_LEVELS = {
  beginner: "2 sets of 10-12 reps, rest 60-90 seconds",
  intermediate: "3 sets of 10-15 reps, rest 45-60 seconds",
  advanced: "4 sets of 12-15 reps, rest 30-45 seconds"
};

var GOAL_NAMES = { fatLoss: "Lose fat", muscle: "Build muscle", fit: "Stay fit" };

function setupWorkoutPlanner() {
  var form = document.getElementById("workoutForm");
  var result = document.getElementById("planResult");
  if (!form || !result) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var goal = document.getElementById("planGoal").value;
    var level = document.getElementById("planLevel").value;
    var days = parseInt(document.getElementById("planDays").value, 10);
    var sessions = WORKOUT_SESSIONS[goal].slice(0, days);

    result.textContent = "";

    var summary = document.createElement("p");
    summary.className = "fw-semibold";
    summary.textContent = GOAL_NAMES[goal] + " plan, " + days + " days a week. For strength moves: " + WORKOUT_LEVELS[level] + ".";
    result.appendChild(summary);

    sessions.forEach(function (session, index) {
      var card = document.createElement("div");
      card.className = "plan-day";

      var heading = document.createElement("h3");
      heading.textContent = "Day " + (index + 1) + ": " + session.title;
      card.appendChild(heading);

      var list = document.createElement("ul");
      session.moves.forEach(function (move) {
        var item = document.createElement("li");
        item.textContent = move;
        list.appendChild(item);
      });
      card.appendChild(list);
      result.appendChild(card);
    });

    var rest = document.createElement("p");
    rest.className = "mb-0";
    rest.textContent = "Rest or take a light walk on the other " + (7 - days) + " days of the week.";
    result.appendChild(rest);
  });
}

/* ----------------------------------------------------------
   Close the mobile menu after a link is tapped
   ---------------------------------------------------------- */
function setupMobileMenu() {
  var menu = document.getElementById("navMenu");
  if (!menu) return;

  menu.querySelectorAll("a.nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
}

/* ----------------------------------------------------------
   Footer year (always the current year)
   ---------------------------------------------------------- */
function setupFooterYear() {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
