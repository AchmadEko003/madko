(function () {
  var header = document.querySelector(".site-header");
  var menuBtn = document.getElementById("menu-btn");
  var menu = document.getElementById("menu");
  var list = document.getElementById("product-list");
  var stageLabel = document.getElementById("stage-label");
  var bill = document.getElementById("bill");
  var masuk = document.getElementById("masuk");
  var names = {
    mail: "Vela Mail",
    calendar: "Vela Calendar",
    meet: "Vela Meet",
    drive: "Vela Drive",
    docs: "Vela Docs",
    sheets: "Vela Sheets",
    keys: "Vela Keys",
    lock: "Vela Lock",
    tunnel: "Vela Tunnel",
    mind: "Vela Mind",
  };

  function onScroll() {
    header.classList.toggle("is-stuck", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menu.classList.toggle("open", open);
    menu.inert = !open;
  }

  menuBtn.addEventListener("click", function () {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  var active = "mail";
  var group = "Semua";

  function visibleProducts() {
    return Array.prototype.filter.call(list.querySelectorAll("[data-product]"), function (button) {
      return group === "Semua" || button.getAttribute("data-group") === group;
    });
  }

  function renderProducts() {
    var buttons = list.querySelectorAll("[data-product]");
    var shown = visibleProducts();
    if (!shown.some(function (button) { return button.getAttribute("data-product") === active; })) {
      active = shown.length ? shown[0].getAttribute("data-product") : active;
    }
    buttons.forEach(function (button) {
      var id = button.getAttribute("data-product");
      var show = group === "Semua" || button.getAttribute("data-group") === group;
      button.hidden = !show;
      var on = id === active;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-selected", on ? "true" : "false");
      button.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll("[data-mock]").forEach(function (panel) {
      panel.classList.toggle("is-on", panel.getAttribute("data-mock") === active);
    });
    stageLabel.textContent = names[active] || "Vela";
    var detailLink = document.getElementById("detail-link");
    if (detailLink) detailLink.href = "produk.html#" + active;
  }

  document.querySelectorAll("[data-filter]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      group = chip.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === chip ? "true" : "false");
      });
      renderProducts();
    });
  });

  list.addEventListener("click", function (event) {
    var button = event.target.closest("[data-product]");
    if (!button || button.hidden) return;
    active = button.getAttribute("data-product");
    renderProducts();
  });

  document.querySelectorAll("[data-jump]").forEach(function (band) {
    band.addEventListener("click", function () {
      var next = band.getAttribute("data-jump");
      var chip = document.querySelector('[data-filter="' + next + '"]');
      if (chip) chip.click();
      var target = document.getElementById("produk");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  var storeKey = "vela-constellation";
  var picked = ["mail", "drive", "keys"];

  function readStore() {
    try {
      var raw = localStorage.getItem(storeKey);
      if (!raw) return;
      var ids = JSON.parse(raw);
      if (!Array.isArray(ids)) return;
      var valid = ids.filter(function (id) { return typeof id === "string" && names[id]; });
      picked = valid;
    } catch (err) {
      /* simpanan rusak diabaikan */
    }
  }

  function writeStore() {
    try {
      localStorage.setItem(storeKey, JSON.stringify(picked));
    } catch (err) {
      /* penyimpanan mati: tetap jalan tanpa simpan */
    }
  }

  function renderPicks() {
    document.querySelectorAll("[data-pick]").forEach(function (button) {
      var on = picked.indexOf(button.getAttribute("data-pick")) !== -1;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll("[data-row]").forEach(function (row) {
      row.classList.toggle("on", picked.indexOf(row.getAttribute("data-row")) !== -1);
    });
    var count = document.getElementById("pick-count");
    var empty = document.getElementById("empty-note");
    var n = picked.length;
    count.textContent = n === 0 ? "Belum ada aplikasi" : n === 1 ? "1 aplikasi dalam satu akun" : n + " aplikasi dalam satu akun";
    empty.hidden = n !== 0;
  }

  readStore();
  renderPicks();

  document.getElementById("picks").addEventListener("click", function (event) {
    var button = event.target.closest("[data-pick]");
    if (!button) return;
    var id = button.getAttribute("data-pick");
    var index = picked.indexOf(id);
    if (index === -1) picked.push(id);
    else picked.splice(index, 1);
    writeStore();
    renderPicks();
  });

  function setCycle(cycle) {
    var yearly = cycle !== "month";
    bill.classList.toggle("is-month", !yearly);
    bill.querySelectorAll("[data-cycle]").forEach(function (button) {
      button.setAttribute("aria-checked", button.getAttribute("data-cycle") === cycle ? "true" : "false");
    });
    document.querySelectorAll(".amount, .plan .note").forEach(function (node) {
      var value = node.getAttribute(yearly ? "data-year" : "data-month");
      if (value !== null) node.textContent = value;
    });
  }

  bill.addEventListener("click", function (event) {
    var button = event.target.closest("[data-cycle]");
    if (!button) return;
    setCycle(button.getAttribute("data-cycle"));
  });

  var masukCopy = document.getElementById("masuk-copy");
  var defaultCopy = masukCopy.textContent;

  function openMasuk(copy) {
    masukCopy.textContent = copy || defaultCopy;
    masuk.showModal();
  }

  document.querySelectorAll(".faq-item > button").forEach(function (button) {
    button.addEventListener("click", function () {
      var panel = document.getElementById(button.getAttribute("aria-controls"));
      var open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) panel.classList.toggle("open", !open);
    });
  });

  document.getElementById("open-bisnis").addEventListener("click", function () {
    openMasuk("Paket Bisnis masih di peta. Daftar dulu untuk menyimpan namamu di perangkat ini.");
  });
  document.getElementById("masuk-close").addEventListener("click", function () {
    masuk.close();
  });
  document.getElementById("masuk-go").addEventListener("click", function () {
    masuk.close();
  });

  renderProducts();
})();
