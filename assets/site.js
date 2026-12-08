(function () {
  const button = document.getElementById("langToggle");
  if (!button) return;

  let lang = "ru";

  button.addEventListener("click", function () {
    lang = lang === "ru" ? "en" : "ru";
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-ru][data-en]").forEach(function (node) {
      node.textContent = node.getAttribute("data-" + lang) || "";
    });

    button.textContent = lang === "ru" ? "EN" : "RU";
    document.title =
      document.body.getAttribute("data-title-" + lang) || document.title;
  });
})();
