// Configuração: número do WhatsApp com DDI e DDD, só dígitos (ex.: "5551999999999").
// Enquanto estiver vazio, os botões são apenas demonstrativos e levam à seção de contato.
const WHATSAPP_NUMBER = ""; // [INSERIR INFORMAÇÃO]
const WHATSAPP_MENSAGEM = "Olá! Vim pela página da GC e gostaria de saber mais.";

document.addEventListener("DOMContentLoaded", () => {
  // Ano no rodapé
  document.getElementById("ano").textContent = new Date().getFullYear();

  // Botões de WhatsApp
  if (WHATSAPP_NUMBER) {
    document.querySelectorAll("[data-whatsapp]").forEach((link) => {
      link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  // Menu móvel
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Fechar menu" : "Abrir menu";
  };

  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  // FAQ expansível
  document.querySelectorAll(".faq-item button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const painel = document.getElementById(btn.getAttribute("aria-controls"));
      const abrir = btn.getAttribute("aria-expanded") === "false";
      btn.setAttribute("aria-expanded", String(abrir));
      painel.hidden = !abrir;
    });
  });
});