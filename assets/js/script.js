'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () {
  elementToggleFunc(sidebar);

  const isOpen = sidebar.classList.contains("active");
  const label = isOpen ? "Hide contacts" : "Show contacts";

  this.setAttribute("aria-expanded", isOpen);
  this.setAttribute("aria-label", label);
  this.querySelector("span").innerText = label;
});



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

const toggleSelect = function () {
  elementToggleFunc(select);
  select.setAttribute("aria-expanded", select.classList.contains("active"));
}

select.addEventListener("click", toggleSelect);

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    const selectedValue = normalizeFilterValue(this.dataset.filterValue || this.innerText);
    selectValue.innerText = this.innerText;
    toggleSelect();
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const normalizeFilterValue = function (value) {
  return (value || "").toLowerCase().trim();
};

const filterFunc = function (selectedValue) {

  let visibleIndex = 0;

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all" || selectedValue === "tous") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

    // stagger the entrance animation of visible projects
    if (filterItems[i].classList.contains("active")) {
      filterItems[i].style.setProperty("--i", visibleIndex++);
    }

  }

}

filterFunc("all");

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    const selectedValue = normalizeFilterValue(this.dataset.filterValue || this.innerText);
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// scroll reveal variables
const revealItems = document.querySelectorAll(".about-banner, .callout, .about-text p, .cv-btn, .timeline .title-wrapper, .timeline-item");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

  revealObserver = new IntersectionObserver(function (entries) {

    let delayIndex = 0;

    for (let i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        // stagger items that appear at the same time
        entries[i].target.style.setProperty("--reveal-delay", (delayIndex++ * 80) + "ms");
        entries[i].target.classList.add("is-visible");
        revealObserver.unobserve(entries[i].target);
      }
    }

  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  for (let i = 0; i < revealItems.length; i++) {
    revealItems[i].classList.add("reveal");
    revealObserver.observe(revealItems[i]);
  }

}

// replay reveal animations when a page is shown again
const resetReveal = function (page) {
  if (!revealObserver) return;

  const items = page.querySelectorAll(".reveal");

  for (let i = 0; i < items.length; i++) {
    items[i].classList.remove("is-visible");
    revealObserver.observe(items[i]);
  }
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// show one page and mark its nav link as current
const showPage = function (name) {

  for (let i = 0; i < pages.length; i++) {
    const isCurrent = pages[i].dataset.page === name;
    pages[i].classList.toggle("active", isCurrent);
    if (isCurrent) resetReveal(pages[i]);
  }

  for (let i = 0; i < navigationLinks.length; i++) {
    const isCurrent = navigationLinks[i].hash === "#" + name;
    navigationLinks[i].classList.toggle("active", isCurrent);

    if (isCurrent) {
      navigationLinks[i].setAttribute("aria-current", "page");
    } else {
      navigationLinks[i].removeAttribute("aria-current");
    }
  }

  window.scrollTo(0, 0);
}

// the page shown follows the URL (#about, #cv, #portfolio),
// so each page can be shared and the back button works
const showPageFromUrl = function () {
  const name = window.location.hash.slice(1);
  const exists = Array.from(pages).some(function (page) { return page.dataset.page === name; });

  showPage(exists ? name : "about");
}

window.addEventListener("hashchange", showPageFromUrl);

if (window.location.hash) showPageFromUrl();
