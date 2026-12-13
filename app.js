const icons = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 10h14v9H5z"/><path d="M3 10h18M8 10V7a4 4 0 0 1 8 0v3M9 4.5h6"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v10h16V10M3 5h18l-2 5a3 3 0 0 1-5 0 3 3 0 0 1-4 0 3 3 0 0 1-5 0L3 5Z"/><path d="M9 20v-5h6v5"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16v16H4zM4 13h4l2 3h4l2-3h4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  catering: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 8v4M9 8h6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m3 11 9-8 9 8v10h-6v-6H9v6H3z"/></svg>',
  orders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h14a2 2 0 0 1 2 2v11H4a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h12"/><path d="M15 11h6v4h-6a2 2 0 0 1 0-4Z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m20 13-7 7L3 10V3h7l10 10Z"/><circle cx="7.5" cy="7.5" r="1"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1.2.8-1.2 1.7M12 17h.01"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19 13.5v-3l-2-.6-.7-1.7 1-1.9-2.1-2.1-1.9 1-1.7-.7L11 2H8l-.6 2.5-1.7.7-1.9-1-2.1 2.1 1 1.9L2 9.9v3l2.5.6.7 1.7-1 1.9 2.1 2.1 1.9-1 1.7.7.6 2.5h3l.6-2.5 1.7-.7 1.9 1 2.1-2.1-1-1.9.7-1.7z"/></svg>',
  chevron: '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
  arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v15M7 13l5 5 5-5"/><path d="M5 21h14"/></svg>',
};

const orders = [
  {
    id: "DS-2406",
    customer: "Meja 08",
    time: "Baru saja",
    service: "Dine In",
    status: "Pesanan baru",
    items: "2× Chicken Katsu<br>1× Es Teh Manis",
    total: "Rp39.000",
  },
  {
    id: "DS-2405",
    customer: "Nadia Putri",
    time: "3 menit lalu",
    service: "D-Go",
    status: "Sedang dimasak",
    items: "1× Rice Bowl Mantap<br>1× Nasi Merah",
    total: "Rp32.000",
  },
  {
    id: "DS-2404",
    customer: "Raka Wijaya",
    time: "8 menit lalu",
    service: "Take Away",
    status: "Siap diambil",
    items: "2× Nasi Padang Jawa",
    total: "Rp50.000",
  },
  {
    id: "DS-2398",
    customer: "PT Solusi Bersama",
    time: "Besok, 11.30",
    service: "Catering",
    status: "Terjadwal",
    items: "20× Paket Makan Siang<br>Catatan: antar sebelum 11.30",
    total: "Rp620.000",
  },
  {
    id: "DS-2392",
    customer: "Nadine & Co.",
    time: "14 Des, 18.00",
    service: "Event",
    status: "Terjadwal",
    items: "35× Paket Event Premium",
    total: "Rp1.575.000",
  },
];

const state = {
  loggedIn: false,
  authMode: "login",
  tab: "home",
  filter: "Semua",
  storeOpen: true,
  period: "Bulan",
};

const app = document.querySelector("#app");

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function loginScreen() {
  const isLogin = state.authMode === "login";
  return `
    <main class="app-shell">
      <section class="screen login-screen">
        <div class="brand">
          <div class="brand-mark">${icons.logo}</div>
          <div class="brand-name">Mitra <span>Dapur Serpong</span></div>
        </div>
        <div class="login-visual">
          <div class="login-visual-content">
            <p class="eyebrow">Tumbuh bersama</p>
            <h1>Satu aplikasi, kendali penuh restoranmu.</h1>
            <p>Kelola pesanan, menu, pelanggan, dan pendapatan dalam satu tempat.</p>
          </div>
        </div>
        <div class="auth-tabs">
          <button class="auth-tab ${isLogin ? "active" : ""}" data-auth="login">Masuk</button>
          <button class="auth-tab ${!isLogin ? "active" : ""}" data-auth="register">Daftar Mitra</button>
        </div>
        <form class="auth-form" id="auth-form">
          ${!isLogin ? `
            <div class="field">
              <label>Nama restoran</label>
              <div class="input-wrap">${icons.store}<input value="Pondok Makan 14" aria-label="Nama restoran"></div>
            </div>
          ` : ""}
          <div class="field">
            <label>Email pemilik</label>
            <div class="input-wrap">${icons.mail}<input type="email" value="mitra@pondokmakan14.id" aria-label="Email pemilik"></div>
          </div>
          <div class="field">
            <label>Kata sandi</label>
            <div class="input-wrap">${icons.lock}<input type="password" value="dapurserpong" aria-label="Kata sandi"></div>
          </div>
          ${isLogin ? `<div class="auth-note"><span>Ingat saya</span><a href="#" data-action="forgot">Lupa kata sandi?</a></div>` : ""}
          <button class="primary-btn" type="submit">${isLogin ? "Masuk ke Dashboard" : "Mulai Jadi Mitra"}</button>
        </form>
        <p class="demo-note">${isLogin ? "Akun demo sudah terisi. Tekan tombol masuk untuk melihat prototipe." : "Pendaftaran tidak dipungut biaya. Tim kami akan menghubungi Anda untuk verifikasi."}</p>
      </section>
    </main>
  `;
}

