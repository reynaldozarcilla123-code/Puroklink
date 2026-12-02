// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {

  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";

});


// NAVIGATION ACTIVE LINK

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    document.querySelectorAll(".nav-link")
      .forEach(item => item.classList.remove("active"));

    link.classList.add("active");

    mainNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";

  });

});


// STORE SEARCH AND FILTER

const searchInput = document.getElementById("storeSearch");

const filterButtons = [
  ...document.querySelectorAll(".filter-chip")
];

const storeCards = [
  ...document.querySelectorAll(".store-card")
];

const emptyStores = document.getElementById("emptyStores");

let activeFilter = "all";


function filterStores() {

  const term = searchInput.value.trim().toLowerCase();

  let visibleCount = 0;

  storeCards.forEach(card => {

    const matchesCategory =
      activeFilter === "all" ||
      card.dataset.category === activeFilter;

    const matchesSearch =
      card.dataset.search.includes(term) ||
      card.textContent.toLowerCase().includes(term);

    const visible = matchesCategory && matchesSearch;

    card.hidden = !visible;

    if (visible) {
      visibleCount++;
    }

  });

  emptyStores.hidden = visibleCount !== 0;

}


// SEARCH EVENT

searchInput.addEventListener("input", filterStores);


// FILTER BUTTON EVENTS

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    activeFilter = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.toggle("selected", item === button);
    });

    filterStores();

  });

});


// CONTACT FORM

document.getElementById("contactForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    const note = document.getElementById("formNote");

    note.textContent =
      "Thanks! This demo form is working in your browser, but messages are not sent anywhere yet.";

    note.style.color = "#1d805b";

    event.target.reset();

  });


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();