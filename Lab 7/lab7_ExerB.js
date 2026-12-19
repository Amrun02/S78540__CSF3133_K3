/* 1. Form Completion Progress Bar */
const trackedFields = document.querySelectorAll(".tracked-field");
const progressBar = document.getElementById("formProgressBar");
const progressMessage = document.getElementById("progressMessage");
const membershipForm = document.getElementById("membershipForm");

// Calculate and update progress bar (+25% per filled field)
function updateProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressMessage.textContent = "Ready to submit!";
    progressMessage.style.color = "#2e7d32";
  } else {
    progressMessage.textContent = "Complete all 4 fields to sign up.";
    progressMessage.style.color = "#333";
  }
}

// Listen for typing or dropdown selection changes
trackedFields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for joining KampusFit Club! Your membership form has been submitted.");
  membershipForm.reset();
  updateProgress();
});

/* 2. Coach Contact Button Action */
const contactBtn = document.getElementById("contactBtn");
contactBtn.addEventListener("click", function () {
  alert("You can reach Coach Amirul at coach.amirul@kampusfit.umt.edu.my");
});