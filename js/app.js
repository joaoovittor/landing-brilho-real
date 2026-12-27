const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const mobileNavigation = window.matchMedia("(max-width: 920px)");

function closeMenu() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  navigation.classList.remove("is-open");
  navigation.inert = mobileNavigation.matches;
}

if (menuToggle && navigation) {
  navigation.inert = mobileNavigation.matches;

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
    navigation.classList.toggle("is-open", !isExpanded);
    navigation.inert = isExpanded && mobileNavigation.matches;
  });

  mobileNavigation.addEventListener("change", closeMenu);
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeMenu();
    document.querySelectorAll("dialog[open]").forEach((modal) => hideModal(modal));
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

const serviceDetails = {
  polimento: {
    name: "Polimento Técnico",
    description: "Uma correção cuidadosa da pintura para reduzir marcas, riscos superficiais e hologramas. O processo é definido após inspeção da lataria e devolve profundidade e brilho ao veículo.",
    duration: "De 1 a 2 dias",
    durability: "Brilho preservado por até 6 meses, com os cuidados recomendados",
    image: "img/antes-depois/Antes%20e%20Depois_%20Brilho%20Automotivo.png",
  },
  vitrificacao: {
    name: "Vitrificação Cerâmica",
    description: "Aplicação profissional de uma camada protetora cerâmica sobre a pintura, com brilho intenso, toque liso e maior resistência à ação do sol, da chuva e de contaminantes.",
    duration: "De 1 a 2 dias",
    durability: "Até 3 anos, conforme produto e manutenção",
    image: "img/antes-depois/Comparação%20de%20Beading%20no%20Capô%20Preto.png",
  },
  higienizacao: {
    name: "Higienização Interna",
    description: "Limpeza profunda dos bancos, carpetes e áreas de contato, com tratamento específico para cada material. Ajuda a remover sujeiras, odores e a recuperar o aspecto do interior.",
    duration: "De 6 a 8 horas",
    durability: "Depende do uso e dos cuidados de manutenção do interior",
    image: "img/antes-depois/Antes%20e%20Depois%20do%20Banco%20de%20Couro.png",
  },
  lavagem: {
    name: "Lavagem Detalhada",
    description: "Limpeza minuciosa e segura da carroceria, rodas e detalhes, usando técnicas e produtos adequados para minimizar riscos e realçar o acabamento.",
    duration: "De 2 a 4 horas",
    durability: "Resultado imediato; manutenção recomendada conforme o uso",
    image: "img/antes-depois/Antes%20e%20depois_%20roda%20automotiva%20limpa.png",
  },
};

const serviceModal = document.querySelector(".service-modal");
const aboutModal = document.querySelector(".about-modal");
const serviceWhatsApp = serviceModal?.querySelector(".modal-cta");
const whatsappNumber = "31984519234";

function showModal(modal) {
  if (!modal || modal.open) return;
  modal.showModal();
  document.body.classList.add("modal-open");
}

function hideModal(modal) {
  if (!modal?.open) return;
  modal.close();
  if (!document.querySelector("dialog[open]")) {
    document.body.classList.remove("modal-open");
  }
}

document.querySelectorAll("[data-service]").forEach((card) => {
  card.addEventListener("click", () => {
    const details = serviceDetails[card.dataset.service];
    if (!details || !serviceModal || !serviceWhatsApp) return;

    serviceModal.querySelector("#service-modal-title").textContent = details.name;
    serviceModal.querySelector(".modal-description").textContent = details.description;
    serviceModal.querySelector(".modal-duration").textContent = details.duration;
    serviceModal.querySelector(".modal-durability").textContent = details.durability;
    const resultFigure = serviceModal.querySelector(".modal-result");
    const resultImage = serviceModal.querySelector(".modal-result-image");
    resultImage.src = details.image;
    resultImage.alt = `Antes e depois de ${details.name.toLowerCase()}`;
    resultFigure.hidden = false;

    const message = `Olá, gostaria de solicitar um orçamento para ${details.name}.`;
    serviceWhatsApp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    showModal(serviceModal);
  });
});

document.querySelector("[data-open-about]")?.addEventListener("click", () => {
  showModal(aboutModal);
});

document.querySelectorAll(".site-modal").forEach((modal) => {
  modal.querySelector(".modal-close")?.addEventListener("click", () => hideModal(modal));
  modal.addEventListener("click", (event) => {
    if (event.target === modal) hideModal(modal);
  });
  modal.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) {
      document.body.classList.remove("modal-open");
    }
  });
});
