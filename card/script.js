(() => {
  const PROFILE = {
    name: "Christopher Damian Munene",
    org: "MCD Cloud Infrastructure",
    title: "Principal Cloud & Security Architect",
    phone: "+254768698896",
    email: "cdaymian@gmail.com",
    linkedin: "https://linkedin.com/in/christopher-d-munene-116680303",
    githubPagesFallback: "https://chrisdamian.github.io/Munene-consult/",
    vcardText: [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Munene;Christopher;Damian;;",
      "FN:Christopher Damian Munene",
      "ORG:MCD Cloud Infrastructure",
      "TITLE:Principal Cloud & Security Architect",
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
  // 3D FLIP & MOUSE TILT
  // =========================================
  const cardWrapper = document.getElementById("cardWrapper");
  const cardInner = document.getElementById("cardInner");
  let isFlipped = false;

  function setFlipped(flipped) {
    isFlipped = flipped;
    cardInner.classList.toggle("is-flipped", isFlipped);
    if (isFlipped) {
      cardWrapper.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  }

  ["flipToQrBtn", "flipToQrBtn2", "connectFlipQrBtn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", () => {
        setFlipped(true);
        if (window.innerWidth <= 980) {
          cardWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }
  });

  const quickQrBtn = document.getElementById("quickQrBtn");
  if (quickQrBtn) {
    quickQrBtn.addEventListener("click", () => {
      setFlipped(!isFlipped);
      if (window.innerWidth <= 980) {
        cardWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  const flipToFrontBtn = document.getElementById("flipToFrontBtn");
  if (flipToFrontBtn) {
    flipToFrontBtn.addEventListener("click", () => setFlipped(false));
  }

  // Subtle 3D tilt only on desktop & when showing front
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  if (!prefersReducedMotion && !isTouch && cardWrapper) {
    cardWrapper.addEventListener("mousemove", (e) => {
      if (isFlipped) return;
      const rect = cardWrapper.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 10;
      const rotateX = (0.5 - y) * 10;

      cardWrapper.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      cardWrapper.style.setProperty("--mouse-x", `${(x * 100).toFixed(1)}%`);
      cardWrapper.style.setProperty("--mouse-y", `${(y * 100).toFixed(1)}%`);
    });

    cardWrapper.addEventListener("mouseleave", () => {
      cardWrapper.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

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
    let subtitle = "Point any phone camera to open this interactive card & CV.";
    let caption = "CHRISTOPHER D. MUNENE · CARD URL";

    if (mode === "vcard") {
      payload = PROFILE.vcardText;
      subtitle = "Scan to save Christopher's phone, email & LinkedIn directly to contacts.";
      caption = "VCARD 3.0 · OFFLINE CONTACT";
    } else if (mode === "linkedin") {
      payload = PROFILE.linkedin;
      subtitle = "Scan to open Christopher's LinkedIn profile directly.";
      caption = "LINKEDIN · CHRISTOPHER D. MUNENE";
    }

    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
      text: payload,
      width: 196,
      height: 196,
      colorDark: "#060a14",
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

  // Copy Share Link
  const copyLinkBtn = document.getElementById("copyLinkBtn");
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
      const target = currentQrMode === "linkedin" ? PROFILE.linkedin : getSharePageUrl();
      try {
        await navigator.clipboard.writeText(target);
        showToast("Link copied to clipboard!");
      } catch {
        showToast("Copy failed — select URL from browser bar.");
      }
    });
  }

  // Download QR as PNG with clean white border
  function buildQrCanvas() {
    const canvas = qrContainer.querySelector("canvas");
    const img = qrContainer.querySelector("img");
    const source = canvas || img;
    if (!source) return null;

    const pad = 24;
    const out = document.createElement("canvas");
    out.width = 196 + pad * 2;
    out.height = 196 + pad * 2 + 24;
    const ctx = out.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(source, pad, pad, 196, 196);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 11px monospace";
    ctx.textAlign = "center";
    ctx.fillText("CHRISTOPHER D. MUNENE · MCD CLOUD", out.width / 2, out.height - 12);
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

  ["saveVcfBtn", "connectDownloadVcfBtn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", () => downloadVcf(true));
  });

  ["downloadBothBtn", "connectDownloadBothBtn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", downloadBoth);
  });

  // Web Share API (with clipboard fallback)
  const shareCardBtn = document.getElementById("shareCardBtn");
  if (shareCardBtn) {
    shareCardBtn.addEventListener("click", async () => {
      const shareUrl = getSharePageUrl();
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Christopher D. Munene | MCD Cloud Infrastructure",
            text: "Connect with Christopher Damian Munene — Principal Cloud & Security Architect.",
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
        showToast("Copy link from the browser address bar.");
      }
    });
  }

  // =========================================
  // LIVE VISIT TRACKER (CounterAPI + Session Guard)
  // =========================================
  const visitCountEl = document.getElementById("visitCount");
  const visitBadgeEl = document.getElementById("visitBadge");

  async function trackVisit() {
    if (!visitCountEl || !visitBadgeEl) return;
    // Only count live http(s) visits, or read count locally
    const isLive = window.location.protocol === "http:" || window.location.protocol === "https:";
    const sessionKey = "mcd_card_visited";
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

  // =========================================
  // CV TAB NAVIGATION
  // =========================================
  const cvTabs = document.querySelectorAll(".cv-tab");
  const tabPanes = document.querySelectorAll(".tab-pane");

  cvTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = `tab-${tab.dataset.tab}`;

      cvTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      tabPanes.forEach((pane) => {
        pane.classList.toggle("active", pane.id === targetId);
      });
    });
  });
})();
