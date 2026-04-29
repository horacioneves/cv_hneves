// Data de atualização (no rodapé)
const updatedAt = document.getElementById("updatedAt");
updatedAt.textContent = new Date().toLocaleDateString("pt-PT", {
  year: "numeric",
  month: "long",
  day: "2-digit",
});

// Avatar fallback (se a imagem não existir)
const avatar = document.querySelector(".avatar");
const avatarFallback = document.getElementById("avatarFallback");
if (avatar && avatar.style.display === "none") {
  avatarFallback.style.display = "flex";
} else {
  // Se a imagem falhar depois, mostrar fallback
  avatar?.addEventListener("error", () => {
    avatar.style.display = "none";
    avatarFallback.style.display = "flex";
  });
}

// Botão imprimir / exportar PDF
document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

// Alternar tema (dark/light) e guardar no navegador
const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("cvTheme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("cvTheme", next);
});

// Mostrar/ocultar bloco de experiência
const toggleExperienceBtn = document.getElementById("toggleExperienceBtn");
const experienceBlock = document.getElementById("experienceBlock");

toggleExperienceBtn.addEventListener("click", () => {
  const isHidden = experienceBlock.style.display === "none";
  experienceBlock.style.display = isHidden ? "block" : "none";
});