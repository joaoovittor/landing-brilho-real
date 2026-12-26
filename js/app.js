const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

function closeMenu() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const faqItems = [...document.querySelectorAll(".faq-item")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function animateFaq(answer, opening) {
  answer.hidden = false;
  const height = answer.scrollHeight;
  const animation = answer.animate(
    opening
      ? [{ height: "0px", opacity: 0 }, { height: `${height}px`, opacity: 1 }]
      : [{ height: `${height}px`, opacity: 1 }, { height: "0px", opacity: 0 }],
    {
      duration: reducedMotion.matches ? 0 : 240,
      easing: "ease",
    },
  );

  animation.onfinish = () => {
    if (opening) {
      answer.style.height = "auto";
      answer.style.opacity = "1";
    } else {
      answer.hidden = true;
      answer.style.removeProperty("height");
      answer.style.removeProperty("opacity");
    }
  };
}

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  if (!question || !answer) return;

  question.addEventListener("click", () => {
    const isExpanded = question.getAttribute("aria-expanded") === "true";

    faqItems.forEach((otherItem) => {
      const otherQuestion = otherItem.querySelector(".faq-question");
      const otherAnswer = otherItem.querySelector(".faq-answer");
      if (!otherQuestion || !otherAnswer || otherQuestion === question) return;
      if (otherQuestion.getAttribute("aria-expanded") === "true") {
        otherQuestion.setAttribute("aria-expanded", "false");
        animateFaq(otherAnswer, false);
      }
    });

    question.setAttribute("aria-expanded", String(!isExpanded));
    animateFaq(answer, !isExpanded);
  });
});

document.querySelectorAll("main > section").forEach((section) => {
  section.setAttribute("data-reveal", "");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.classList.add("is-visible");
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
