const burger = document.getElementById("burger");
const navMenu = document.getElementById("navMenu");

if (burger && navMenu) {
  burger.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    burger.classList.toggle("active");
  });
}

const animatedSections = document.querySelectorAll(".section-animate");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.12
  }
);

animatedSections.forEach(section => {
  observer.observe(section);
});

const answerButtons = document.querySelectorAll(".show-answer");

answerButtons.forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;

    if (answer) {
      answer.classList.toggle("visible");

      if (answer.classList.contains("visible")) {
        button.textContent = "Скрыть ответ";
      } else {
        button.textContent = "Показать ответ";
      }
    }
  });
});

const sidebarLinks = document.querySelectorAll(".lesson-sidebar a");

sidebarLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (navMenu) {
      navMenu.classList.remove("open");
    }
  });
});