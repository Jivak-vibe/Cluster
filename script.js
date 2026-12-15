const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const menuIcon = menuButton.querySelector(".material-symbols-outlined");
const menuLabel = menuButton.querySelector(".sr-only");

function setMenuOpen(isOpen) {
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuIcon.textContent = isOpen ? "close" : "menu";
  menuLabel.textContent = isOpen ? "Close menu" : "Open menu";
  navigation.classList.toggle("is-open", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.addEventListener("click", (event) => {
  if (
    menuButton.getAttribute("aria-expanded") === "true" &&
    !navigation.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".brand-mark").forEach((video) => {
    video.addEventListener("loadeddata", () => video.pause(), { once: true });
    if (video.readyState >= 2) video.pause();
  });
}
