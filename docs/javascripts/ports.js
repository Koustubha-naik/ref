// Ports page: type ports or service names, or paste scan output, to filter the list.
// The list is kept in this browser and never sent anywhere.
const ports = document.querySelector(".ports");

if (ports) {
  const KEY = "open-ports";
  const SCAN_FORMATS = [
    /\b(\d+)\/(tcp|udp)\s+open(?!\|)/g, // Nmap
    /\b(\d+)\/open\/(tcp|udp)/g, // Nmap -oG
    /open port (\d+)\/(tcp|udp)/g, // Nmap -v
    /^Open \S+:(\d+)/gm, // RustScan
  ];

  const valid = (port) => port > 0 && port < 65536;
  const read = (text, pattern) =>
    [...text.matchAll(pattern)]
      .map(([, port, proto]) => ({ port: Number(port), proto }))
      .filter(({ port }) => valid(port));
  const fromScan = (text) => SCAN_FORMATS.flatMap((format) => read(text, format));
  const PORT = /\b(\d+)(?:\/(tcp|udp))?\b/g;
  const fromList = (text) => read(text, PORT);
  // Everything that is not a port number is a name to search for
  const namesIn = (text) =>
    text.toLowerCase().replace(PORT, " ").split(/[\s,;]+/).filter((word) => /[a-z]/.test(word));

  // "139, 445" -> [139, 445], "512-514" -> [512, 513, 514]
  const expand = (text) =>
    text.match(/\d+(-\d+)?/g).flatMap((part) => {
      const [first, last = first] = part.split("-").map(Number);
      return Array.from({ length: last - first + 1 }, (_, i) => first + i);
    });

  const sections = [...ports.querySelectorAll("section")].map((element) => ({
    element,
    // The theme renders the contents list twice: sidebar and mobile menu
    tocLinks: document.querySelectorAll(
      `.md-nav--secondary a[href="#${element.querySelector("h2").id}"]`
    ),
    rows: [...element.querySelectorAll("tbody tr")].map((row) => {
      const label = row.cells[0].textContent;
      const group = element.querySelector("h2").textContent;
      const name = `${row.cells[1].textContent} ${group}`.toLowerCase();
      return { row, name, numbers: expand(label), udpOnly: label.includes("UDP") };
    }),
  }));

  const bar = document.createElement("div");
  bar.className = "ports-bar";
  bar.innerHTML = `
    <textarea rows="1" spellcheck="false" aria-label="Ports or service names"
      placeholder="Port, service name or Nmap output"></textarea>
    <button type="button">Clear</button>
    <p role="status"></p>`;
  ports.prepend(bar);
  const [input, clear, status] = bar.children;

  const update = () => {
    const open = fromList(input.value);
    const names = namesIn(input.value);
    const active = open.length + names.length > 0;
    const matched = new Set();

    sections.forEach(({ element, tocLinks, rows }) => {
      rows.forEach(({ row, name, numbers, udpOnly }) => {
        const hits = [
          ...open.filter(
            ({ port, proto }) => numbers.includes(port) && !(udpOnly && proto === "tcp")
          ),
          ...names.filter((word) => name.includes(word)),
        ];
        hits.forEach((hit) => matched.add(hit));
        row.hidden = active && hits.length === 0;
      });
      element.hidden = rows.every(({ row }) => row.hidden);
      tocLinks.forEach((link) => { link.closest("li").hidden = element.hidden; });
    });

    const missing = [...open, ...names]
      .filter((entry) => !matched.has(entry))
      .map((entry) => entry.port ?? entry);
    status.textContent = missing.length
      ? `Not in this list: ${[...new Set(missing)].join(", ")}`
      : "";
    clear.hidden = input.value === "";
    localStorage.setItem(KEY, input.value);
  };

  // Turn pasted scan output into a short list, added to what is already there
  input.addEventListener("paste", (event) => {
    const text = event.clipboardData.getData("text");
    const isPlainList = /^(\d+(\/(tcp|udp))?[\s,;]*)+$/.test(text.trim());
    const found = isPlainList ? fromList(text) : fromScan(text);
    const isOneLine = !text.trim().includes("\n");
    if (!found.length && isOneLine) return; // a name: paste it as typed

    event.preventDefault();
    const kept = input.value.slice(0, input.selectionStart) + " " + input.value.slice(input.selectionEnd);
    const list = [...fromList(kept), ...found].map(({ port, proto }) =>
      proto === "udp" ? `${port}/udp` : `${port}`
    );
    input.value = [...new Set([...namesIn(kept), ...list])].join(", ");
    update();
    if (!found.length) status.textContent = "No open ports found in that text";
  });

  input.addEventListener("input", update);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") event.preventDefault();
  });
  clear.addEventListener("click", () => {
    input.value = "";
    update();
    input.focus();
  });

  input.value = localStorage.getItem(KEY) || "";
  update();
}
