export const japanese = navigator.language.startsWith("ja");

if (!japanese) {
  document.documentElement.lang = "en";
  for (const element of document.querySelectorAll("[data-en]"))
    element.textContent = element.dataset.en;
}
