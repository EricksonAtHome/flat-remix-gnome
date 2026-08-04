(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const boot = $("#boot");
  const login = $("#login");
  const desktop = $("#desktop");
  const overview = $("#overview");
  const calendarPanel = $("#calendar-panel");
  const systemPanel = $("#system-panel");
  const windowsEl = $("#windows");
  const dockEl = $("#dock");
  const appGrid = $("#app-grid");
  const clockLabel = $("#clock-label");
  const loginClock = $("#login-clock");

  let calCursor = new Date(2026, 7, 1);
  let zCounter = 10;
  const openWindows = new Map();

  const apps = [
    {
      id: "files",
      name: "Files",
      color: ["#367bf0", "#1d4ed8"],
      glyph: "📁",
      dock: true,
      w: 720,
      h: 460,
      body: filesBody,
    },
    {
      id: "browser",
      name: "Browser",
      color: ["#f97316", "#ea580c"],
      glyph: "🌐",
      dock: true,
      w: 780,
      h: 500,
      body: browserBody,
    },
    {
      id: "terminal",
      name: "Terminal",
      color: ["#111827", "#1f2937"],
      glyph: ">_",
      dock: true,
      w: 680,
      h: 400,
      body: terminalBody,
    },
    {
      id: "settings",
      name: "Settings",
      color: ["#64748b", "#475569"],
      glyph: "⚙",
      dock: true,
      w: 640,
      h: 420,
      body: settingsBody,
    },
    {
      id: "music",
      name: "Music",
      color: ["#ec4899", "#db2777"],
      glyph: "♪",
      dock: true,
      w: 520,
      h: 360,
      body: () => `
        <div class="browser-hero" style="min-height:220px">
          <h2>Goosium Waves</h2>
          <p>Flat Remix Session · a material-inspired GNOME soundtrack for your desktop.</p>
        </div>`,
    },
    {
      id: "software",
      name: "Software",
      color: ["#22c55e", "#16a34a"],
      glyph: "⬇",
      dock: true,
      w: 600,
      h: 400,
      body: () => `
        <div class="settings-list">
          <div class="settings-item"><span>Flat Remix GNOME</span><strong>Installed</strong></div>
          <div class="settings-item"><span>Flat Remix Icons</span><strong>Installed</strong></div>
          <div class="settings-item"><span>Dash to Dock</span><strong>Active</strong></div>
          <div class="settings-item"><span>User Themes</span><strong>Active</strong></div>
        </div>`,
    },
    {
      id: "text",
      name: "Text Editor",
      color: ["#a855f7", "#7e22ce"],
      glyph: "✎",
      dock: false,
      w: 560,
      h: 400,
      body: () => `<textarea style="width:100%;height:280px;border:none;resize:none;background:transparent;color:inherit;outline:none;font:inherit"># Welcome to Goosium OS

A Linux desktop experience styled with Flat Remix GNOME.

Brand: Goosium
Shell: GNOME + Flat Remix
</textarea>`,
    },
    {
      id: "help",
      name: "Help",
      color: ["#0ea5e9", "#0284c7"],
      glyph: "?",
      dock: false,
      w: 520,
      h: 360,
      body: () => `
        <h3 style="margin-top:0">Goosium OS</h3>
        <p style="color:var(--text)">Use the dock to launch apps. Click Activities or the app grid for the overview. Toggle Dark style in Settings.</p>
        <p style="color:var(--text)">UI/UX powered by the Flat Remix GNOME shell theme aesthetic.</p>`,
    },
  ];

  function iconSvg(app, size = 42) {
    const [c1, c2] = app.color;
    const isTextGlyph = app.glyph === ">_";
    const label = isTextGlyph
      ? `<text x="32" y="40" text-anchor="middle" fill="#fff" font-family="Outfit,sans-serif" font-size="16" font-weight="700">${app.glyph}</text>`
      : `<text x="32" y="42" text-anchor="middle" font-size="22">${app.glyph}</text>`;
    return `<svg class="icon" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
      <defs>
        <linearGradient id="g-${app.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#g-${app.id})"/>
      <path d="M18 10h28a4 4 0 0 1 4 4v6H14v-6a4 4 0 0 1 4-4z" fill="rgba(255,255,255,0.18)"/>
      ${label}
    </svg>`;
  }

  function filesBody() {
    return `
      <div class="files-layout">
        <aside class="files-side">
          <button type="button" class="active">Home</button>
          <button type="button">Documents</button>
          <button type="button">Downloads</button>
          <button type="button">Pictures</button>
          <button type="button">Trash</button>
        </aside>
        <div class="files-grid">
          ${["Documents", "Downloads", "Music", "Pictures", "readme.txt", "goosium.md"]
            .map((n, i) => `
              <div class="file-item ${i < 4 ? "folder" : ""}">
                <div class="fi"></div>
                <span>${n}</span>
              </div>`)
            .join("")}
        </div>
      </div>`;
  }

  function browserBody() {
    return `
      <div class="browser-bar">
        <input value="https://goosium.os/welcome" readonly />
      </div>
      <div class="browser-hero">
        <img src="assets/logo-icon.png" alt="Goosium" width="72" height="72" style="border-radius:16px;margin-bottom:0.75rem" />
        <h2>Goosium</h2>
        <p>A Linux OS experience with Flat Remix GNOME — flat color, sharp contrast, material-inspired shell.</p>
      </div>`;
  }

  function terminalBody() {
    return `
      <div class="terminal-body window-body" style="padding:1rem 1.15rem">
        <div><span class="prompt">goose@goosium</span>:~$ neofetch</div>
        <div style="margin:0.6rem 0 0.8rem;white-space:pre;line-height:1.35">
 OS: Goosium OS 1.0 (Flat Remix)
 Host: Web Desktop
 Shell: GNOME Shell theme · Flat-Remix
 Theme: Flat-Remix / Flat-Remix-Dark
 Icons: Flat-Remix
 CPU: Imagination × cores
 Memory: Plenty of vibes
        </div>
        <div><span class="prompt">goose@goosium</span>:~$ <span class="cursor">█</span></div>
      </div>`;
  }

  function settingsBody() {
    const dark = document.body.classList.contains("theme-dark");
    return `
      <div class="settings-list">
        <div class="settings-item">
          <div>
            <strong>Appearance</strong>
            <div class="muted">Flat Remix ${dark ? "Dark" : "Light"}</div>
          </div>
          <button type="button" class="toggle ${dark ? "on" : ""}" id="theme-toggle" aria-label="Toggle dark theme"></button>
        </div>
        <div class="settings-item">
          <div>
            <strong>Shell theme</strong>
            <div class="muted">Flat-Remix GNOME</div>
          </div>
          <span class="muted">Active</span>
        </div>
        <div class="settings-item">
          <div>
            <strong>Dock</strong>
            <div class="muted">Dash to Dock style</div>
          </div>
          <span class="muted">Bottom</span>
        </div>
        <div class="settings-item">
          <div>
            <strong>About</strong>
            <div class="muted">Goosium OS 1.0</div>
          </div>
          <span class="muted">Demo</span>
        </div>
      </div>`;
  }

  function formatClock(d = new Date()) {
    return d.toLocaleString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).replace(",", "");
  }

  function tickClocks() {
    const now = new Date();
    if (clockLabel) clockLabel.textContent = formatClock(now);
    if (loginClock) {
      loginClock.textContent = now.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  }

  function renderCalendar() {
    const grid = $("#cal-grid");
    const label = $("#cal-month");
    if (!grid || !label) return;

    const year = calCursor.getFullYear();
    const month = calCursor.getMonth();
    label.textContent = calCursor.toLocaleString(undefined, {
      month: "long",
      year: "numeric",
    });

    const first = new Date(year, month, 1);
    const startPad = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    const today = new Date();

    const dows = ["S", "M", "T", "W", "T", "F", "S"]
      .map((d) => `<div class="cal-dow">${d}</div>`)
      .join("");

    let cells = "";
    for (let i = 0; i < 42; i++) {
      let day;
      let muted = false;
      if (i < startPad) {
        day = prevDays - startPad + i + 1;
        muted = true;
      } else if (i >= startPad + daysInMonth) {
        day = i - (startPad + daysInMonth) + 1;
        muted = true;
      } else {
        day = i - startPad + 1;
      }
      const isToday =
        !muted &&
        day === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear();
      cells += `<div class="cal-day ${muted ? "muted" : ""} ${isToday ? "today" : ""}">${day}</div>`;
    }
    grid.innerHTML = dows + cells;
  }

  function closePanels() {
    calendarPanel?.classList.add("hidden");
    systemPanel?.classList.add("hidden");
    $("#clock-btn")?.setAttribute("aria-expanded", "false");
    $("#status-btn")?.setAttribute("aria-expanded", "false");
  }

  function togglePanel(panel, btn) {
    const opening = panel.classList.contains("hidden");
    closePanels();
    if (opening) {
      panel.classList.remove("hidden");
      btn?.setAttribute("aria-expanded", "true");
    }
  }

  function setOverview(open) {
    overview.classList.toggle("hidden", !open);
    if (open) {
      closePanels();
      $("#app-search")?.focus();
    }
  }

  function focusWindow(id) {
    openWindows.forEach((win, key) => {
      win.classList.toggle("focused", key === id);
      if (key === id) {
        zCounter += 1;
        win.style.zIndex = String(zCounter);
      }
    });
    $$(".dock-btn[data-app]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.app === id && openWindows.has(id));
    });
  }

  function closeWindow(id) {
    const win = openWindows.get(id);
    if (!win) return;
    win.remove();
    openWindows.delete(id);
    $$(`.dock-btn[data-app="${id}"]`).forEach((b) => b.classList.remove("active"));
  }

  function openApp(id) {
    const app = apps.find((a) => a.id === id);
    if (!app) return;

    setOverview(false);
    closePanels();

    if (openWindows.has(id)) {
      focusWindow(id);
      return;
    }

    const win = document.createElement("div");
    win.className = "window focused";
    win.dataset.app = id;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(app.w, vw - 24);
    const height = Math.min(app.h, vh - 100);
    const left = Math.max(12, (vw - width) / 2 + (openWindows.size % 4) * 18);
    const top = Math.max(12, (vh - height) / 3 + (openWindows.size % 3) * 18);

    win.style.width = `${width}px`;
    win.style.height = `${height}px`;
    win.style.left = `${left}px`;
    win.style.top = `${top}px`;

    const isTerminal = id === "terminal";
    win.innerHTML = `
      <div class="titlebar">
        <div class="dots">
          <span class="close" data-action="close"></span>
          <span class="min" data-action="min"></span>
          <span class="max" data-action="max"></span>
        </div>
        <h3>${app.name}</h3>
        <span style="width:54px"></span>
      </div>
      ${isTerminal ? app.body() : `<div class="window-body">${app.body()}</div>`}
    `;

    windowsEl.appendChild(win);
    openWindows.set(id, win);
    focusWindow(id);
    wireWindow(win, id);

    if (id === "settings") bindThemeToggle(win);
  }

  function bindThemeToggle(win) {
    const toggle = $("#theme-toggle", win);
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("theme-dark");
      localStorage.setItem(
        "goosium-theme",
        document.body.classList.contains("theme-dark") ? "dark" : "light"
      );
      const body = $(".window-body", win);
      if (body) body.innerHTML = settingsBody();
      bindThemeToggle(win);
    });
  }

  function wireWindow(win, id) {
    win.addEventListener("mousedown", () => focusWindow(id));

    $$(".dots span", win).forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        const action = dot.dataset.action;
        if (action === "close") closeWindow(id);
        if (action === "min") {
          win.style.display = "none";
          $$(`.dock-btn[data-app="${id}"]`).forEach((b) => b.classList.remove("active"));
        }
        if (action === "max") {
          const maximized = win.dataset.max === "1";
          if (maximized) {
            win.style.left = win.dataset.l;
            win.style.top = win.dataset.t;
            win.style.width = win.dataset.w;
            win.style.height = win.dataset.h;
            win.dataset.max = "0";
          } else {
            win.dataset.l = win.style.left;
            win.dataset.t = win.style.top;
            win.dataset.w = win.style.width;
            win.dataset.h = win.style.height;
            win.style.left = "8px";
            win.style.top = "8px";
            win.style.width = `calc(100% - 16px)`;
            win.style.height = `calc(100% - 90px)`;
            win.dataset.max = "1";
          }
        }
      });
    });

    const bar = $(".titlebar", win);
    let dragging = false;
    let ox = 0;
    let oy = 0;

    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".dots")) return;
      dragging = true;
      focusWindow(id);
      ox = e.clientX - win.offsetLeft;
      oy = e.clientY - win.offsetTop;
      bar.setPointerCapture(e.pointerId);
      bar.style.cursor = "grabbing";
    });

    bar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      win.style.left = `${Math.max(0, e.clientX - ox)}px`;
      win.style.top = `${Math.max(0, e.clientY - oy)}px`;
    });

    bar.addEventListener("pointerup", () => {
      dragging = false;
      bar.style.cursor = "grab";
    });
  }

  function buildDock() {
    const dockApps = apps.filter((a) => a.dock);
    dockEl.innerHTML = `
      <button type="button" class="dock-btn" id="show-apps" title="Show Applications">
        <svg class="icon" viewBox="0 0 64 64" width="42" height="42">
          <rect x="4" y="4" width="56" height="56" rx="14" fill="#367bf0"/>
          ${[0, 1, 2].flatMap((r) =>
            [0, 1, 2].map(
              (c) =>
                `<circle cx="${20 + c * 12}" cy="${20 + r * 12}" r="3.2" fill="#fff"/>`
            )
          ).join("")}
        </svg>
      </button>
      <div class="dock-sep"></div>
      ${dockApps
        .map(
          (a) => `
        <button type="button" class="dock-btn" data-app="${a.id}" title="${a.name}">
          ${iconSvg(a)}
        </button>`
        )
        .join("")}
    `;

    $("#show-apps")?.addEventListener("click", () => {
      setOverview(overview.classList.contains("hidden"));
    });

    $$(".dock-btn[data-app]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.app;
        const win = openWindows.get(id);
        if (win && win.style.display === "none") {
          win.style.display = "";
          focusWindow(id);
          return;
        }
        openApp(id);
      });
    });
  }

  function buildAppGrid(filter = "") {
    const q = filter.trim().toLowerCase();
    const list = apps.filter((a) => a.name.toLowerCase().includes(q));
    appGrid.innerHTML = list
      .map(
        (a) => `
      <button type="button" class="app-tile" data-app="${a.id}">
        ${iconSvg(a, 64)}
        <span>${a.name}</span>
      </button>`
      )
      .join("");
    $$(".app-tile", appGrid).forEach((tile) => {
      tile.addEventListener("click", () => openApp(tile.dataset.app));
    });
  }

  function enterDesktop() {
    login.classList.add("hidden");
    desktop.classList.remove("hidden");
    buildDock();
    buildAppGrid();
    renderCalendar();
    tickClocks();
    setTimeout(() => openApp("browser"), 450);
  }

  function bootSequence() {
    const saved = localStorage.getItem("goosium-theme");
    if (saved === "dark") document.body.classList.add("theme-dark");

    setTimeout(() => {
      boot.classList.add("hidden");
      login.classList.remove("hidden");
      tickClocks();
    }, 2600);
  }

  // Events
  $("#login-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    enterDesktop();
  });

  $("#activities-btn")?.addEventListener("click", () => {
    setOverview(overview.classList.contains("hidden"));
  });

  $("#clock-btn")?.addEventListener("click", () => {
    setOverview(false);
    togglePanel(calendarPanel, $("#clock-btn"));
  });

  $("#status-btn")?.addEventListener("click", () => {
    setOverview(false);
    togglePanel(systemPanel, $("#status-btn"));
  });

  $("#cal-prev")?.addEventListener("click", () => {
    calCursor = new Date(calCursor.getFullYear(), calCursor.getMonth() - 1, 1);
    renderCalendar();
  });

  $("#cal-next")?.addEventListener("click", () => {
    calCursor = new Date(calCursor.getFullYear(), calCursor.getMonth() + 1, 1);
    renderCalendar();
  });

  $("#clear-notifs")?.addEventListener("click", () => {
    $$(".cal-left .notif").forEach((n) => n.remove());
  });

  $("#app-search")?.addEventListener("input", (e) => {
    buildAppGrid(e.target.value);
  });

  $("#lock-btn")?.addEventListener("click", () => {
    closePanels();
    openWindows.forEach((_, id) => closeWindow(id));
    desktop.classList.add("hidden");
    login.classList.remove("hidden");
  });

  $("#power-btn")?.addEventListener("click", () => {
    closePanels();
    desktop.classList.add("hidden");
    login.classList.add("hidden");
    boot.classList.remove("hidden");
    $(".boot-bar-fill").style.animation = "none";
    requestAnimationFrame(() => {
      $(".boot-bar-fill").style.animation = "";
      bootSequence();
    });
  });

  systemPanel?.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) openApp(open.dataset.open);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!overview.classList.contains("hidden")) setOverview(false);
      else closePanels();
    }
    if (e.key === "Meta" || (e.key === "Super")) {
      // no-op placeholder
    }
  });

  desktop.addEventListener("mousedown", (e) => {
    if (
      !e.target.closest(".panel") &&
      !e.target.closest(".topbar-btn") &&
      !e.target.closest(".window") &&
      !e.target.closest(".dock")
    ) {
      closePanels();
    }
  });

  $("#bright")?.addEventListener("input", (e) => {
    const v = Number(e.target.value) / 100;
    $("#wallpaper").style.filter = `brightness(${0.55 + v * 0.55})`;
  });

  setInterval(tickClocks, 15000);
  bootSequence();
})();
