"use strict";

const portfolio = document.querySelector(".portfolio");
const portfolioToggle = portfolio.querySelector(".portfolio__toggle");
const portfolioExtraRow = portfolio.querySelector(".portfolio__extra-row");
const portfolioToggleLabel = portfolio.querySelector(".portfolio__toggle-label");
const portfolioToggleIcon = portfolio.querySelector(".portfolio__toggle-icon");
const portfolioScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? "auto"
  : "smooth";
let portfolioScrollTimeout;

portfolioToggle.addEventListener("click", () => {
  const isExpanded = portfolioToggle.getAttribute("aria-expanded") === "true";
  const shouldExpand = !isExpanded;

  window.clearTimeout(portfolioScrollTimeout);
  portfolio.classList.toggle("is-expanded", shouldExpand);
  portfolioToggle.setAttribute("aria-expanded", String(shouldExpand));
  portfolioExtraRow.setAttribute("aria-hidden", String(!shouldExpand));
  portfolioToggleLabel.textContent = shouldExpand ? "Show Less" : "Show More";
  portfolioToggleIcon.textContent = shouldExpand ? "↑" : "↓";
  portfolioExtraRow.style.maxHeight = shouldExpand
    ? `${portfolioExtraRow.scrollHeight}px`
    : "0px";

  if (shouldExpand) {
    portfolioScrollTimeout = window.setTimeout(() => {
      portfolioExtraRow.scrollIntoView({
        behavior: portfolioScrollBehavior,
        block: "center",
      });
    }, 180);
  } else {
    portfolio.scrollIntoView({
      behavior: portfolioScrollBehavior,
      block: "start",
    });
  }
});

window.addEventListener("resize", () => {
  if (portfolioToggle.getAttribute("aria-expanded") === "true") {
    portfolioExtraRow.style.maxHeight = `${portfolioExtraRow.scrollHeight}px`;
  }
});

const testimonialsTrack = document.querySelector(".testimonials__track");
const testimonialsPrevious = document.querySelector(".testimonials__arrow--previous");
const testimonialsNext = document.querySelector(".testimonials__arrow--next");
const testimonialsScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? "auto"
  : "smooth";

const updateTestimonialsControls = () => {
  const maxScrollLeft = testimonialsTrack.scrollWidth - testimonialsTrack.clientWidth;
  testimonialsPrevious.disabled = testimonialsTrack.scrollLeft <= 3;
  testimonialsNext.disabled = testimonialsTrack.scrollLeft >= maxScrollLeft - 3;
};

const moveTestimonials = (direction) => {
  const firstSlide = testimonialsTrack.querySelector(".testimonials__slide");
  const slideGap = Number.parseFloat(window.getComputedStyle(testimonialsTrack).columnGap) || 0;

  testimonialsTrack.scrollBy({
    left: direction * (firstSlide.getBoundingClientRect().width + slideGap),
    behavior: testimonialsScrollBehavior,
  });
};

testimonialsPrevious.addEventListener("click", () => moveTestimonials(-1));
testimonialsNext.addEventListener("click", () => moveTestimonials(1));
testimonialsTrack.addEventListener("scroll", updateTestimonialsControls, { passive: true });
window.addEventListener("resize", updateTestimonialsControls);
updateTestimonialsControls();

const faqQuestions = document.querySelectorAll(".faq__question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const wasExpanded = question.getAttribute("aria-expanded") === "true";

    faqQuestions.forEach((item) => {
      item.setAttribute("aria-expanded", "false");
      document.getElementById(item.getAttribute("aria-controls")).hidden = true;
    });

    if (!wasExpanded) {
      question.setAttribute("aria-expanded", "true");
      document.getElementById(question.getAttribute("aria-controls")).hidden = false;
    }
  });
});

const contactForm = document.querySelector(".contact__form");
const contactStatus = document.querySelector(".contact__status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactStatus.textContent = "";
  contactStatus.classList.remove("contact__status--error");

  const requiredFields = [...contactForm.querySelectorAll("[required]")];
  const emptyField = requiredFields.find((field) => !field.value.trim());

  if (emptyField) {
    contactStatus.textContent = "Please complete all fields.";
    contactStatus.classList.add("contact__status--error");
    emptyField.focus();
    return;
  }

  if (!contactForm.checkValidity()) {
    contactStatus.textContent = "Please enter a valid email address.";
    contactStatus.classList.add("contact__status--error");
    contactForm.reportValidity();
    return;
  }

  contactStatus.textContent = "Your message is ready. Sending is not connected to a backend yet.";
});