const state = {
  posts: [],
  perf: null,
  activeTopic: "All",
  search: "",
  equityChart: null,
};

function formatINR(val, withSign = false) {
  const num = Number(val || 0);
  const absStr = Math.abs(num).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (num < 0) return `-₹${absStr}`;
  if (withSign && num > 0) return `+₹${absStr}`;
  return `₹${absStr}`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function formatInlineCode(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
}

function switchTab(tabName) {
  const blogView = document.getElementById("blogView");
  const perfView = document.getElementById("performanceView");
  const btnBlog = document.getElementById("tabBtnBlog");
  const btnPerf = document.getElementById("tabBtnPerf");

  if (tabName === "performance") {
    blogView.classList.add("hidden");
    perfView.classList.remove("hidden");
    btnBlog.classList.remove("active");
    btnPerf.classList.add("active");
    if (window.location.hash !== "#performance") {
      history.replaceState(null, "", "#performance");
    }
    if (state.perf) renderPerformance(state.perf);
  } else {
    perfView.classList.add("hidden");
    blogView.classList.remove("hidden");
    btnPerf.classList.remove("active");
    btnBlog.classList.add("active");
  }
}

function renderArticlesList() {
  const stream = document.getElementById("articlesStream");
  const q = state.search.trim().toLowerCase();

  const filtered = state.posts.filter((post) => {
    const matchTopic = state.activeTopic === "All" || post.category === state.activeTopic;
    if (!matchTopic) return false;
    if (!q) return true;
    const hay = `${post.title} ${post.subtitle} ${post.category} ${JSON.stringify(post.sections)}`.toLowerCase();
    return hay.includes(q);
  });

  if (filtered.length === 0) {
    stream.innerHTML = `<p style="color:#6b6b6b;">No articles matched "${escapeHtml(state.search)}".</p>`;
    return;
  }

  stream.innerHTML = filtered
    .map(
      (post) => `
      <article class="article-card" data-slug="${escapeHtml(post.slug)}">
        <div class="article-card-row">
          <div class="article-card-main">
            <div class="article-meta">
              <span class="cat-badge">${escapeHtml(post.category)}</span>
              <span>${escapeHtml(post.publishedAt)}</span>
              <span>·</span>
              <span>${escapeHtml(post.readTime)}</span>
            </div>
            <h2>${escapeHtml(post.title)}</h2>
            <p>${escapeHtml(post.subtitle)}</p>
            <span class="read-more">Read lecture →</span>
          </div>
          ${
            post.coverImage
              ? `<div class="article-thumb"><img src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title)}" loading="lazy" /></div>`
              : ""
          }
        </div>
      </article>
    `
    )
    .join("");

  stream.querySelectorAll(".article-card").forEach((el) => {
    el.addEventListener("click", () => openArticle(el.dataset.slug));
  });
}

function openArticle(slug) {
  const post = state.posts.find((p) => p.slug === slug);
  if (!post) return;

  switchTab("blog");
  history.replaceState(null, "", `#blog/${slug}`);

  document.getElementById("blogFeedContainer").classList.add("hidden");
  const reader = document.getElementById("articleReader");
  reader.classList.remove("hidden");

  const bodyHtml = post.sections
    .map((sec) => {
      if (sec.type === "heading") return `<h2>${escapeHtml(sec.text)}</h2>`;
      if (sec.type === "paragraph") return `<p>${formatInlineCode(sec.text)}</p>`;
      if (sec.type === "callout") {
        return `
          <div class="reader-callout">
            <strong>${escapeHtml(sec.title || "Key Takeaway")}</strong>
            <p>${formatInlineCode(sec.text)}</p>
          </div>`;
      }
      if (sec.type === "diagram") {
        return `<pre class="reader-diagram">${escapeHtml(sec.text)}</pre>`;
      }
      if (sec.type === "list") {
        return `<ul>${sec.items.map((item) => `<li>${formatInlineCode(item)}</li>`).join("")}</ul>`;
      }
      if (sec.type === "image") {
        return `
          <figure class="reader-figure">
            <img src="${escapeHtml(sec.src)}" alt="${escapeHtml(sec.caption || "")}" loading="lazy" />
            ${sec.caption ? `<figcaption>${escapeHtml(sec.caption)}</figcaption>` : ""}
          </figure>`;
      }
      return "";
    })
    .join("");

  const coverHtml = post.coverImage
    ? `
      <figure class="reader-cover">
        <img src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title)}" />
        ${post.coverCaption ? `<figcaption>${escapeHtml(post.coverCaption)}</figcaption>` : ""}
      </figure>`
    : "";

  reader.innerHTML = `
    <button class="back-btn" id="backToFeedBtn">← All Articles</button>
    <div class="article-meta">
      <span class="cat-badge">${escapeHtml(post.category)}</span>
      <span>${escapeHtml(post.publishedAt)}</span>
      <span>·</span>
      <span>${escapeHtml(post.readTime)}</span>
    </div>
    <h1 class="reader-title">${escapeHtml(post.title)}</h1>
    <p class="reader-subtitle">${escapeHtml(post.subtitle)}</p>
    <div class="reader-byline">
      <span class="brand-mark">PA</span>
      <div>
        <div style="font-weight:600; font-size:14px;">PK Algodesk</div>
        <div style="font-size:12.5px; color:#6b6b6b;">Quantitative Engineering &amp; Portfolio Desk</div>
      </div>
    </div>
    ${coverHtml}
    <div class="reader-body">${bodyHtml}</div>
  `;

  document.getElementById("backToFeedBtn").addEventListener("click", closeArticle);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeArticle() {
  document.getElementById("articleReader").classList.add("hidden");
  document.getElementById("blogFeedContainer").classList.remove("hidden");
  history.replaceState(null, "", "#blog");
}

