"use strict";

const KEY = "ledgerly.transactions";
const CAT_ICON = {
  Food: "🍔", Rent: "🏠", Transport: "🚌", Shopping: "🛍️",
  Bills: "💡", Salary: "💼", Freelance: "💻", Other: "📦",
};
const PALETTE = ["#22d3ee", "#10b981", "#a855f7", "#f59e0b", "#f87171", "#60a5fa", "#34d399", "#94a3b8"];

const $ = (id) => document.getElementById(id);
const money = (n) => (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

let tx = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch { /* ignore */ }
  return seed();
}

function seed() {
  // Demo data so the app looks alive on first run.
  const demo = [
    { id: 1, desc: "Monthly salary", amount: 3200, type: "income", category: "Salary" },
    { id: 2, desc: "Freelance project", amount: 850, type: "income", category: "Freelance" },
    { id: 3, desc: "Apartment rent", amount: 1100, type: "expense", category: "Rent" },
    { id: 4, desc: "Groceries", amount: 240, type: "expense", category: "Food" },
    { id: 5, desc: "Metro pass", amount: 45, type: "expense", category: "Transport" },
    { id: 6, desc: "New headphones", amount: 180, type: "expense", category: "Shopping" },
    { id: 7, desc: "Electricity bill", amount: 95, type: "expense", category: "Bills" },
    { id: 8, desc: "Dinner out", amount: 62, type: "expense", category: "Food" },
  ];
  localStorage.setItem(KEY, JSON.stringify(demo));
  return demo;
}

function save() { localStorage.setItem(KEY, JSON.stringify(tx)); }

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.getBoundingClientRect().width || 360;
  const h = canvas.height;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.height = h + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

function renderDonut() {
  const { ctx, w, h } = setup($("donut"));
  const byCat = {};
  tx.filter((t) => t.type === "expense").forEach((t) => { byCat[t.category] = (byCat[t.category] || 0) + t.amount; });
  const entries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((s, [, v]) => s + v, 0);

  const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 8, inner = r * 0.64;
  let start = -Math.PI / 2;
  entries.forEach(([, v], i) => {
    const a = (v / total) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, start, start + a); ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length]; ctx.fill();
    start += a;
  });
  ctx.beginPath(); ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--card").trim();
  ctx.fill();
  ctx.fillStyle = "#e8edf4"; ctx.textAlign = "center"; ctx.font = "700 20px Inter, sans-serif";
  ctx.fillText(money(total), cx, cy - 2);
  ctx.fillStyle = "#8595a8"; ctx.font = "11px Inter, sans-serif";
  ctx.fillText("spent", cx, cy + 15);
  ctx.textAlign = "left";

  $("legend").innerHTML = entries
    .map(([cat, v], i) => `<li><i style="background:${PALETTE[i % PALETTE.length]}"></i>${cat}<b>${money(v)}</b></li>`)
    .join("");
}

function renderList() {
  $("count").textContent = `${tx.length} item${tx.length === 1 ? "" : "s"}`;
  $("list").innerHTML = tx
    .slice()
    .reverse()
    .map((t) => `
      <li class="tx">
        <span class="tx-ic">${CAT_ICON[t.category] || "📦"}</span>
        <div class="tx-main"><b>${t.desc}</b><span>${t.category}</span></div>
        <span class="tx-amt ${t.type}">${t.type === "income" ? "+" : "-"}${money(t.amount)}</span>
        <button class="tx-del" data-id="${t.id}" title="Delete">✕</button>
      </li>`)
    .join("");

  document.querySelectorAll(".tx-del").forEach((b) =>
    b.addEventListener("click", () => {
      tx = tx.filter((t) => t.id !== Number(b.dataset.id));
      save(); renderAll();
    })
  );
}

function renderSummary() {
  const income = tx.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = tx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  $("income").textContent = money(income);
  $("expense").textContent = money(expense);
  $("balance").textContent = money(income - expense);
}

function renderAll() { renderSummary(); renderDonut(); renderList(); }

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = parseFloat($("amount").value);
  if (!($("desc").value.trim()) || !(amount > 0)) return;
  tx.push({
    id: Date.now(),
    desc: $("desc").value.trim(),
    amount,
    type: $("type").value,
    category: $("category").value,
  });
  save();
  e.target.reset();
  renderAll();
});

window.addEventListener("resize", renderDonut);
window.addEventListener("load", renderAll);
renderAll();
