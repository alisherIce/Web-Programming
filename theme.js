(() => {
  const key = "alisher-portfolio-theme";
  const saved = localStorage.getItem(key);
  const initial = saved === "sand" ? "sand" : "forest";
  document.documentElement.dataset.theme = initial;

  const style = document.createElement("style");
  style.textContent = `
    html[data-theme="forest"] {
      --archive-page-bg:#1f3d2b; --archive-page-ink:#e8dcc4;
      --archive-surface:#e8dcc4; --archive-surface-ink:#1f3d2b;
    }
    html[data-theme="sand"] {
      --archive-page-bg:#e8dcc4; --archive-page-ink:#1f3d2b;
      --archive-surface:#1f3d2b; --archive-surface-ink:#e8dcc4;
    }
    .theme-toggle {
      position:fixed; right:20px; bottom:20px; z-index:9999;
      display:inline-flex; align-items:center; gap:9px;
      border:2px solid #8b5cf6; border-radius:999px;
      padding:11px 16px; background:#1f3d2b; color:#e8dcc4;
      box-shadow:0 5px 22px #1f3d2b66; font:700 13px system-ui,sans-serif;
      cursor:pointer; transition:transform .18s,background .18s;
    }
    .theme-toggle:hover { transform:translateY(-2px); }
    .theme-toggle:focus-visible { outline:3px solid #8b5cf6; outline-offset:3px; }
    html[data-theme="sand"] .theme-toggle { background:#e8dcc4; color:#1f3d2b; }
    @media(prefers-reduced-motion:reduce) { .theme-toggle { transition:none; } }
  `;
  document.head.appendChild(style);

  if (document.body && document.body.hasAttribute("data-lesson-colors")) return;

  const button = document.createElement("button");
  button.className = "theme-toggle";
  button.type = "button";
  button.setAttribute("aria-label", "Switch between forest and sand color themes");

  function render() {
    const sand = document.documentElement.dataset.theme === "sand";
    button.innerHTML = sand ? "◐ <span>Forest mode</span>" : "◐ <span>Sand mode</span>";
    button.setAttribute("aria-pressed", String(sand));
  }
  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "sand" ? "forest" : "sand";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(key, next);
    render();
  });
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(button));
  render();
})();