function topbar() {
  return `
    <header class="topbar">
      <div class="merchant">
        <div class="avatar">PM</div>
        <div><small>Mitra aktif</small><strong>Pondok Makan 14</strong></div>
      </div>
      <button class="icon-button notification-dot" data-action="notification" aria-label="Notifikasi">${icons.bell}</button>
    </header>
  `;
}

function orderCard(order, compact = false) {
  const badgeClass =
    order.status === "Siap diambil" ? "green" :
    order.status === "Terjadwal" ? "blue" :
    order.status === "Sedang dimasak" ? "gray" : "";
  return `
    <article class="order-card">
      <div class="order-top">
        <div>
          <div class="order-id">#${order.id} · ${order.customer}</div>
          <div class="order-meta">${order.time} · ${order.service}</div>
        </div>
        <span class="badge ${badgeClass}">${order.status}</span>
      </div>
      <div class="order-detail">
        <div class="order-menu">${order.items}</div>
        <div class="order-total">${order.total}</div>
      </div>
      ${compact ? "" : `
        <div class="order-actions">
          <button class="secondary-btn" data-action="detail" data-order="${order.id}">Lihat detail</button>
          <button class="small-primary" data-action="process" data-order="${order.id}">
            ${order.status === "Pesanan baru" ? "Terima pesanan" : order.status === "Siap diambil" ? "Selesaikan" : "Perbarui status"}
          </button>
        </div>
      `}
    </article>
  `;
}

function homePage() {
  return `
    ${topbar()}
    <div class="page-content">
      <div class="greeting">
        <h1>Selamat pagi, Pak Budi</h1>
        <p>Restoranmu punya 3 pesanan yang perlu ditangani.</p>
      </div>
      <div class="store-status">
        <div class="status-copy">
          <div class="status-icon">${icons.store}</div>
          <div><strong>Restoran ${state.storeOpen ? "buka" : "tutup"}</strong><small>${state.storeOpen ? "Menerima semua layanan" : "Pesanan baru dijeda"}</small></div>
        </div>
        <button class="switch ${state.storeOpen ? "on" : ""}" data-action="toggle-store" aria-label="Ubah status restoran"></button>
      </div>
      <div class="summary-grid">
        <div class="summary-card"><div class="summary-icon">${icons.inbox}</div><div class="summary-number">3</div><p>Pesanan masuk</p></div>
        <div class="summary-card"><div class="summary-icon green">${icons.clock}</div><div class="summary-number">5</div><p>Sedang berjalan</p></div>
        <div class="summary-card"><div class="summary-icon blue">${icons.calendar}</div><div class="summary-number">4</div><p>Pesanan terjadwal</p></div>
        <div class="summary-card"><div class="summary-icon purple">${icons.catering}</div><div class="summary-number">2</div><p>Pesanan catering</p></div>
      </div>
      <div class="section-head"><h2>Butuh tindakan</h2><button class="text-button" data-tab="orders">Lihat semua</button></div>
      ${orderCard(orders[0])}
      ${orderCard(orders[1], true)}
      <div class="insight-card">
        <div class="insight-card-content">
          <p class="eyebrow">Peluang minggu ini</p>
          <h3>Chicken Katsu naik 24%</h3>
          <p>Jadikan menu unggulan dan aktifkan promo makan siang untuk mendorong penjualan.</p>
          <button class="light-btn" data-action="promo">Buat promo</button>
        </div>
      </div>
    </div>
  `;
}

