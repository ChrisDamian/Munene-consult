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
    help: { text: "Commands: whoami | summary | skills | experience | education | certs | projects | references | contact | clear" },
    whoami: { text: "Christopher Damian Munene — IT & Information Security Professional (Nairobi, Kenya) | BSc Information Security & Forensics" },
    summary: { text: "Opening ./summary ...", scroll: "#summary" },
    skills: { text: "Listing ./core_skills ...", scroll: "#skills" },
    experience: { text: "Opening experience.log ...", scroll: "#experience" },
    education: { text: "Opening education.txt ...", scroll: "#education" },
    certs: { text: "Listing ./certifications ...", scroll: "#certifications" },
    projects: { text: "Listing ./projects ...", scroll: "#projects" },
    references: { text: "Opening references.txt ...", scroll: "#references" },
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
  // DIRECT EMAIL CONTACT FORM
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

      try {
        const res = await fetch("https://formsubmit.co/ajax/cdaymian@gmail.com", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(contactForm)
        });
        const data = await res.json();
        if (res.ok && (data.success === "true" || data.success === true)) {
          if (formStatus) formStatus.textContent = "[OK] Message transmitted to cdaymian@gmail.com!";
          contactForm.reset();
          pingMetric("contact_submit");
        } else {
          throw new Error(data.message || "Failed");
        }
      } catch {
        if (formStatus) {
          formStatus.classList.add("error");
          formStatus.textContent = "[ERR] Transmission failed — please email cdaymian@gmail.com directly.";
        }
      } finally {
        if (sendMsgBtn) sendMsgBtn.disabled = false;
      }
    });
  }

  // =========================================
  // SILENT BACKGROUND ANALYTICS (NO PUBLIC UI)
  // =========================================
  const isLive = window.location.protocol === "http:" || window.location.protocol === "https:";
  const NAMESPACE = "chrisdamian-munene-cv";

  function pingMetric(metric) {
    if (!isLive) return;
    fetch(`https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${metric}`, { method: "GET" }).catch(() => {});
  }

  if (isLive && sessionStorage.getItem("munene_cv_visited") !== "1") {
    sessionStorage.setItem("munene_cv_visited", "1");
    pingMetric("visits");
  }

  document.querySelectorAll("[data-track]").forEach((el) => {
    el.addEventListener("click", () => pingMetric(el.dataset.track));
  });
})();
