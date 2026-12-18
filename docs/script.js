(() => {
  const PROFILE = {
    vcardText: [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Munene;Christopher;Damian;;",
      "FN:Christopher Damian Munene",
      "TITLE:IT & Information Security Professional",
      "TEL;TYPE=WORK,VOICE:+254768698896",
      "EMAIL;TYPE=PREF,INTERNET:cdaymian@gmail.com",
      "ADR;TYPE=WORK:;;Nairobi;;;Kenya",
      "URL:https://linkedin.com/in/christopher-d-munene-116680303",
      "END:VCARD"
    ].join("\n")
  };

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // =========================================
  // SKELETON HANDOFF (SNAPPY BOOT TRANSITION)
  // =========================================
  const terminalBody = document.getElementById("terminalBody");
  if (terminalBody) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      terminalBody.classList.remove("is-booting");
    }, reduced ? 0 : 240);
  }

  // =========================================
  // ORIGIN-AWARE MENU
  // =========================================
  const originMenuBtn = document.getElementById("originMenuBtn");
  const originMenu = document.getElementById("originMenu");
  const copyEmailMenuBtn = document.getElementById("copyEmailMenuBtn");

  function setMenuOpen(open) {
    if (!originMenu || !originMenuBtn) return;
    originMenu.classList.toggle("is-open", open);
    originMenuBtn.setAttribute("aria-expanded", String(open));
    originMenu.setAttribute("aria-hidden", String(!open));
  }

  if (originMenuBtn && originMenu) {
    originMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenuOpen(!originMenu.classList.contains("is-open"));
    });

    originMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (e) => {
      if (!originMenu.contains(e.target) && e.target !== originMenuBtn) {
        setMenuOpen(false);
      }
    });
  }

  if (copyEmailMenuBtn) {
    copyEmailMenuBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("cdaymian@gmail.com");
        showToast("Copied cdaymian@gmail.com!");
      } catch {
        showToast("Email: cdaymian@gmail.com");
      }
      setMenuOpen(false);
    });
  }

  // =========================================
  // MULTILINGUAL I18N (EN, SW, FR, ES, AR)
  // =========================================
  const LANG_KEY = "munene_lang";
  const langMenuBtn = document.getElementById("langMenuBtn");
  const langMenu = document.getElementById("langMenu");
  const currentLangLabel = document.getElementById("currentLangLabel");
  const supportedLangs = ["en", "sw", "fr", "es", "ar", "zh", "pt"];

  function setLangMenuOpen(open) {
    if (!langMenu || !langMenuBtn) return;
    langMenu.classList.toggle("is-open", open);
    langMenuBtn.setAttribute("aria-expanded", String(open));
    langMenu.setAttribute("aria-hidden", String(!open));
  }

  function setLanguage(lang) {
    const code = supportedLangs.includes(lang) ? lang : "en";
    const dict = (window.I18N && window.I18N[code]) || (window.I18N && window.I18N.en) || {};
    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    localStorage.setItem(LANG_KEY, code);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key]) el.placeholder = dict[key];
    });

    if (currentLangLabel) currentLangLabel.textContent = code.toUpperCase();

    const cvDownloadBtn = document.getElementById("cvDownloadBtn");
    if (cvDownloadBtn) {
      const upper = code.toUpperCase();
      cvDownloadBtn.href = `assets/cv/CV_${upper}.pdf`;
      cvDownloadBtn.download = `Christopher_Damian_Munene_CV_${upper}.pdf`;
    }
  }

  if (langMenuBtn && langMenu) {
    langMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      setLangMenuOpen(!langMenu.classList.contains("is-open"));
    });

    langMenu.querySelectorAll(".lang-opt").forEach((opt) => {
      opt.addEventListener("click", () => {
        setLanguage(opt.dataset.lang);
        setLangMenuOpen(false);
        showToast(`Language: ${opt.dataset.lang.toUpperCase()}`);
      });
    });

    document.addEventListener("click", (e) => {
      if (!langMenu.contains(e.target) && e.target !== langMenuBtn) {
        setLangMenuOpen(false);
      }
    });
  }

  const browserPrefix = (navigator.language || "en").slice(0, 2).toLowerCase();
  const initialLang = localStorage.getItem(LANG_KEY) || (supportedLangs.includes(browserPrefix) ? browserPrefix : "en");
  setLanguage(initialLang);

  // =========================================
  // TOGGLE SQUASH & MAGNETIC BUTTONS
  // =========================================
  document.querySelectorAll(".squashable, .chip").forEach((el) => {
    el.addEventListener("click", () => {
      el.classList.remove("is-squashed");
      void el.offsetWidth;
      el.classList.add("is-squashed");
    });
  });

  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!isTouchDevice && !reduceMotion) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // =========================================
  // CLASSIC MATRIX NUMBERS RAIN (HEADER ONLY)
  // =========================================
  const canvas = document.getElementById("matrixHeaderCanvas");
  const headerEl = document.querySelector(".matrix-header");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && headerEl && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    const digits = "0123456789";
    const fontSize = 15;
    let columns = 0;
    let drops = [];

    function stepMatrix() {
      ctx.fillStyle = "rgba(3, 7, 11, 0.14)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `700 ${fontSize}px 'JetBrains Mono', monospace`;
      for (let i = 0; i < drops.length; i++) {
        const char = digits[Math.floor(Math.random() * digits.length)];
        const y = drops[i] * fontSize;

        ctx.fillStyle = Math.random() > 0.8 ? "#bbf7d0" : "#22c55e";
        ctx.fillText(char, i * fontSize, y);

        if (y > canvas.height && Math.random() > 0.96) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    function resizeMatrix() {
      canvas.width = headerEl.clientWidth;
      canvas.height = headerEl.clientHeight;
      columns = Math.max(1, Math.floor(canvas.width / fontSize));
      const rows = Math.max(1, Math.floor(canvas.height / fontSize));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * rows));
      for (let k = 0; k < 10; k++) stepMatrix();
    }

    resizeMatrix();
    window.addEventListener("resize", resizeMatrix);

    let lastFrame = 0;
    function drawMatrix(now) {
      if (now - lastFrame >= 48) {
        lastFrame = now;
        stepMatrix();
      }
      requestAnimationFrame(drawMatrix);
    }

    requestAnimationFrame(drawMatrix);
  }

  // =========================================
  // INTERACTIVE TERMINAL SHELL (HISTORY + TAB)
  // =========================================
  const shellForm = document.getElementById("shellForm");
  const shellInput = document.getElementById("shellInput");
  const shellOutput = document.getElementById("shellOutput");
  const chips = document.querySelectorAll(".chip");

  const COMMANDS = {
    help: { text: "Commands: whoami | summary | skills | experience | education | certs | projects | play | references | contact | clear" },
    whoami: { text: "Christopher Damian Munene — IT & Information Security Professional (Nairobi, Kenya) | BSc Information Security & Forensics" },
    summary: { text: "Opening ./summary ...", scroll: "#summary" },
    skills: { text: "Listing ./core_skills ...", scroll: "#skills" },
    experience: { text: "Opening experience.log ...", scroll: "#experience" },
    education: { text: "Opening education.txt ...", scroll: "#education" },
    certs: { text: "Listing ./certifications ...", scroll: "#certifications" },
    projects: { text: "Listing ./projects ...", scroll: "#projects" },
    play: { text: "Launching ./play_pong.sh ...", scroll: "#play" },
    references: { text: "Opening references.txt (available on request) ...", scroll: "#references" },
    contact: { text: "Scrolling to ./contact form ...", scroll: "#contact" }
  };
  const ALL_CMD_NAMES = [...Object.keys(COMMANDS), "clear"];
  const history = [];
  let histIdx = -1;

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || !shellOutput) return;
    history.push(cmd);
    histIdx = history.length;

    if (cmd === "clear") {
      shellOutput.innerHTML = `<div class="shell-welcome">Terminal cleared. Type <code>help</code> to list commands.</div>`;
      return;
    }

    const entry = document.createElement("div");
    entry.className = "shell-entry";
    const match = COMMANDS[cmd];

    if (match) {
      entry.textContent = `$ ${cmd}\n${match.text}`;
      shellOutput.appendChild(entry);
      if (match.scroll) {
        const target = document.querySelector(match.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      entry.textContent = `$ ${cmd}\nbash: ${cmd}: command not found. Type 'help'.`;
      shellOutput.appendChild(entry);
    }
    shellOutput.scrollTop = shellOutput.scrollHeight;
  }

  if (shellForm && shellInput) {
    shellForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(shellInput.value);
      shellInput.value = "";
    });

    shellInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (histIdx > 0) {
          histIdx--;
          shellInput.value = history[histIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (histIdx < history.length - 1) {
          histIdx++;
          shellInput.value = history[histIdx];
        } else {
          histIdx = history.length;
          shellInput.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const val = shellInput.value.trim().toLowerCase();
        if (!val) return;
        const found = ALL_CMD_NAMES.find((c) => c.startsWith(val));
        if (found) shellInput.value = found;
      }
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => runCommand(chip.dataset.cmd));
  });

  // =========================================
  // ACTIVE SCROLLSPY ON ./NAV PILLS
  // =========================================
  const navLinks = Array.from(document.querySelectorAll(".cmd-nav a"));
  const sections = Array.from(document.querySelectorAll(".cv-section[id]"));

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  }

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    setActiveNav(sections[0].id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // =========================================
  // SAVE CONTACT (.VCF)
  // =========================================
  const saveVcfBtn = document.getElementById("saveVcfBtn");
  if (saveVcfBtn) {
    saveVcfBtn.addEventListener("click", () => {
      const blob = new Blob([PROFILE.vcardText], { type: "text/vcard;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Christopher_Damian_Munene.vcf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Contact card (.vcf) downloaded!");
    });
  }

  // =========================================
  // DIRECT EMAIL CONTACT FORM + MAILTO FALLBACK
  // =========================================
  const contactForm = document.getElementById("contactForm");
  const sendMsgBtn = document.getElementById("sendMsgBtn");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (sendMsgBtn) sendMsgBtn.disabled = true;
      if (formStatus) {
        formStatus.classList.remove("error");
        formStatus.textContent = "[...] Transmitting message...";
      }

      const fd = new FormData(contactForm);
      const senderName = (fd.get("name") || "").toString().trim();
      const senderEmail = (fd.get("email") || "").toString().trim();
      const senderOrg = (fd.get("organization") || "").toString().trim();
      const senderMsg = (fd.get("message") || "").toString().trim();

      // Always record inquiry alert to owner logbook if consented
      logEvent("CONTACT_FORM", { note: `${senderName} (${senderEmail})` });

      if (!isLive) {
        const mailto = `mailto:cdaymian@gmail.com?subject=${encodeURIComponent("Portfolio Inquiry from " + senderName)}&body=${encodeURIComponent(`From: ${senderName} <${senderEmail}>\nOrg: ${senderOrg}\n\n${senderMsg}`)}`;
        if (formStatus) {
          formStatus.classList.add("error");
          formStatus.innerHTML = `[LOCAL] Opened via mail app — FormSubmit requires live https:// hosting. <a href="${mailto}" style="color:#4ade80;text-decoration:underline;">Click here if not opened</a>`;
        }
        window.location.href = mailto;
        if (sendMsgBtn) sendMsgBtn.disabled = false;
        return;
      }

      try {
        const res = await fetch("https://formsubmit.co/ajax/cdaymian@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: senderName,
            email: senderEmail,
            organization: senderOrg,
            message: senderMsg,
            _subject: `Terminal CV Inquiry from ${senderName}`,
            _captcha: "false"
          })
        });
        const data = await res.json();
        if (res.ok && (data.success === "true" || data.success === true)) {
          if (formStatus) formStatus.textContent = "[OK] Message transmitted to cdaymian@gmail.com!";
          contactForm.reset();
          pingMetric("contact_submit");
        } else {
          throw new Error(data.message || "FormSubmit activation or delivery issue");
        }
      } catch (err) {
        const mailto = `mailto:cdaymian@gmail.com?subject=${encodeURIComponent("Portfolio Inquiry from " + senderName)}&body=${encodeURIComponent(`From: ${senderName} <${senderEmail}>\nOrg: ${senderOrg}\n\n${senderMsg}`)}`;
        if (formStatus) {
          formStatus.classList.add("error");
          formStatus.innerHTML = `[INFO] ${err.message}. <a href="${mailto}" style="color:#4ade80;text-decoration:underline;">Send via Email App instead</a>`;
        }
      } finally {
        if (sendMsgBtn) sendMsgBtn.disabled = false;
      }
    });
  }

  // =========================================
  // TERMINAL PING PONG MINI-GAME
  // =========================================
  const pongCanvas = document.getElementById("pongCanvas");
  const pongStartBtn = document.getElementById("pongStartBtn");
  const pongResetBtn = document.getElementById("pongResetBtn");
  const pongPlayerEl = document.getElementById("pongPlayerScore");
  const pongCpuEl = document.getElementById("pongCpuScore");

  if (pongCanvas && pongStartBtn && pongResetBtn) {
    const pctx = pongCanvas.getContext("2d");
    const W = pongCanvas.width;
    const H = pongCanvas.height;
    const paddleW = 10;
    const paddleH = 64;
    let running = false;
    let rafId = null;
    let playerY = H / 2 - paddleH / 2;
    let cpuY = H / 2 - paddleH / 2;
    let playerScore = 0;
    let cpuScore = 0;
    let ball = { x: W / 2, y: H / 2, vx: 4.2, vy: 2.8, r: 6 };
    const keys = { up: false, down: false };

    function resetBall(dir = 1) {
      ball.x = W / 2;
      ball.y = H / 2;
      ball.vx = 4.2 * dir;
      ball.vy = (Math.random() > 0.5 ? 1 : -1) * (2.2 + Math.random() * 1.5);
    }

    function drawPong() {
      pctx.fillStyle = "#03070b";
      pctx.fillRect(0, 0, W, H);

      // Center dashed net
      pctx.strokeStyle = "rgba(74, 222, 128, 0.25)";
      pctx.setLineDash([6, 6]);
      pctx.beginPath();
      pctx.moveTo(W / 2, 0);
      pctx.lineTo(W / 2, H);
      pctx.stroke();
      pctx.setLineDash([]);

      // Paddles
      pctx.fillStyle = "#4ade80";
      pctx.fillRect(14, playerY, paddleW, paddleH);
      pctx.fillStyle = "#38bdf8";
      pctx.fillRect(W - 14 - paddleW, cpuY, paddleW, paddleH);

      // Ball
      pctx.fillStyle = "#bbf7d0";
      pctx.beginPath();
      pctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
      pctx.fill();
    }

    function stepPong() {
      if (keys.up) playerY -= 5.5;
      if (keys.down) playerY += 5.5;
      playerY = Math.max(0, Math.min(H - paddleH, playerY));

      // Simple CPU tracking
      const cpuCenter = cpuY + paddleH / 2;
      if (cpuCenter < ball.y - 10) cpuY += 3.5;
      else if (cpuCenter > ball.y + 10) cpuY -= 3.5;
      cpuY = Math.max(0, Math.min(H - paddleH, cpuY));

      ball.x += ball.vx;
      ball.y += ball.vy;

      if (ball.y - ball.r <= 0 || ball.y + ball.r >= H) ball.vy *= -1;

      // Left paddle hit
      if (
        ball.x - ball.r <= 14 + paddleW &&
        ball.x - ball.r >= 10 &&
        ball.y >= playerY &&
        ball.y <= playerY + paddleH
      ) {
        ball.vx = Math.abs(ball.vx) * 1.04;
        ball.vy += ((ball.y - (playerY + paddleH / 2)) / (paddleH / 2)) * 1.6;
      }

      // Right paddle hit
      if (
        ball.x + ball.r >= W - 14 - paddleW &&
        ball.x + ball.r <= W - 10 &&
        ball.y >= cpuY &&
        ball.y <= cpuY + paddleH
      ) {
        ball.vx = -Math.abs(ball.vx) * 1.04;
      }

      if (ball.x < 0) {
        cpuScore++;
        if (pongCpuEl) pongCpuEl.textContent = cpuScore;
        resetBall(1);
      } else if (ball.x > W) {
        playerScore++;
        if (pongPlayerEl) pongPlayerEl.textContent = playerScore;
        resetBall(-1);
      }

      drawPong();
      if (running) rafId = requestAnimationFrame(stepPong);
    }

    drawPong();

    pongStartBtn.addEventListener("click", () => {
      running = !running;
      pongStartBtn.innerHTML = running
        ? '<i class="fa-solid fa-pause"></i> <span>Pause</span>'
        : '<i class="fa-solid fa-play"></i> <span>Resume</span>';
      if (running) {
        if (!pongCanvas.dataset.counted) {
          pongCanvas.dataset.counted = "1";
          pingMetric("pong_plays");
          logEvent("PONG_PLAY");
        }
        rafId = requestAnimationFrame(stepPong);
      } else {
        cancelAnimationFrame(rafId);
      }
    });

    pongResetBtn.addEventListener("click", () => {
      running = false;
      cancelAnimationFrame(rafId);
      playerScore = 0;
      cpuScore = 0;
      if (pongPlayerEl) pongPlayerEl.textContent = "0";
      if (pongCpuEl) pongCpuEl.textContent = "0";
      pongStartBtn.innerHTML = '<i class="fa-solid fa-play"></i> <span>Start Game</span>';
      resetBall(1);
      drawPong();
    });

    function movePaddleToClientY(clientY) {
      const rect = pongCanvas.getBoundingClientRect();
      const relY = ((clientY - rect.top) / rect.height) * H;
      playerY = Math.max(0, Math.min(H - paddleH, relY - paddleH / 2));
      if (!running) drawPong();
    }

    pongCanvas.addEventListener("mousemove", (e) => movePaddleToClientY(e.clientY));
    pongCanvas.addEventListener("touchmove", (e) => {
      if (e.touches[0]) {
        e.preventDefault();
        movePaddleToClientY(e.touches[0].clientY);
      }
    }, { passive: false });

    window.addEventListener("keydown", (e) => {
      if (document.activeElement && ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") keys.up = true;
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") keys.down = true;
    });
    window.addEventListener("keyup", (e) => {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") keys.up = false;
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") keys.down = false;
    });
  }

  // =========================================
  // COOKIE CONSENT & CONSENT-GATED LOG BOOK ANALYTICS
  // =========================================
  const isLive = window.location.protocol === "http:" || window.location.protocol === "https:";
  const NAMESPACE = "chrisdamian-munene-cv";
  const LOG_TOPIC = "munene-cv-logbook-9f4a2c";
  const CONSENT_KEY = "munene_cookie_consent";
  const GEO_CACHE_KEY = "munene_geo_cache";

  const cookieBanner = document.getElementById("cookieBanner");
  const cookieModal = document.getElementById("cookieModal");
  const acceptCookiesBtn = document.getElementById("acceptCookiesBtn");
  const declineCookiesBtn = document.getElementById("declineCookiesBtn");
  const openCookiePolicyBtn = document.getElementById("openCookiePolicyBtn");
  const bannerPolicyBtn = document.getElementById("bannerPolicyBtn");
  const closePolicyBtn = document.getElementById("closePolicyBtn");
  const modalAcceptBtn = document.getElementById("modalAcceptBtn");
  const modalDeclineBtn = document.getElementById("modalDeclineBtn");

  function hasConsent() {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  }

  function pingMetric(metric) {
    if (!isLive || !hasConsent()) return;
    fetch(`https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${metric}`, { method: "GET" }).catch(() => {});
  }

  function detectClientInfo() {
    const ua = navigator.userAgent || "";
    const isMobile = window.innerWidth <= 780 || /Mobi|Android|iPhone/i.test(ua);
    const device = /iPad|Tablet/i.test(ua) ? "Tablet" : isMobile ? "Mobile" : "Desktop";
    let os = "Other";
    if (/Windows/i.test(ua)) os = "Windows";
    else if (/Android/i.test(ua)) os = "Android";
    else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
    else if (/Mac OS X/i.test(ua)) os = "macOS";
    else if (/Linux/i.test(ua)) os = "Linux";

    let browser = "Browser";
    if (/Edg\//i.test(ua)) browser = "Edge";
    else if (/Chrome\//i.test(ua)) browser = "Chrome";
    else if (/Firefox\//i.test(ua)) browser = "Firefox";
    else if (/Safari\//i.test(ua)) browser = "Safari";

    const rawRef = (document.referrer || "").toLowerCase();
    let ref = "Direct / QR Scan";
    if (rawRef.includes("linkedin")) ref = "LinkedIn";
    else if (rawRef.includes("github")) ref = "GitHub";
    else if (rawRef.includes("google")) ref = "Google";
    else if (rawRef) ref = rawRef.replace(/^https?:\/\//, "").split("/")[0];

    return {
      device,
      os,
      browser,
      screen: `${window.screen.width}x${window.screen.height}`,
      lang: (localStorage.getItem(LANG_KEY) || "en").toUpperCase(),
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
      ref
    };
  }

  async function getVisitorLocation() {
    const cached = sessionStorage.getItem(GEO_CACHE_KEY);
    if (cached) return cached;
    try {
      const r = await fetch("https://ipwho.is/");
      const d = await r.json();
      const loc = d && d.success !== false && d.city ? `${d.city}, ${d.country}` : "Unknown";
      sessionStorage.setItem(GEO_CACHE_KEY, loc);
      return loc;
    } catch {
      return "Unknown";
    }
  }

  async function logEvent(eventName, extra = {}) {
    if (!hasConsent()) return;
    const info = detectClientInfo();
    const location = isLive ? await getVisitorLocation() : "Local";
    const entry = {
      ts: new Date().toISOString(),
      event: eventName.toUpperCase(),
      location,
      ...info,
      ...extra
    };
    if (isLive) {
      fetch(`https://ntfy.sh/${LOG_TOPIC}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry)
      }).catch(() => {});
    }
  }

  function recordVisitMetrics() {
    if (!isLive || !hasConsent()) return;
    if (sessionStorage.getItem("munene_cv_visited") === "1") return;
    sessionStorage.setItem("munene_cv_visited", "1");

    pingMetric("visits");
    pingMetric("consent_accepted");
    const info = detectClientInfo();
    pingMetric(info.device === "Mobile" ? "mobile_visits" : "desktop_visits");
    pingMetric(info.ref === "LinkedIn" ? "linkedin_ref" : "direct_qr_visits");
    logEvent("VISIT");
  }

  function setConsent(choice) {
    localStorage.setItem(CONSENT_KEY, choice);
    if (cookieBanner) cookieBanner.hidden = true;
    if (cookieModal) cookieModal.hidden = true;
    if (choice === "accepted") {
      recordVisitMetrics();
      showToast("Analytics enabled. Thank you!");
    } else {
      showToast("Essential-only mode saved.");
    }
  }

  const savedConsent = localStorage.getItem(CONSENT_KEY);
  if (!savedConsent && cookieBanner) {
    cookieBanner.hidden = false;
  } else if (savedConsent === "accepted") {
    recordVisitMetrics();
  }

  if (acceptCookiesBtn) acceptCookiesBtn.addEventListener("click", () => setConsent("accepted"));
  if (declineCookiesBtn) declineCookiesBtn.addEventListener("click", () => setConsent("declined"));
  if (modalAcceptBtn) modalAcceptBtn.addEventListener("click", () => setConsent("accepted"));
  if (modalDeclineBtn) modalDeclineBtn.addEventListener("click", () => setConsent("declined"));

  function openPolicy() {
    if (cookieModal) cookieModal.hidden = false;
  }
  function closePolicy() {
    if (cookieModal) cookieModal.hidden = true;
  }

  if (openCookiePolicyBtn) openCookiePolicyBtn.addEventListener("click", openPolicy);
  if (bannerPolicyBtn) bannerPolicyBtn.addEventListener("click", openPolicy);
  if (closePolicyBtn) closePolicyBtn.addEventListener("click", closePolicy);
  if (cookieModal) {
    cookieModal.addEventListener("click", (e) => {
      if (e.target === cookieModal) closePolicy();
    });
  }

  document.querySelectorAll("[data-track]").forEach((el) => {
    el.addEventListener("click", () => {
      pingMetric(el.dataset.track);
      logEvent(el.dataset.track);
    });
  });
})();