function renderPerformance(perf) {
  const net = Number(perf.total_net_pnl || 0);
  const netEl = document.getElementById("perfNetPnl");
  netEl.textContent = formatINR(net);
  netEl.className = `net-value ${net >= 0 ? "green" : "red"}`;

  const budget = Number(perf.capital_budget || 3000000);
  const roiPct = ((net / budget) * 100).toFixed(2);
  document.getElementById("perfRoiNote").textContent = `${roiPct}% on ₹30L calibrated budget`;

  const hist = perf.history || [];
  if (hist.length > 0) {
    const first = hist[hist.length - 1].pretty_date;
    const last = hist[0].pretty_date;
    document.getElementById("perfDateRange").textContent = `Window: ${first} to ${last} · ${perf.total_days_count} sessions tracked`;
  }

  document.getElementById("kpiWinRate").textContent = `${perf.win_rate ?? 0}%`;
  document.getElementById("kpiWinSplit").textContent =
    `${perf.win_days_count} Win / ${perf.loss_days_count} Loss / ${perf.flat_days_count} Flat`;

  document.getElementById("kpiStreak").textContent = `${perf.longest_streak?.days ?? 0} days`;
  document.getElementById("kpiStreakDates").textContent = perf.longest_streak?.display || "—";

  const best = perf.most_profitable_day || {};
  document.getElementById("kpiBestDay").textContent = formatINR(best.pnl || 0, true);
  document.getElementById("kpiBestDate").textContent = best.date || "—";

  const worst = perf.most_unprofitable_day || {};
  document.getElementById("kpiWorstDay").textContent = formatINR(worst.pnl || 0);
  document.getElementById("kpiWorstDate").textContent = worst.date || "—";

  const dd = perf.max_drawdown || {};
  document.getElementById("kpiMaxDd").textContent = formatINR(dd.amount || 0);
  document.getElementById("kpiMaxDdDates").textContent =
    dd.peak_date && dd.trough_date ? `${dd.peak_date} → ${dd.trough_date}` : "Peak-to-trough";

  // Telemetry
  const lat = perf.latency_telemetry || {};
  document.getElementById("teleTotalOrders").textContent = Number(lat.total_orders || 0).toLocaleString("en-IN");
  document.getElementById("teleAvgLatency").textContent = lat.avg_latency_ms ? `${lat.avg_latency_ms} ms` : "—";
  document.getElementById("teleFastOrders").textContent = lat.fast_orders_pct !== undefined ? `${lat.fast_orders_pct}%` : "—";
  document.getElementById("teleSuccessRate").textContent = lat.success_rate_pct !== undefined ? `${lat.success_rate_pct}%` : "—";

  // Equity Chart (chronological ascending)
  const asc = [...hist].reverse();
  document.getElementById("equityCountTag").textContent = `${asc.length} Sessions`;
  const ctx = document.getElementById("equityChart").getContext("2d");
  if (state.equityChart) state.equityChart.destroy();
  state.equityChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: asc.map((h) => h.pretty_date),
      datasets: [
        {
          label: "Cumulative Realized P&L (₹)",
          data: asc.map((h) => h.cumulative),
          borderColor: "#1a8917",
          backgroundColor: "rgba(26, 137, 23, 0.10)",
          borderWidth: 2.5,
          tension: 0.25,
          fill: true,
          pointRadius: 3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { maxTicksLimit: 7, font: { size: 11 } } },
        y: {
          ticks: {
            font: { size: 11 },
            callback: (v) => `₹${(v / 100000).toFixed(1)}L`,
          },
        },
      },
    },
  });

  // Heatmap
  const hmEl = document.getElementById("heatmapContainer");
  const months = perf.heatmap_matrix || [];
  hmEl.innerHTML = months
    .map(
      (m) => `
      <div class="hm-month">
        <div class="hm-month-name">${escapeHtml(m.name)}</div>
        <div class="hm-grid">
          ${m.days
            .map((d) => {
              const title = `${d.display_date}: ${formatINR(d.pnl, true)}`;
              return `<div class="hm-cell ${escapeHtml(d.status)}" title="${escapeHtml(title)}"></div>`;
            })
            .join("")}
        </div>
      </div>`
    )
    .join("");

  // Table
  const tbody = document.getElementById("pnlTableBody");
  tbody.innerHTML = hist
    .map(
      (row) => `
      <tr>
        <td class="mono">${escapeHtml(row.pretty_date)}</td>
        <td class="mono ${row.pnl > 0 ? "green" : row.pnl < 0 ? "red" : ""}" style="font-weight:600;">
          ${formatINR(row.pnl, true)}
        </td>
        <td class="mono">${formatINR(row.cumulative)}</td>
        <td class="mono">${row.trades_count}</td>
        <td><span class="status-badge ${escapeHtml(row.status)}">${escapeHtml(row.status)}</span></td>
      </tr>`
    )
    .join("");
}

