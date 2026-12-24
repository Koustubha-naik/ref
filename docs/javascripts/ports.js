// Ports page: type open ports or paste scan output to show only those ports.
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
  const fromList = (text) => read(text, /\b(\d+)(?:\/(tcp|udp))?\b/g);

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
      return { row, numbers: expand(label), udpOnly: label.includes("UDP") };
    }),
  }));

  const bar = document.createElement("div");
  bar.className = "ports-bar";
  bar.innerHTML = `
    <textarea rows="1" spellcheck="false" aria-label="Open ports"
      placeholder="Type open ports or paste Nmap output"></textarea>
    <button type="button">Clear</button>
    <p role="status"></p>`;
  ports.prepend(bar);
  const [input, clear, status] = bar.children;

  const update = () => {
    const open = fromList(input.value);
    const listed = new Set();

    sections.forEach(({ element, tocLinks, rows }) => {
      rows.forEach(({ row, numbers, udpOnly }) => {
        const hits = open.filter(
          ({ port, proto }) => numbers.includes(port) && !(udpOnly && proto === "tcp")
        );
        hits.forEach((hit) => listed.add(hit));
        row.hidden = open.length > 0 && hits.length === 0;
      });
      element.hidden = rows.every(({ row }) => row.hidden);
      tocLinks.forEach((link) => { link.closest("li").hidden = element.hidden; });
    });

    const other = open.filter((entry) => !listed.has(entry)).map(({ port }) => port);
    status.textContent = other.length ? `Not in this list: ${[...new Set(other)].join(", ")}` : "";
    clear.hidden = input.value === "";
    localStorage.setItem(KEY, input.value);
  };

  // Turn pasted scan output into a short list, added to what is already there
  input.addEventListener("paste", (event) => {
    const text = event.clipboardData.getData("text");
    const isPlainList = /^(\d+(\/(tcp|udp))?[\s,;]*)+$/.test(text.trim());
    const found = isPlainList ? fromList(text) : fromScan(text);

    event.preventDefault();
    const kept = input.value.slice(0, input.selectionStart) + " " + input.value.slice(input.selectionEnd);
    const names = [...fromList(kept), ...found].map(({ port, proto }) =>
      proto === "udp" ? `${port}/udp` : `${port}`
    );
    input.value = [...new Set(names)].join(", ");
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