function ordersPage() {
  const services = ["Semua", "Dine In", "Take Away", "D-Go", "Event", "Catering"];
  const filtered = state.filter === "Semua" ? orders : orders.filter((order) => order.service === state.filter);
  return `
    ${topbar()}
    <div class="page-content">
      <h1 class="page-title">Pesanan</h1>
      <p class="page-subtitle">Pantau pesanan aktif dan terjadwal dari semua layanan.</p>
      <div class="filter-row">
        ${services.map((service) => `<button class="filter-chip ${state.filter === service ? "active" : ""}" data-filter="${service}">${service}</button>`).join("")}
      </div>
      <div class="date-label">${state.filter === "Semua" ? "Hari ini" : state.filter}</div>
      ${filtered.length ? filtered.map((order) => orderCard(order)).join("") : `<div class="empty-state">Belum ada pesanan untuk kategori ini.</div>`}
      <button class="primary-btn" data-action="history">Lihat riwayat pesanan</button>
    </div>
  `;
}

function financePage() {
  const heights = [38, 62, 49, 85, 68, 104, 78];
  return `
    ${topbar()}
    <div class="page-content">
      <h1 class="page-title">Keuangan</h1>
      <p class="page-subtitle">Arus pendapatan Pondok Makan 14, transparan setiap saat.</p>
      <div class="finance-hero">
        <small>Saldo tersedia</small>
        <div class="balance">Rp8.420.500</div>
        <button class="withdraw-btn" data-action="withdraw">Tarik saldo</button>
      </div>
      <div class="period-picker">
        ${["Hari", "Bulan", "Tahun", "Lifetime"].map((period) => `<button class="${state.period === period ? "active" : ""}" data-period="${period}">${period}</button>`).join("")}
      </div>
      <div class="metric-strip">
        <div class="metric-card"><small>Total penjualan</small><strong>Rp24,8 jt</strong><span class="trend">+18,4% dari bulan lalu</span></div>
        <div class="metric-card"><small>Pendapatan bersih</small><strong>Rp20,9 jt</strong><span class="trend">+15,2% dari bulan lalu</span></div>
        <div class="metric-card"><small>Potongan platform</small><strong>Rp2,48 jt</strong><span class="trend">10% dari penjualan</span></div>
        <div class="metric-card"><small>Pesanan selesai</small><strong>486</strong><span class="trend">98,2% sukses</span></div>
      </div>
      <div class="chart-card">
        <div class="chart-head"><div><h3>Analisis pendapatan</h3><small>9–15 Desember 2026</small></div><span class="badge green">+18,4%</span></div>
        <div class="bar-chart">
          ${heights.map((height, index) => `<div class="bar-group"><div class="bar" style="height:${height}px"></div><span>${["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"][index]}</span></div>`).join("")}
        </div>
      </div>
      <div class="section-head"><h2>Transaksi terakhir</h2><button class="text-button" data-action="history">Lihat semua</button></div>
      <div class="finance-list">
        ${[
          ["Pendapatan #DS-2389", "Hari ini, 08.42", "+Rp42.000"],
          ["Pendapatan #DS-2388", "Hari ini, 08.17", "+Rp68.500"],
          ["Penarikan saldo", "Kemarin, 16.20", "-Rp2.000.000"],
        ].map((item, index) => `
          <div class="transaction">
            <div class="transaction-icon">${index === 2 ? icons.arrowDown : icons.wallet}</div>
            <div class="transaction-copy"><strong>${item[0]}</strong><small>${item[1]}</small></div>
            <div class="transaction-amount" style="${index === 2 ? "color:#6f6a66" : ""}">${item[2]}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function profilePage() {
  const menus = [
    [icons.menu, "Atur menu & harga", "24 menu aktif · 2 menu habis"],
    [icons.chart, "Performa restoran", "Rating, ulasan, dan menu terlaris"],
    [icons.tag, "Promo & iklan", "2 promo aktif"],
    [icons.settings, "Pengaturan restoran", "Jam buka, layanan, dan staf"],
    [icons.help, "Pusat bantuan", "Panduan mitra dan hubungi kami"],
  ];
  return `
    ${topbar()}
    <div class="page-content">
      <h1 class="page-title">Profil Mitra</h1>
      <p class="page-subtitle">Kelola identitas dan pertumbuhan restoranmu.</p>
      <div class="profile-hero">
        <div class="avatar">PM</div>
        <div><h2>Pondok Makan 14</h2><p>Scientia Square, Gading Serpong</p><span class="verified">Mitra terverifikasi</span></div>
      </div>
      <div class="rating-card">
        <div class="rating-score"><strong>4.9</strong><span>★★★★★</span><br><small>1.284 ulasan</small></div>
        <div class="rating-insight"><strong>Disukai pelanggan</strong><p>96% pelanggan merekomendasikan restoranmu. Pertahankan waktu respons cepat.</p></div>
      </div>
      <div class="section-head"><h2>Kelola restoran</h2></div>
      <div class="menu-list">
        ${menus.map((menu) => `
          <button class="menu-item" data-action="menu-item" data-label="${menu[1]}">
            <span class="menu-icon">${menu[0]}</span>
            <span class="menu-copy"><strong>${menu[1]}</strong><small>${menu[2]}</small></span>
            ${icons.chevron}
          </button>
        `).join("")}
      </div>
      <div class="section-head"><h2>Menu terlaris bulan ini</h2></div>
      <div class="order-card">
        <div class="order-top"><div><div class="order-id">Chicken Katsu</div><div class="order-meta">186 porsi terjual</div></div><span class="badge green">+24%</span></div>
        <div class="order-detail"><div class="order-menu">Kontribusi ke omzet</div><div class="order-total">Rp4,65 jt</div></div>
      </div>
      <button class="secondary-btn" style="width:100%; margin-top:2px" data-action="logout">Keluar dari akun</button>
    </div>
  `;
}

