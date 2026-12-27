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
const serviceImageCache = new Map();
const modalAnimations = new WeakMap();
let serviceRequestId = 0;

function showModal(modal) {
  if (!modal || modal.open) return;
  modal.classList.remove("is-closing");
  modal.showModal();
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.setProperty("--modal-scrollbar-compensation", `${scrollbarWidth}px`);
  document.body.classList.add("modal-open");
  animateModal(modal, [
    { opacity: 0, transform: "translate(-50%, -47%) scale(0.98)" },
    { opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
  ]);
}

function hideModal(modal) {
  if (!modal?.open || modal.classList.contains("is-closing")) return;
  modal.classList.add("is-closing");
  animateModal(modal, [
    { opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
    { opacity: 0, transform: "translate(-50%, -47%) scale(0.98)" },
  ], () => {
    modal.close();
    modal.classList.remove("is-closing");
    syncModalBodyLock();
  });
}

function syncModalBodyLock() {
  if (!document.querySelector("dialog[open]")) {
    document.body.classList.remove("modal-open");
    document.body.style.removeProperty("--modal-scrollbar-compensation");
  }
}

function animateModal(modal, keyframes, onFinish = () => {}) {
  modalAnimations.get(modal)?.cancel();
  const animation = modal.animate(keyframes, {
    duration: reducedMotion.matches ? 0 : 220,
    easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    fill: "both",
  });
  modalAnimations.set(modal, animation);
  animation.addEventListener("finish", () => {
    if (modalAnimations.get(modal) !== animation) return;
    modalAnimations.delete(modal);
    onFinish();
    animation.cancel();
  }, { once: true });
}

function preloadServiceImage(source) {
  let image = serviceImageCache.get(source);
  if (!image || (image.complete && image.naturalWidth === 0)) {
    image = new Image();
    image.decoding = "async";
    image.src = source;
    serviceImageCache.set(source, image);
  }
  return image;
}

function loadServiceImage(source) {
  const image = preloadServiceImage(source);

  if (image.complete) {
    if (image.naturalWidth === 0) {
      return Promise.reject(new Error(`Could not load service image: ${source}`));
    }
    return image.decode();
  }

  return new Promise((resolve, reject) => {
    image.addEventListener("load", () => {
      image.decode().then(resolve, reject);
    }, { once: true });
    image.addEventListener("error", () => {
      reject(new Error(`Could not load service image: ${source}`));
    }, { once: true });
  });
}

document.querySelectorAll("[data-service]").forEach((card) => {
  const details = serviceDetails[card.dataset.service];
  if (!details) return;

  const preload = () => preloadServiceImage(details.image);
  card.addEventListener("pointerenter", preload);
  card.addEventListener("focus", preload);
  card.addEventListener("click", async () => {
    if (!details || !serviceModal || !serviceWhatsApp) return;

    const requestId = ++serviceRequestId;
    serviceModal.querySelector("#service-modal-title").textContent = details.name;
    serviceModal.querySelector(".modal-description").textContent = details.description;
    serviceModal.querySelector(".modal-duration").textContent = details.duration;
    serviceModal.querySelector(".modal-durability").textContent = details.durability;
    const resultFigure = serviceModal.querySelector(".modal-result");
    const resultImage = serviceModal.querySelector(".modal-result-image");
    const imageError = serviceModal.querySelector(".modal-image-error");
    resultFigure.hidden = true;
    imageError.hidden = true;

    const message = `Olá, quero solicitar um serviço: ${details.name}.`;
    serviceWhatsApp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    try {
      await loadServiceImage(details.image);
    } catch (error) {
      if (requestId !== serviceRequestId) return;
      serviceImageCache.delete(details.image);
      console.error(`Falha ao carregar a imagem de ${details.name}.`, error);
      imageError.textContent = "Não foi possível carregar a imagem de comparação. Tente novamente mais tarde.";
      imageError.hidden = false;
      showModal(serviceModal);
      return;
    }

    if (requestId !== serviceRequestId) return;
    resultImage.src = details.image;
    resultImage.alt = `Antes e depois de ${details.name.toLowerCase()}`;
    resultFigure.hidden = false;
    showModal(serviceModal);
  });
});

document.querySelector("[data-open-about]")?.addEventListener("click", () => {
  serviceRequestId += 1;
  showModal(aboutModal);
});

document.querySelectorAll(".site-modal").forEach((modal) => {
  modal.querySelector(".modal-close")?.addEventListener("click", () => hideModal(modal));
  modal.addEventListener("click", (event) => {
    if (event.target !== modal) return;
    const bounds = modal.getBoundingClientRect();
    const clickedOutside = event.clientX < bounds.left
      || event.clientX > bounds.right
      || event.clientY < bounds.top
      || event.clientY > bounds.bottom;
    if (clickedOutside) hideModal(modal);
  });
  modal.addEventListener("cancel", (event) => {
    event.preventDefault();
    hideModal(modal);
  });
  modal.addEventListener("close", () => {
    modal.classList.remove("is-closing");
    syncModalBodyLock();
  });
});
