const groups = new Map(
  Array.from(document.querySelectorAll("#tools [data-category]"), list => [
    list.dataset.category,
    { list, section: list.closest("section"), entries: [] },
  ]),
);

for (const tool of tools) {
  const group = groups.get(tool.category);
  if (!group) continue;
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = tool.url;

  const title = document.createElement("h3");
  title.textContent = tool.title;

  const description = document.createElement("p");
  description.textContent = tool.description;

  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = /^https?:\/\//i.test(tool.url) ? "↗" : "→";

  link.append(title, description);
  const metadata = document.createElement("div");
  metadata.className = "tool-meta";
  for (const [label, value] of [["Zielgruppe", tool.audience], ["Fächer", tool.subjects]]) {
    if (!value) continue;
    const tag = document.createElement("span");
    tag.textContent = label + ": " + value;
    metadata.append(tag);
  }
  if (metadata.children.length) link.append(metadata);
  link.append(arrow);
  item.append(link);
  group.list.append(item);
  const category = group.section.querySelector("h2").textContent;
  const text = normalize([tool.title, tool.description, tool.audience, tool.subjects, category].join(" "));
  group.entries.push({ item, text });
}

const query = document.querySelector("#query");
const status = document.querySelector("#search-status");

function normalize(text) {
  return text.toLocaleLowerCase("de").normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ß/g, "ss")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function filterTools() {
  const value = normalize(query.value);
  const terms = value ? value.split(" ") : [];
  let matches = 0;

  for (const { section, entries } of groups.values()) {
    let groupMatches = 0;
    for (const { item, text } of entries) {
      const visible = terms.every(term => text.includes(term));
      item.hidden = !visible;
      if (visible) groupMatches += 1;
    }
    section.hidden = groupMatches === 0;
    matches += groupMatches;
  }

  status.textContent = !value ? "" : matches === 0 ? "Keine passenden Tools gefunden."
    : matches === 1 ? "1 Tool gefunden" : matches + " Tools gefunden";
}

query.addEventListener("input", filterTools);
document.querySelector("#tool-search").hidden = false;
filterTools();
