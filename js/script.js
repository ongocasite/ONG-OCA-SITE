document.addEventListener("DOMContentLoaded", function () {

  let siteInitialized = false;

  function initSite() {
    if (siteInitialized) return;
    siteInitialized = true;

  // Carrossel Hero
let currentSlide = 0;
let isTransitioning = false;

function showSlide(n) {
  // busca na hora, porque o hero é injetado por components.js
  const slides = document.querySelectorAll("#home .carousel-slide");
  const dots = document.querySelectorAll("#home .carousel-controls .carousel-dot");

  if (!slides.length || isTransitioning) return;
  isTransitioning = true;

  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  if (dots[currentSlide]) dots[currentSlide].classList.add("active");

  setTimeout(() => (isTransitioning = false), 1000);
}

window.goToSlide = function (n) {
  showSlide(n);
};

setInterval(() => showSlide(currentSlide + 1), 20000);

  // Carrossel Depoimentos
  let currentDepoimento = 0;
  const depoimentos = document.querySelectorAll(".depoimento-slide");
  const depoimentoDots = document.querySelectorAll(
    "#depoimentos .carousel-dot",
  );

  function showDepoimento(n) {
    depoimentos.forEach((dep) => dep.classList.remove("active"));
    depoimentoDots.forEach((dot) => dot.classList.remove("active"));

    currentDepoimento = (n + depoimentos.length) % depoimentos.length;
    depoimentos[currentDepoimento].classList.add("active");
    depoimentoDots[currentDepoimento].classList.add("active");
  }

  window.goToDepoimento = function (n) {
    showDepoimento(n);
  };

  function nextDepoimento() {
    showDepoimento(currentDepoimento + 1);
  }

  setInterval(nextDepoimento, 17000);

  // Toggle Serviços
  window.toggleServico = function (element) {
    const wasActive = element.classList.contains("active");
    document.querySelectorAll(".servico-card").forEach((card) => {
      card.classList.remove("active");
    });
    if (!wasActive) {
      element.classList.add("active");
    }
  };

  // Toggle FAQ
  window.toggleFaq = function (element) {
    const p = element.querySelector("p");
    const icon = element.querySelector("i");

    if (p.style.display === "none" || p.style.display === "") {
      p.style.display = "block";
      icon.style.transform = "rotate(180deg)";
    } else {
      p.style.display = "none";
      icon.style.transform = "rotate(0deg)";
    }
  };



  

// Função que cria um floco de neve
function createSnowflake() {
  // Cria um elemento div
  const snowflake = document.createElement("div");

  // Adiciona a classe snowflake
  snowflake.classList.add("snowflake");

  // Define o símbolo do floco
  snowflake.textContent = "❄"; // pode trocar por outro caractere

  // Define posição horizontal aleatória
  snowflake.style.left = Math.random() * 100 + "vw";

  // Define tamanho aleatório do floco
  snowflake.style.fontSize = Math.random() * 10 + 10 + "px";

  // Define duração aleatória da animação
  const duration = Math.random() * 5 + 5; // entre 5 e 10 segundos
  snowflake.style.animationDuration = duration + "s";

  // Define opacidade aleatória
  snowflake.style.opacity = Math.random() * 0.6 + 0.4;

  // Adiciona o floco dentro do container
  document.getElementById("snow-container").appendChild(snowflake);

  // Remove o floco depois que a animação termina
  setTimeout(() => {
    snowflake.remove();
  }, duration * 1000);
}

// Cria flocos de neve continuamente a cada 150ms
setInterval(createSnowflake, 150);





  // Modais
  window.openModal = function () {
    document.getElementById("modalDoacao").classList.add("active");
  };

  window.closeModal = function () {
    document.getElementById("modalDoacao").classList.remove("active");
  };

  // Fechar modal ao clicar fora
  window.onclick = function (event) {
    const modalDoacao = document.getElementById("modalDoacao");
    if (event.target === modalDoacao) {
      closeModal();
    }
  };

  // Formulário de contato (envio real por e-mail)
  window.handleSubmit = async function (event) {
    event.preventDefault();
    const form = event.target;
    const botao = form.querySelector(".btn-submit");
    const status = form.querySelector(".form-status");
    const textoOriginal = botao.textContent;

    botao.disabled = true;
    botao.textContent = "Enviando...";
    status.className = "form-status";
    status.textContent = "";

    try {
      const resposta = await fetch(form.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const dados = await resposta.json();

      if (!resposta.ok || dados.success === false) {
        throw new Error(dados.message || "Falha no envio");
      }

      status.textContent =
        "Mensagem enviada com sucesso! Entraremos em contato em breve.";
      status.classList.add("sucesso");
      form.reset();
    } catch (erro) {
      status.textContent =
        "Não foi possível enviar agora. Tente novamente ou escreva para presidencia@ongoca.org.";
      status.classList.add("erro");
    } finally {
      botao.disabled = false;
      botao.textContent = textoOriginal;
    }
  };

  // Scroll suave ao clicar nos links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Header scroll effect
  window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 100) {
      header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
    } else {
      header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }
  });

  // Menu Mobile
  const mobileMenuButton = document.querySelector(".mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  if (mobileMenuButton && navLinks) {
    // Quando clicar no botão do menu mobile
    mobileMenuButton.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-active");
    });

    // Fechar o menu mobile ao clicar em um link
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navLinks.classList.contains("mobile-active")) {
          navLinks.classList.remove("mobile-active");
        }
      });
    });
  }

  // ========== DARK MODE ==========
  const darkModeToggle = document.getElementById("darkModeToggle");

  // Verificar preferência salva no localStorage
  const darkModePreference = localStorage.getItem("darkMode");

  if (darkModePreference === "enabled") {
    document.body.classList.add("dark-mode");
  }

  // Toggle ao clicar no botão
  if (darkModeToggle) {
    darkModeToggle.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");

      // Salvar preferência no localStorage
      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
      } else {
        localStorage.setItem("darkMode", "disabled");
      }
    });
  }
  
  }

  // OBSERVER FORA
  const observer = new MutationObserver(() => {
    const header = document.querySelector("header");

if (header) {
  initSite();
} else {
  observer.observe(document.body, { childList: true, subtree: true });
}
  });

  observer.observe(document.body, { childList: true, subtree: true });

});
