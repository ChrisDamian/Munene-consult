(() => {
  const PROFILE = {
    name: "Christopher Damian Munene",
    title: "IT & Information Security Professional",
    phone: "+254768698896",
    email: "cdaymian@gmail.com",
    linkedin: "https://linkedin.com/in/christopher-d-munene-116680303",
    githubPagesFallback: "https://chrisdamian.github.io/Munene-consult/",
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

  // Footer year
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toast helper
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
  // MATRIX NUMBERS RAIN (HEADER ONLY)
  // =========================================
  const canvas = document.getElementById("matrixHeaderCanvas");
  const headerEl = document.querySelector(".terminal-header");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && headerEl && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    const chars = "0101010123456789ABCDEF";
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    function resizeMatrix() {
      canvas.width = headerEl.clientWidth;
      canvas.height = headerEl.clientHeight;
      columns = Math.max(1, Math.floor(canvas.width / fontSize));
      const rows = Math.max(1, Math.floor(canvas.height / fontSize));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * rows));
    }

    resizeMatrix();
    window.addEventListener("resize", resizeMatrix);

    let lastFrame = 0;
    function drawMatrix(now) {
      if (now - lastFrame >= 55) {
        lastFrame = now;
        ctx.fillStyle = "rgba(4, 8, 14, 0.14)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
        for (let i = 0; i < drops.length; i++) {
          const text = chars[Math.floor(Math.random() * chars.length)];
          ctx.fillStyle = Math.random() > 0.92 ? "#a7f3d0" : "#22c55e";
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);

          if (drops[i] * fontSize > canvas.height && Math.random() > 0.965) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
      requestAnimationFrame(drawMatrix);
    }

    requestAnimationFrame(drawMatrix);
  }

  // =========================================
  // HEADER QR JUMP BUTTONS
  // =========================================
  ["openQrModalBtn", "headerQrBtn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", () => {
        const target = document.getElementById("qr-share");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  });

  // =========================================
  // QR CODE GENERATOR (3 MODES)
  // =========================================
  const qrContainer = document.getElementById("qrcode");
  const qrSubtitle = document.getElementById("qrSubtitle");
  const qrCaptionLabel = document.getElementById("qrCaptionLabel");
  const qrModeBtns = document.querySelectorAll(".qr-mode-btn");

  function getSharePageUrl() {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      return window.location.href.split("#")[0];
    }
    return PROFILE.githubPagesFallback;
  }

  let currentQrMode = "page";

  function renderQR(mode) {
    currentQrMode = mode;
    if (!qrContainer || typeof QRCode === "undefined") return;

    let payload = getSharePageUrl();
    let subtitle = "Scan with any phone camera to open this CV, visit LinkedIn, or save contact details.";
    let caption = "CV URL · SCAN TO OPEN";

    if (mode === "vcard") {
      payload = PROFILE.vcardText;
      subtitle = "Scan to save Christopher's phone, email & LinkedIn directly to contacts.";
      caption = "VCARD 3.0 · OFFLINE CONTACT";
    } else if (mode === "linkedin") {
      payload = PROFILE.linkedin;
      subtitle = "Scan to open Christopher's LinkedIn profile directly.";
      caption = "LINKEDIN · CHRISTOPHER MUNENE";
    }

    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
      text: payload,
      width: 196,
      height: 196,
      colorDark: "#04080e",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.M
    });

    if (qrSubtitle) qrSubtitle.textContent = subtitle;
    if (qrCaptionLabel) qrCaptionLabel.textContent = caption;
  }

  qrModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      qrModeBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderQR(btn.dataset.qrMode);
    });
  });

  renderQR("page");

  // =========================================
  // DOWNLOAD QR PNG, VCARD, BOTH & SHARE
  // =========================================
  function buildQrCanvas() {
    const canvasEl = qrContainer.querySelector("canvas");
    const imgEl = qrContainer.querySelector("img");
    const source = canvasEl || imgEl;
    if (!source) return null;

    const pad = 24;
    const out = document.createElement("canvas");
    out.width = 196 + pad * 2;
    out.height = 196 + pad * 2 + 24;
    const ctx = out.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(source, pad, pad, 196, 196);

    ctx.fillStyle = "#04080e";
    ctx.font = "bold 11px monospace";
    ctx.textAlign = "center";
    ctx.fillText("CHRISTOPHER D. MUNENE · CV", out.width / 2, out.height - 12);
    return out;
  }

  function downloadQrPng(showNotice = true) {
    const out = buildQrCanvas();
    if (!out) {
      if (showNotice) showToast("QR code is still loading.");
      return false;
    }
    const link = document.createElement("a");
    link.download = `christopher-munene-${currentQrMode}-qr.png`;
    link.href = out.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (showNotice) showToast("QR Pass PNG downloaded!");
    return true;
  }

  function downloadVcf(showNotice = true) {
    const blob = new Blob([PROFILE.vcardText], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Christopher_Damian_Munene.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (showNotice) showToast("Contact card (.vcf) downloaded!");
  }

  function downloadBoth() {
    const ok = downloadQrPng(false);
    setTimeout(() => {
      downloadVcf(false);
      showToast(ok ? "Downloaded QR PNG + vCard (.vcf)!" : "Downloaded vCard (.vcf)!");
    }, 180);
  }

  const downloadQrBtn = document.getElementById("downloadQrBtn");
  if (downloadQrBtn) downloadQrBtn.addEventListener("click", () => downloadQrPng(true));

  const saveVcfBtn = document.getElementById("saveVcfBtn");
  if (saveVcfBtn) saveVcfBtn.addEventListener("click", () => downloadVcf(true));

  const downloadBothBtn = document.getElementById("downloadBothBtn");
  if (downloadBothBtn) downloadBothBtn.addEventListener("click", downloadBoth);

  const copyLinkBtn = document.getElementById("copyLinkBtn");
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
      const target = currentQrMode === "linkedin" ? PROFILE.linkedin : getSharePageUrl();
      try {
        await navigator.clipboard.writeText(target);
        showToast("Link copied to clipboard!");
      } catch {
        showToast("Copy link from browser bar.");
      }
    });
  }

  const shareCardBtn = document.getElementById("shareCardBtn");
  if (shareCardBtn) {
    shareCardBtn.addEventListener("click", async () => {
      const shareUrl = getSharePageUrl();
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Christopher Damian Munene | CV & Portfolio",
            text: "IT & Information Security Professional — View CV & connect on LinkedIn.",
            url: shareUrl
          });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Share link copied to clipboard!");
      } catch {
        showToast("Copy link from browser bar.");
      }
    });
  }

  // =========================================
  // LIVE VISIT TRACKER
  // =========================================
  const visitCountEl = document.getElementById("visitCount");
  const visitBadgeEl = document.getElementById("visitBadge");

  async function trackVisit() {
    if (!visitCountEl || !visitBadgeEl) return;
    const isLive = window.location.protocol === "http:" || window.location.protocol === "https:";
    const sessionKey = "munene_cv_visited";
    const alreadyCounted = sessionStorage.getItem(sessionKey) === "1";
    const endpoint = (!alreadyCounted && isLive)
      ? "https://api.counterapi.dev/v1/chrisdamian-munene-consult/visits/up"
      : "https://api.counterapi.dev/v1/chrisdamian-munene-consult/visits";

    try {
      const res = await fetch(endpoint, { method: "GET" });
      if (!res.ok) throw new Error("Counter unavailable");
      const data = await res.json();
      if (typeof data.count === "number") {
        visitCountEl.textContent = data.count.toLocaleString();
        if (!alreadyCounted && isLive) sessionStorage.setItem(sessionKey, "1");
      } else {
        visitBadgeEl.style.display = "none";
      }
    } catch {
      visitBadgeEl.style.display = "none";
    }
  }

  trackVisit();
})();
