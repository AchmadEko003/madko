(function () {
  var USERS = "vela-users";
  var SESSION = "vela-session";

  function readUsers() {
    try {
      var raw = localStorage.getItem(USERS);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (err) {
      return [];
    }
  }

  function writeUsers(list) {
    localStorage.setItem(USERS, JSON.stringify(list));
  }

  function hash(text) {
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map
          .call(new Uint8Array(buf), function (byte) {
            return byte.toString(16).padStart(2, "0");
          })
          .join("");
      });
    }
    return Promise.resolve("plain:" + text);
  }

  function session() {
    try {
      var raw = localStorage.getItem(SESSION) || sessionStorage.getItem(SESSION);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || typeof data.email !== "string" || typeof data.name !== "string") return null;
      return data;
    } catch (err) {
      return null;
    }
  }

  function setSession(user, remember) {
    var payload = JSON.stringify({ name: user.name, email: user.email });
    localStorage.removeItem(SESSION);
    sessionStorage.removeItem(SESSION);
    (remember ? localStorage : sessionStorage).setItem(SESSION, payload);
  }

  function clearSession() {
    localStorage.removeItem(SESSION);
    sessionStorage.removeItem(SESSION);
  }

  function emailOk(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function paint() {
    var user = session();
    var masuk = document.getElementById("open-masuk");
    var start = document.getElementById("start-account");
    var who = document.getElementById("who");
    var logout = document.getElementById("logout");
    var menuMasuk = document.getElementById("menu-masuk");
    var menuDaftar = document.getElementById("menu-daftar");
    var menuLogout = document.getElementById("menu-logout");
    if (masuk) masuk.hidden = !!user;
    if (start) start.hidden = !!user;
    if (who) {
      who.hidden = !user;
      who.textContent = user ? user.name : "";
    }
    if (logout) logout.hidden = !user;
    if (menuMasuk) menuMasuk.hidden = !!user;
    if (menuDaftar) menuDaftar.hidden = !!user;
    if (menuLogout) menuLogout.hidden = !user;
    var here = document.getElementById("session-here");
    if (here) {
      here.hidden = !user;
      here.textContent = user ? "Sedang masuk sebagai " + user.name + "." : "";
    }
  }

  function bindLogout(id) {
    var button = document.getElementById(id);
    if (!button) return;
    button.addEventListener("click", function () {
      clearSession();
      location.href = "index.html";
    });
  }

  function bindPasswordToggles(root) {
    root.querySelectorAll("[data-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        var input = document.getElementById(button.getAttribute("data-toggle"));
        if (!input) return;
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        button.textContent = show ? "Tutup" : "Lihat";
        button.setAttribute("aria-label", show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
      });
    });
  }

  function setBusy(form, busy) {
    var button = form.querySelector("[type=submit]");
    if (!button) return;
    button.disabled = busy;
    button.setAttribute("aria-busy", busy ? "true" : "false");
  }

  var login = document.getElementById("login-form");
  if (login) {
    var loginError = document.getElementById("login-error");
    bindPasswordToggles(login);
    login.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = document.getElementById("login-email").value.trim().toLowerCase();
      var password = document.getElementById("login-password").value;
      var remember = login.remember.checked;
      loginError.textContent = "";
      if (!emailOk(email) || password.length < 8) {
        loginError.textContent = "Periksa email dan kata sandi (minimal 8 karakter).";
        return;
      }
      setBusy(login, true);
      hash(password)
        .then(function (digest) {
          var user = readUsers().filter(function (item) {
            return item.email === email && item.pass === digest;
          })[0];
          if (!user) {
            loginError.textContent = "Email atau kata sandi tidak cocok.";
            return;
          }
          setSession(user, remember);
          location.href = "index.html";
        })
        .catch(function () {
          loginError.textContent = "Tidak bisa memeriksa kata sandi di browser ini.";
        })
        .then(function () {
          setBusy(login, false);
        });
    });
  }

  var register = document.getElementById("register-form");
  if (register) {
    var registerError = document.getElementById("register-error");
    bindPasswordToggles(register);
    register.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("register-name").value.trim().replace(/\s+/g, " ");
      var email = document.getElementById("register-email").value.trim().toLowerCase();
      var password = document.getElementById("register-password").value;
      var confirm = document.getElementById("register-confirm").value;
      registerError.textContent = "";
      if (name.length < 2) {
        registerError.textContent = "Nama minimal 2 karakter.";
        return;
      }
      if (!emailOk(email)) {
        registerError.textContent = "Masukkan email yang valid.";
        return;
      }
      if (password.length < 8) {
        registerError.textContent = "Kata sandi minimal 8 karakter.";
        return;
      }
      if (password !== confirm) {
        registerError.textContent = "Ulangan kata sandi tidak sama.";
        return;
      }
      if (readUsers().some(function (item) { return item.email === email; })) {
        registerError.textContent = "Email ini sudah terdaftar di perangkat ini.";
        return;
      }
      setBusy(register, true);
      hash(password)
        .then(function (digest) {
          var users = readUsers();
          var user = { name: name, email: email, pass: digest };
          users.push(user);
          writeUsers(users);
          setSession(user, true);
          location.href = "index.html";
        })
        .catch(function () {
          registerError.textContent = "Tidak bisa menyimpan akun di browser ini.";
        })
        .then(function () {
          setBusy(register, false);
        });
    });
  }

  bindLogout("logout");
  bindLogout("menu-logout");
  paint();
})();
