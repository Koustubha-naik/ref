// Site name in the top bar links to the home page.
const homeUrl = document.querySelector(".md-header .md-logo").href;

document.querySelectorAll(".md-header__title .md-ellipsis").forEach((label) => {
  const link = document.createElement("a");
  link.href = homeUrl;
  link.title = "Home";
  link.append(...label.childNodes);
  label.append(link);
});

// Ctrl+K (Cmd+K on Mac) opens search. The theme already handles / F and S.
document.addEventListener("keydown", (event) => {
  const ctrl = event.ctrlKey || event.metaKey;
  const plain = !event.shiftKey && !event.altKey;
  if (!ctrl || !plain || event.key.toLowerCase() !== "k") return;

  event.preventDefault();
  const search = document.querySelector("[data-md-component=search-query]");
  search.focus();
  search.select();
});
