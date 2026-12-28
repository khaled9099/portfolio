const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const mobileLayout = window.matchMedia("(max-width: 720px)");

function closeMenu(returnFocus = false) {
  if (returnFocus) menuToggle.focus();
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.hidden = false;
document.querySelector(".site-header").classList.add("menu-ready");

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!mobileLayout.matches || !link) return;

  closeMenu();
  const destination = document.getElementById(link.hash.slice(1));
  if (destination) {
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu(true);
  }
});

mobileLayout.addEventListener("change", () => closeMenu());

const filters = document.querySelector(".filters");
const filterButtons = [...filters.querySelectorAll("button")];
const projects = [...document.querySelectorAll(".project")];
const filterStatus = document.getElementById("filter-status");
filters.hidden = false;

filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-filter]");
  if (!selected || selected.getAttribute("aria-pressed") === "true") return;

  filterButtons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
  const filter = selected.dataset.filter;
  for (const project of projects) {
    project.hidden = filter !== "all" && !project.dataset.category.split(" ").includes(filter);
  }

  const visible = projects.filter((project) => !project.hidden).length;
  filterStatus.textContent = `${selected.textContent}: ${visible} projects shown.`;
});
