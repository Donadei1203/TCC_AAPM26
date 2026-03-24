/* ***************************************************************************** */
/* ******************************* TODAS TELAS ********************************* */
/* ***************************************************************************** */

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("menu-active");
});


if (dropdownToggle) {
  dropdownToggle.addEventListener("click", (event) => {
    event.preventDefault();
    dropdownMenu.classList.toggle("show");
  });
} else {
  console.error("Elemento #dropdownToggle não encontrado no DOM.");
}

// Fecha o menu se o usuário clicar fora
window.addEventListener("click", (event) => {
  const dropdown = document.querySelector(".dropdown");
  if (!dropdown.contains(event.target)) {
    dropdownMenu.classList.remove("show");
  }
});