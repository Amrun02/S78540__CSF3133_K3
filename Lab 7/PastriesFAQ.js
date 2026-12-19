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