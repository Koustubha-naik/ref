// Browsers may wrap a line after "-", splitting flags such as -sV.
// Keep short hyphenated words whole. The text itself is not changed.
document.querySelectorAll(".md-typeset pre > code").forEach((code) => {
  const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    if (!node.data.includes("-")) return;
    const parts = node.data.split(/(\s+)/).map((word) => {
      if (!word.includes("-") || word.length > 28) return word;
      const span = document.createElement("span");
      span.style.whiteSpace = "nowrap";
      span.textContent = word;
      return span;
    });
    node.replaceWith(...parts);
  });
});
