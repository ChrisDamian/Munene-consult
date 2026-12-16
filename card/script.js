(() => {
  const PROFILE = {
    name: "Christopher Damian Munene",
    title: "IT & Information Security Professional",
    phone: "+254768698896",
    email: "cdaymian@gmail.com",
    linkedin: "https://linkedin.com/in/christopher-d-munene-116680303",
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
  // CLASSIC MATRIX NUMBERS RAIN (HEADER ONLY)
  // =========================================
  const canvas = document.getElementById("matrixHeaderCanvas");
  const headerEl = document.querySelector(".terminal-header");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && headerEl && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    const digits = "0123456789";
    const fontSize = 15;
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
      if (now - lastFrame >= 50) {
        lastFrame = now;
        ctx.fillStyle = "rgba(4, 8, 14, 0.16)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `600 ${fontSize}px 'JetBrains Mono', monospace`;
        for (let i = 0; i < drops.length; i++) {
          const char = digits[Math.floor(Math.random() * digits.length)];
          const y = drops[i] * fontSize;

          // Bright leading digit + classic matrix green trail
          ctx.fillStyle = Math.random() > 0.85 ? "#bbf7d0" : "#22c55e";
          ctx.fillText(char, i * fontSize, y);

          if (y > canvas.height && Math.random() > 0.96) {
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
  // INTERACTIVE TERMINAL SHELL
  // =========================================
  const shellForm = document.getElementById("shellForm");
  const shellInput = document.getElementById("shellInput");
  const shellOutput = document.getElementById("shellOutput");
  const shellChips = document.querySelectorAll(".shell-chip");

  const COMMANDS = {
    help: {
      text: "Available commands: whoami, summary, skills, experience, education, certs, projects, references, contact, clear"
    },
    whoami: {
      text: "Christopher Damian Munene — IT & Information Security Professional (Nairobi, Kenya) | BSc Information Security & Forensics"
    },
    summary: { text: "Jumping to ./summary ...", scroll: "#summary" },
    skills: { text: "Listing ./core_skills ...", scroll: "#skills" },
    experience: { text: "Opening experience.log ...", scroll: "#experience" },
    education: { text: "Opening education.txt ...", scroll: "#education" },
    certs: { text: "Listing ./certifications ...", scroll: "#certifications" },
    projects: { text: "Listing ./projects ...", scroll: "#projects" },
    references: { text: "Opening references.txt ...", scroll: "#references" },
    contact: { text: "Opening ./contact form ...", scroll: "#contact" }
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || !shellOutput) return;

    if (cmd === "clear") {
      shellOutput.innerHTML = `<p class="shell-hint">Terminal cleared. Type <code>help</code> to list commands.</p>`;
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
      entry.textContent = `$ ${cmd}\nbash: ${cmd}: command not found. Type 'help' for available commands.`;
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
  }

  shellChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
    });
  });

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
  // DIRECT EMAIL CONTACT FORM (FORMSUBMIT AJAX)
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

      const formData = new FormData(contactForm);
      try {
        const res = await fetch("https://formsubmit.co/ajax/cdaymian@gmail.com", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData
        });
        const data = await res.json();
        if (res.ok && (data.success === "true" || data.success === true)) {
          if (formStatus) formStatus.textContent = "[OK] Message sent directly to cdaymian@gmail.com!";
          contactForm.reset();
          pingMetric("contact_submit");
        } else {
          throw new Error(data.message || "Submission failed");
        }
      } catch {
        if (formStatus) {
          formStatus.classList.add("error");
          formStatus.textContent = "[ERR] Could not send right now — please email cdaymian@gmail.com directly.";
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
  const NAMESPACE = "chrisdamian-munene-consult";

  function pingMetric(metric) {
    if (!isLive) return;
    fetch(`https://api.counterapi.dev/v1/${NAMESPACE}/${metric}/up`, { method: "GET" }).catch(() => {});
  }

  if (isLive && sessionStorage.getItem("munene_cv_visited") !== "1") {
    sessionStorage.setItem("munene_cv_visited", "1");
    pingMetric("visits");
  }

  document.querySelectorAll("[data-track]").forEach((el) => {
    el.addEventListener("click", () => pingMetric(el.dataset.track));
  });
})();