async function init() {
  try {
    const [postsRes, perfRes] = await Promise.all([
      fetch("data/posts.json"),
      fetch("data/performance.json"),
    ]);

    const postsData = await postsRes.json();
    state.posts = postsData.posts || [];
    renderArticlesList();

    const perfData = await perfRes.json();
    state.perf = perfData;

    document.getElementById("syncText").textContent = perfData.exported_at_display
      ? `Last update: ${perfData.exported_at_display}`
      : "Last update: —";

    document.getElementById("sidebarNetPnl").textContent = formatINR(perfData.total_net_pnl);
    document.getElementById("sidebarWinRate").textContent = `${perfData.win_rate}% · ${perfData.longest_streak?.days || 0}d streak`;
    document.getElementById("sidebarOrders").textContent = Number(
      perfData.latency_telemetry?.total_orders || 0
    ).toLocaleString("en-IN");

    // Hash routing
    const h = window.location.hash;
    if (h === "#performance") {
      switchTab("performance");
    } else if (h.startsWith("#blog/")) {
      openArticle(h.replace("#blog/", ""));
    }
  } catch (err) {
    console.error("Failed loading site data:", err);
    document.getElementById("syncText").textContent = "Snapshot Error";
  }

  // Event listeners
  document.getElementById("tabBtnBlog").addEventListener("click", () => {
    closeArticle();
    switchTab("blog");
  });
  document.getElementById("tabBtnPerf").addEventListener("click", () => switchTab("performance"));
  document.getElementById("openPerfFromHero").addEventListener("click", () => switchTab("performance"));
  document.getElementById("sidebarPerfBtn").addEventListener("click", () => switchTab("performance"));
  document.getElementById("brandLink").addEventListener("click", (e) => {
    e.preventDefault();
    closeArticle();
    switchTab("blog");
  });

  document.getElementById("toggleVideoBtn").addEventListener("click", () => {
    const card = document.getElementById("heroVideoCard");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    const vid = card.querySelector("video");
    if (vid) vid.play().catch(() => {});
  });

  document.getElementById("topicPills").addEventListener("click", (e) => {
    if (!e.target.classList.contains("pill")) return;
    document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    e.target.classList.add("active");
    state.activeTopic = e.target.dataset.topic;
    renderArticlesList();
  });

  document.getElementById("blogSearch").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderArticlesList();
  });
}

init();
