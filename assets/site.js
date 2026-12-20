"use strict";

const toggle = document.querySelector("#langToggle");
const menuButton = document.querySelector(".menu");
const nav = document.querySelector("#site-nav");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let lang = "ru";

function menuLabel(open) {
  if (lang === "en") return open ? "Close menu" : "Open menu";
  return open ? "Закрыть меню" : "Открыть меню";
}

function setMenu(open) {
  nav.toggleAttribute("data-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", menuLabel(open));
}

if (menuButton && nav) {
  menuButton.closest("header").setAttribute("data-enhanced", "");
  menuButton.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.hasAttribute("data-open")) {
      setMenu(false);
      menuButton.focus();
    }
  });
  nav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (link && nav.hasAttribute("data-open")) {
      setMenu(false);
      menuButton.focus({ preventScroll: true });
    }
  });
  matchMedia("(max-width: 680px)").addEventListener("change", () => setMenu(false));
}

if (toggle) {
  toggle.addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-ru][data-en]").forEach(node => {
      node.textContent = node.dataset[lang];
    });
    toggle.textContent = lang === "ru" ? "EN" : "RU";
    toggle.setAttribute("aria-label", lang === "ru" ? "Switch to English" : "Переключить на русский");
    document.title = document.body.getAttribute("data-title-" + lang) || document.title;
    if (nav && menuButton) setMenu(nav.hasAttribute("data-open"));
  });
}

if (!motion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove("reveal-ready");
      observer.unobserve(target);
    }
  }, { threshold: 0.06 });
  document.querySelectorAll("[data-reveal]").forEach(node => {
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    node.classList.add("reveal-ready");
    observer.observe(node);
  });
}

const privacyNotice = document.getElementById("privacyNotice");
const dismissPrivacyNotice = document.getElementById("dismissPrivacyNotice");
const privacyNoticeStorageKey = "w1zxt.privacyNoticeDismissed.v1";

if (privacyNotice && dismissPrivacyNotice) {
  let dismissed = false;
  try {
    dismissed = localStorage.getItem(privacyNoticeStorageKey) === "1";
  } catch {
    // When storage is unavailable, the visitor can still close this notice.
  }
  privacyNotice.hidden = dismissed;
  dismissPrivacyNotice.addEventListener("click", () => {
    try {
      localStorage.setItem(privacyNoticeStorageKey, "1");
    } catch {
      // Do not block browsing if the browser forbids storage.
    }
    const nextFocus = document.querySelector(".legal-footer a[href='/privacy/']");
    privacyNotice.hidden = true;
    if (nextFocus) nextFocus.focus({ preventScroll: true });
  });
}
