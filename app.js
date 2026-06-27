import { ACID_SYSTEMS, CATEGORY_ORDER } from "./data.js";

const dom = {
  stats: document.querySelector("#stats"),
  searchInput: document.querySelector("#searchInput"),
  categoryChips: document.querySelector("#categoryChips"),
  resultList: document.querySelector("#resultList"),
  resultCount: document.querySelector("#resultCount"),
  detailPanel: document.querySelector("#detailPanel"),
  graphStage: document.querySelector("#graphStage"),
  graphLines: document.querySelector("#graphLines"),
  graphCenter: document.querySelector("#graphCenter")
};

const state = {
  query: "",
  category: "全部",
  selectedId: ACID_SYSTEMS[0]?.id ?? ""
};

const byId = new Map(ACID_SYSTEMS.map((item) => [item.id, item]));

function normalize(text) {
  return String(text ?? "").toLowerCase().trim();
}

function scoreItem(item, query) {
  if (!query) return 1;
  const fields = [item.name, item.english, item.category, ...item.aliases, ...item.components, item.use, item.caution];
  const normalized = fields.map(normalize);
  if (normalize(item.name) === query) return 100;
  if (normalized.some((value) => value.startsWith(query))) return 80;
  if (normalized.some((value) => value.includes(query))) return 50;
  return 0;
}

function getFilteredItems() {
  const query = normalize(state.query);
  return ACID_SYSTEMS
    .filter((item) => state.category === "全部" || item.category === state.category)
    .map((item) => ({ item, score: scoreItem(item, query) }))
    .filter(({ score }) => score > 0 || !query)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name, "zh-CN"))
    .map(({ item }) => item);
}

function ensureSelectedVisible(items) {
  if (items.some((item) => item.id === state.selectedId)) return;
  state.selectedId = items[0]?.id ?? ACID_SYSTEMS[0]?.id ?? "";
}

function renderChips() {
  dom.categoryChips.innerHTML = CATEGORY_ORDER.map((category) => {
    const active = category === state.category ? "is-active" : "";
    return `<button class="chip ${active}" role="tab" data-category="${category}">${category}</button>`;
  }).join("");
}

function renderStats(items) {
  dom.stats.innerHTML = `
    <div><strong>${ACID_SYSTEMS.length}</strong> 条酸体系记录</div>
    <div><strong>${CATEGORY_ORDER.length - 1}</strong> 个分类视角</div>
    <div><strong>本地 JSON</strong> 作为“数据库层”</div>
  `;
  dom.resultCount.textContent = `${items.length} 条结果`;
}

function renderResults(items) {
  dom.resultList.innerHTML = items.map((item) => {
    const active = item.id === state.selectedId ? "is-active" : "";
    return `
      <button class="result-item ${active}" data-id="${item.id}">
        <strong>${item.name}</strong>
        <div class="meta">
          <span class="tag">${item.category}</span>
          <span>${item.english}</span>
        </div>
      </button>
    `;
  }).join("") || `<div class="empty">没有匹配结果，换个关键词试试。</div>`;
}

function renderDetail(item) {
  if (!item) {
    dom.detailPanel.innerHTML = `<div class="empty">未选中记录。</div>`;
    return;
  }

  dom.detailPanel.innerHTML = `
    <section class="detail-block">
      <h3>${item.name}</h3>
      <div class="kv">
        <div><strong>别名：</strong>${item.aliases.join("、")}</div>
        <div><strong>英文名：</strong>${item.english}</div>
        <div><strong>分类：</strong>${item.category}</div>
      </div>
    </section>
    <section class="detail-block">
      <h3>组成</h3>
      <div class="list">${item.components.map((value) => `<span class="tag">${value}</span>`).join("")}</div>
    </section>
    <section class="detail-block">
      <h3>适用场景</h3>
      <div class="kv">${item.use}</div>
    </section>
    <section class="detail-block">
      <h3>风险提示</h3>
      <div class="kv">${item.caution}</div>
    </section>
  `;
}

function buildGraphNodes(item) {
  const nodes = [{ id: item.id, label: item.name, kind: "当前选中", type: "center", target: item.id }];
  item.components.forEach((value, index) => {
    nodes.push({ id: `${item.id}-component-${index}`, label: value, kind: "组成项", type: "component" });
  });
  nodes.push({ id: `${item.id}-use`, label: item.use, kind: "应用场景", type: "use" });
  nodes.push({ id: `${item.id}-caution`, label: item.caution, kind: "风险提示", type: "caution" });
  item.related.map((relatedId) => byId.get(relatedId)).filter(Boolean).forEach((related) => {
    nodes.push({ id: related.id, label: related.name, kind: "关联体系", type: "related", target: related.id });
  });
  return nodes;
}

function layoutGraph(item) {
  const nodes = buildGraphNodes(item);
  const rect = dom.graphStage.getBoundingClientRect();
  const width = rect.width || 700;
  const height = rect.height || 560;
  const centerX = width / 2;
  const centerY = height / 2;
  const orbit = Math.min(width, height) * 0.32;
  const angleStep = (Math.PI * 2) / Math.max(nodes.length - 1, 1);
  const positioned = nodes.map((node, index) => {
    if (node.type === "center") {
      return { ...node, x: centerX, y: centerY };
    }
    const angle = angleStep * (index - 1) - Math.PI / 2;
    return {
      ...node,
      x: centerX + Math.cos(angle) * orbit,
      y: centerY + Math.sin(angle) * orbit
    };
  });

  dom.graphLines.setAttribute("viewBox", `0 0 ${width} ${height}`);
  dom.graphLines.innerHTML = positioned
    .filter((node) => node.type !== "center")
    .map((node) => `<line x1="${centerX}" y1="${centerY}" x2="${node.x}" y2="${node.y}" stroke="#b9c9ce" stroke-width="2" />`)
    .join("");

  dom.graphCenter.innerHTML = positioned
    .map((node) => {
      const cls = node.type === "center" ? "graph-node is-center" : "graph-node";
      const targetAttr = node.target ? `data-target="${node.target}"` : "";
      return `
        <button class="${cls}" style="left:${node.x}px; top:${node.y}px" ${targetAttr}>
          <span class="node-kind">${node.kind}</span>
          <span class="node-title">${node.label}</span>
        </button>
      `;
    })
    .join("");
}

function render() {
  const items = getFilteredItems();
  ensureSelectedVisible(items);
  const current = byId.get(state.selectedId) ?? items[0] ?? ACID_SYSTEMS[0];
  renderChips();
  renderStats(items);
  renderResults(items);
  renderDetail(current);
  layoutGraph(current);
}

dom.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

dom.categoryChips.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  render();
});

dom.resultList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  state.selectedId = button.dataset.id;
  render();
});

dom.graphCenter.addEventListener("click", (event) => {
  const button = event.target.closest("[data-target]");
  if (!button) return;
  state.selectedId = button.dataset.target;
  render();
});

window.addEventListener("resize", () => render());

render();
