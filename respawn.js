// respawn.js — JavaScript for Respawn Reviews (Module 5)
// Attribution: addEventListener and classList.toggle patterns adapted from W3Schools
// https://www.w3schools.com/js/js_htmldom_eventlistener.asp
// https://www.w3schools.com/howto/howto_js_toggle_class.asp

/* ---------- 1. Variables + dynamic content (home page) ---------- */

// String: the name of the site, used in the welcome message
const siteName = "Respawn Reviews";

// Array: list of games reviewed on the site
const featuredGames = [
  "The Witcher 3",
  "Red Dead Redemption 2",
  "God of War (2018)",
];

// Number: how many games are reviewed (.length counts the array for us)
const reviewCount = featuredGames.length;

// Find the spot on the page where the welcome message goes
const welcomeMessage = document.getElementById("welcomeMessage");

// Only run if this page has that element (this file is shared across pages)
if (welcomeMessage) {
  welcomeMessage.textContent =
    "Welcome to " +
    siteName +
    " — " +
    reviewCount +
    " games reviewed so far: " +
    featuredGames.join(", ") +
    ".";
}

/* ---------- 2. Real-time form input (contact page) ---------- */

// The name box in the contact form, and the line that shows the live message
const nameInput = document.getElementById("name");
const namePreview = document.getElementById("namePreview");

if (nameInput && namePreview) {
  // "input" fires on every keystroke, so the message updates as the user types
  nameInput.addEventListener("input", function () {
    // String: whatever the user has typed so far
    const userName = nameInput.value;

    if (userName === "") {
      namePreview.textContent = ""; // clear the message if the box is empty
    } else {
      namePreview.textContent =
        "Thanks, " + userName + "! We'll get back to you soon.";
    }
  });
}

/* ---------- 3. Click to change appearance (home page) ---------- */

// The button, and the section it lights up
const glowBtn = document.getElementById("glowBtn");
const glowTarget = document.getElementById("reviews");

if (glowBtn && glowTarget) {
  // Each click turns the neon glow on or off
  glowBtn.addEventListener("click", function () {
    glowTarget.classList.toggle("glow");
  });
}

/* ---------- 4. Thank-you message on submit (contact page) ---------- */
// Attribution: preventDefault pattern adapted from MDN Web Docs
// https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault

// The contact form
const contactForm = document.getElementById("contactForm");

if (contactForm && nameInput && namePreview) {
  // "submit" fires when Send Message is clicked and all required fields are filled
  contactForm.addEventListener("submit", function (event) {
    // Stop the page from reloading so the thank-you message stays visible
    event.preventDefault();

    // String: the name the user entered
    const userName = nameInput.value;

    // Show the thank-you message
    namePreview.textContent =
      "Thank you, " + userName + "! We'll get back to you shortly.";

    // Clear all the form fields
    contactForm.reset();
  });
}

/* ---------- 5. Welcome pop-up (home page) ---------- */

// Only the home page has the glow button, so the pop-ups only run there.
// localStorage remembers the visitor after a refresh, so they are only asked once
if (glowBtn && !localStorage.getItem("hasBeenWelcomed")) {
  // prompt() returns the text typed in, or null if the user clicks Cancel
  let visitorName = prompt("Welcome to " + siteName + "! What is your name?");

  // confirm() returns true for OK and false for Cancel
  if (visitorName && confirm("Is " + visitorName + " correct?")) {
    alert("Hello, " + visitorName + "! Enjoy the site.");
  } else {
    alert("Hello, Player One! Enjoy the site.");
  }

  // Save a note in the browser so the pop-ups are skipped next time
  localStorage.setItem("hasBeenWelcomed", "true");
}
