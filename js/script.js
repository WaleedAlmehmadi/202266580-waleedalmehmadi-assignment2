const storageKeys = {
  theme: "portfolio-theme",
  visitorName: "portfolio-visitor-name"
};

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const siteMenu = document.getElementById("siteMenu");
const greetingBadge = document.getElementById("greetingBadge");
const preferencesForm = document.getElementById("preferencesForm");
const visitorNameInput = document.getElementById("visitorName");
const preferenceMessage = document.getElementById("preferenceMessage");
const clearNameButton = document.getElementById("clearName");
const projectSearch = document.getElementById("projectSearch");
const projectSort = document.getElementById("projectSort");
const projectGrid = document.getElementById("projectGrid");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];
const emptyState = document.getElementById("emptyState");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const revealItems = document.querySelectorAll(".reveal");

let activeFilter = "all";

document.getElementById("year").textContent = new Date().getFullYear();

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = `status-message is-visible ${type}`;
}

function clearMessage(element) {
  element.textContent = "";
  element.className = "status-message";
}

function getTimeGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function updateGreeting() {
  const savedName = localStorage.getItem(storageKeys.visitorName);
  const baseGreeting = getTimeGreeting();
  greetingBadge.textContent = savedName ? `${baseGreeting}, ${savedName}` : `${baseGreeting}, visitor`;
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem(storageKeys.theme, isDark ? "dark" : "light");
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(storageKeys.theme);
  const preferredTheme = savedTheme || "light";
  applyTheme(preferredTheme);
}

function toggleMenu() {
  const isOpen = siteMenu.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function normalize(value) {
  return value.trim().toLowerCase();
}

function sortProjects() {
  const sortedCards = [...projectCards];

  if (projectSort.value === "title-asc") {
    sortedCards.sort((a, b) => a.dataset.title.localeCompare(b.dataset.title));
  } else if (projectSort.value === "title-desc") {
    sortedCards.sort((a, b) => b.dataset.title.localeCompare(a.dataset.title));
  }

  sortedCards.forEach((card) => projectGrid.appendChild(card));
}

function filterProjects() {
  const query = normalize(projectSearch.value);
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const categories = card.dataset.category;
    const content = `${card.dataset.title} ${card.dataset.description} ${categories}`.toLowerCase();
    const matchesFilter = activeFilter === "all" || categories.includes(activeFilter);
    const matchesQuery = content.includes(query);
    const isVisible = matchesFilter && matchesQuery;

    card.classList.toggle("is-hidden", !isVisible);

    if (isVisible) {
      visibleCount += 1;
    }
  });

  emptyState.hidden = visibleCount !== 0;
}

function validateContactForm() {
  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    message: document.getElementById("message")
  };

  Object.values(fields).forEach((field) => field.classList.remove("input-error"));

  if (normalize(fields.name.value).length < 2) {
    fields.name.classList.add("input-error");
    return { valid: false, message: "Enter a valid name with at least 2 characters." };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(fields.email.value.trim())) {
    fields.email.classList.add("input-error");
    return { valid: false, message: "Enter a valid email address." };
  }

  if (normalize(fields.message.value).length < 10) {
    fields.message.classList.add("input-error");
    return { valid: false, message: "Message should be at least 10 characters long." };
  }

  return { valid: true, message: "Form validated successfully. This portfolio demo does not send real messages yet." };
}

function initializeSavedName() {
  const savedName = localStorage.getItem(storageKeys.visitorName);
  if (savedName) {
    visitorNameInput.value = savedName;
  }
  updateGreeting();
}

function setupRevealAnimation() {
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
});

menuToggle.addEventListener("click", toggleMenu);

siteMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (siteMenu.classList.contains("is-open")) {
      toggleMenu();
    }
  });
});

preferencesForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredName = visitorNameInput.value.trim();

  if (enteredName.length < 2) {
    showMessage(preferenceMessage, "Please enter at least 2 characters for the saved greeting.", "error");
    visitorNameInput.classList.add("input-error");
    return;
  }

  visitorNameInput.classList.remove("input-error");
  localStorage.setItem(storageKeys.visitorName, enteredName);
  updateGreeting();
  showMessage(preferenceMessage, `Greeting updated for ${enteredName}.`, "success");
});

clearNameButton.addEventListener("click", () => {
  localStorage.removeItem(storageKeys.visitorName);
  visitorNameInput.value = "";
  visitorNameInput.classList.remove("input-error");
  updateGreeting();
  showMessage(preferenceMessage, "Saved name removed. Default greeting restored.", "success");
});

visitorNameInput.addEventListener("input", () => {
  visitorNameInput.classList.remove("input-error");
  clearMessage(preferenceMessage);
});

projectSearch.addEventListener("input", filterProjects);

projectSort.addEventListener("change", () => {
  sortProjects();
  filterProjects();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    filterProjects();
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = validateContactForm();

  if (!result.valid) {
    showMessage(formMessage, result.message, "error");
    return;
  }

  showMessage(formMessage, result.message, "success");
  contactForm.reset();
});

contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    field.classList.remove("input-error");
    clearMessage(formMessage);
  });
});

initializeTheme();
initializeSavedName();
sortProjects();
filterProjects();
setupRevealAnimation();
