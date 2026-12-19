/* 1. Automatic Slideshow*/
let slideIndex = 0;

function showSlides() {
  // ERROR 3 (Line 39): Was "slides" — HTML elements use class "slide"
  let slides = document.getElementsByClassName("slide");

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  // ERROR 4 (Line 45): Was slides[slideIndex] — arrays are 0-indexed, so subtract 1
  slides[slideIndex - 1].style.display = "block";

  // ERROR 5 (Line 46): Was showSlides() — pass the function reference without parentheses
  setTimeout(showSlides, 3000);
}

showSlides();

/* 2. Volunteer Progress Bar */
// ERROR 6 (Line 49): Added missing semicolon
let progress = 0;

const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");

// ERROR 7 (Line 50): Was "Join" — IDs are case-sensitive; HTML button uses id="join"
joinBtn.addEventListener("click", function () {
  // ERROR 8 (Line 51): Was `if (progress <= 100` — added missing `)` and changed `<=` to `<` so it caps at 100%
  if (progress < 100) {
    progress += 10;
    // ERROR 9 (Line 53): Added `=` assignment and `"%"` CSS unit
    bar.style.width = progress + "%";
    bar.textContent = progress + "%";
  }

  // When progress reaches 100%, display message and disable the Join button
  if (progress >= 100) {
    statusMsg.textContent = "Registration full!";
    joinBtn.disabled = true;
  }
});

// Reset button functionality
resetBtn.addEventListener("click", function () {
  progress = 0;
  bar.style.width = "0%";
  bar.textContent = "0%";
  statusMsg.textContent = "";
  joinBtn.disabled = false;
});

/* 3. Independent FAQ Collapsible Sections */
// ERROR 10 (Line 58): Was querySelector("collapsible") — added `.` prefix and used querySelectorAll for multiple FAQs
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;

    // ERROR 11 (Line 61): Was single `=` (assignment) — changed to `===` (strict comparison)
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});