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