function bottomNav() {
  const navs = [
    ["home", icons.home, "Beranda"],
    ["orders", icons.orders, "Pesanan"],
    ["finance", icons.wallet, "Keuangan"],
    ["profile", icons.user, "Profil"],
  ];
  return `
    <nav class="bottom-nav" aria-label="Navigasi utama">
      ${navs.map(([tab, icon, label]) => `<button class="nav-item ${state.tab === tab ? "active" : ""}" data-tab="${tab}">${icon}<span>${label}</span></button>`).join("")}
    </nav>
  `;
}

function dashboard() {
  const pages = {
    home: homePage,
    orders: ordersPage,
    finance: financePage,
    profile: profilePage,
  };
  return `<main class="app-shell"><section class="screen main-screen">${pages[state.tab]()}${bottomNav()}</section></main>`;
}

function render() {
  app.innerHTML = state.loggedIn ? dashboard() : loginScreen();
}

app.addEventListener("click", (event) => {
  const auth = event.target.closest("[data-auth]");
  if (auth) {
    state.authMode = auth.dataset.auth;
    render();
    return;
  }

  const nav = event.target.closest("[data-tab]");
  if (nav) {
    state.tab = nav.dataset.tab;
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
    return;
  }

  const filter = event.target.closest("[data-filter]");
  if (filter) {
    state.filter = filter.dataset.filter;
    render();
    return;
  }

  const period = event.target.closest("[data-period]");
  if (period) {
    state.period = period.dataset.period;
    render();
    showToast(`Data periode ${state.period.toLowerCase()} ditampilkan`);
    return;
  }

  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;
  const action = actionElement.dataset.action;
  const messages = {
    notification: "Tidak ada notifikasi baru",
    forgot: "Tautan pemulihan akun siap dikirim",
    detail: `Detail pesanan #${actionElement.dataset.order} dibuka`,
    process: `Status pesanan #${actionElement.dataset.order} berhasil diperbarui`,
    promo: "Fitur pembuatan promo dibuka",
    history: "Riwayat transaksi lengkap dibuka",
    withdraw: "Form penarikan saldo dibuka",
    "menu-item": `${actionElement.dataset.label} dibuka`,
  };

  if (action === "toggle-store") {
    state.storeOpen = !state.storeOpen;
    render();
    showToast(state.storeOpen ? "Restoran kembali menerima pesanan" : "Restoran dijeda sementara");
  } else if (action === "logout") {
    state.loggedIn = false;
    state.tab = "home";
    render();
  } else {
    showToast(messages[action] || "Fitur siap dikembangkan");
  }
});

app.addEventListener("submit", (event) => {
  if (event.target.id !== "auth-form") return;
  event.preventDefault();
  state.loggedIn = true;
  render();
  showToast("Selamat datang di Mitra Dapur Serpong");
});

render();
