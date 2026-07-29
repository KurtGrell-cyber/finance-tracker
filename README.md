<div align="center">

# 💰 Ledgerly — Personal Finance Tracker

A clean personal-finance tracker: log income and expenses, see your balance update instantly, and watch your spending break down in a **hand-drawn Canvas donut chart**. Everything persists in **localStorage** — your data never leaves the browser. Pure HTML, CSS & JavaScript.

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/localStorage-persistent-10B981?style=for-the-badge" alt="localStorage" />
</p>

<a href="https://kurtgrell-cyber.github.io/finance-tracker/"><img src="https://img.shields.io/badge/%F0%9F%94%97_Live_Demo-Open_it_live-22C55E?style=for-the-badge" alt="Live Demo" /></a>


<img src="docs/screenshot.png" width="100%" alt="Ledgerly finance tracker" />

</div>

---

## ✨ Features

- 💵 **Income & expenses** — add transactions with category and type
- 📊 **Live balance** — total, income, and expenses recompute instantly
- 🍩 **Canvas donut chart** — spending by category, drawn from scratch (no chart library)
- 🗂️ **Categorised** — Food, Rent, Transport, Shopping, Bills, Salary & more, each with an icon
- 💾 **Persistent** — data saved to `localStorage`, survives refresh
- 🗑️ **Manage** — delete any transaction; totals and chart update live
- 📱 **Responsive** — single-column layout on mobile
- 🪶 **Zero dependencies** — no framework, no build

## 🧰 Tech Stack

<img src="https://skillicons.dev/icons?i=html,css,js&theme=dark" alt="Stack" />

## ▶️ Run it locally

```bash
git clone https://github.com/KurtGrell-cyber/finance-tracker.git
cd finance-tracker
python -m http.server 8080   # → http://localhost:8080
```

Or open `index.html`. (First run seeds a few demo transactions so the app looks alive — clear them any time.)

## 📂 Structure

```
finance-tracker/
├── index.html      # summary, form, chart, list
├── style.css       # theme & components
├── script.js       # state, localStorage, Canvas donut
└── docs/screenshot.png
```

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE).

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/KurtGrell-cyber">Kurt Grell</a></sub>
</div>
