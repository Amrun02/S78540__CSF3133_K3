/* 1. User Form Questions */
const pastryProfiles = {
  croissant: {
    title: "You are a Butter Croissant! 🥐",
    desc: "Sophisticated, timeless, and full of hidden layers. You appreciate the finer things in life and take a little time to open up, but you are always worth it."
  },
  cinnamon: {
    title: "You are a Cinnamon Roll! 🌀",
    desc: "Warm, sweet, and comforting. People naturally gravitate toward you when they need advice, a hug, or a safe space to unwind."
  },
  macaron: {
    title: "You are a French Macaron! 🍪",
    desc: "Vibrant, refined, and expressive. You have a keen eye for aesthetics, high standards, and a colorful personality that stands out in any crowd."
  },
  donut: {
    title: "You are a Glazed Donut! 🍩",
    desc: "Upbeat, easygoing, and universally loved. You bring instant joy to any room you walk into and never take life too seriously."
  }
};

const quizForm = document.getElementById("pastry-quiz");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const resultBox = document.getElementById("result");

quizForm.addEventListener("change", function () {
  const totalQuestions = document.querySelectorAll(".question").length;
  const answeredCount = document.querySelectorAll('input[type="radio"]:checked').length;
  const percent = Math.round((answeredCount / totalQuestions) * 100);

  progressFill.style.width = percent + "%";
  progressText.textContent = percent + "%";
});

quizForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const scores = { croissant: 0, cinnamon: 0, macaron: 0, donut: 0 };
  const selectedOptions = document.querySelectorAll('input[type="radio"]:checked');

  selectedOptions.forEach(function (option) {
    scores[option.value]++;
  });

  let topPastry = "croissant";
  for (let pastry in scores) {
    if (scores[pastry] > scores[topPastry]) {
      topPastry = pastry;
    }
  }

  resultBox.innerHTML =
    "<h3>" + pastryProfiles[topPastry].title + "</h3>" +
    "<p>" + pastryProfiles[topPastry].desc + "</p>";
  resultBox.style.display = "block";
});

/* 2.Automatic Slideshow */
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide-fade");

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();

/* Collasable FAQ */
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const currentItem = button.parentElement;
    const isOpen = currentItem.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach(function (item) {
      item.classList.remove("active");
      item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      currentItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
    }
  });
});