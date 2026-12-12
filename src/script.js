$(document).ready(function () {
    const $menu = $("#menu");
    const $navbar = $(".navbar");
    const $header = $("#header");
    const $scrollTop = $("#scroll-top");
    const $scrollProgress = $("#scroll-progress");

    // Mobile navigation toggle
    $menu.on("click", function () {
        const isOpen = $navbar.toggleClass("nav-toggle").hasClass("nav-toggle");
        $(this).toggleClass("fa-times", isOpen);
        $(this).attr("aria-expanded", String(isOpen));
    });

    $(".navbar a").on("click", function () {
        $menu.removeClass("fa-times").attr("aria-expanded", "false");
        $navbar.removeClass("nav-toggle");
    });

    // Scroll progress, header elevation & scrollspy
    function handleScroll() {
        const scrollY = window.scrollY || window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

        $scrollProgress.css("width", progress + "%");
        $header.toggleClass("scrolled", scrollY > 20);
        $scrollTop.toggleClass("active", scrollY > 240);

        $("section").each(function () {
            const top = $(window).scrollTop();
            const offset = $(this).offset().top - 160;
            const height = $(this).outerHeight();
            const id = $(this).attr("id");

            if (id && top >= offset && top < offset + height) {
                $(".navbar ul li a").removeClass("active");
                $('.navbar a[href="#' + id + '"]').addClass("active");
            }
        });
    }

    $(window).on("scroll load", handleScroll);

    // Smooth scrolling
    function scrollToSection(selector) {
        const $target = $(selector);
        if ($target.length) {
            $("html, body").animate({ scrollTop: $target.offset().top - 64 }, 450);
        }
    }

    $('a[href^="#"]').on("click", function (e) {
        const targetSelector = $(this).attr("href");
        if (!targetSelector || targetSelector === "#") return;
        if ($(targetSelector).length) {
            e.preventDefault();
            scrollToSection(targetSelector);
        }
    });

    // Mouse-tracking Spotlight Card Effect (Linear / Vercel style)
    const spotlightCards = document.querySelectorAll("[data-spotlight]");
    document.addEventListener("mousemove", function (e) {
        spotlightCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", x + "px");
            card.style.setProperty("--mouse-y", y + "px");
        });
    });

    // Theme toggle
    const rootEl = document.documentElement;
    const themeToggleBtn = document.getElementById("theme-toggle");

    function applyTheme(theme) {
        rootEl.setAttribute("data-theme", theme);
        localStorage.setItem("portfolio-theme", theme);
        if (themeToggleBtn) {
            themeToggleBtn.innerHTML =
                theme === "light"
                    ? '<i class="fas fa-moon"></i>'
                    : '<i class="fas fa-sun"></i>';
        }
    }

    function toggleTheme() {
        const current = rootEl.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        if (typeof window.initPortfolioParticles === "function") {
            window.initPortfolioParticles(next);
        }
        showToast("Switched to " + next + " theme");
    }

    applyTheme(localStorage.getItem("portfolio-theme") || "dark");
    if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);

    // Toast notification
    const toastEl = document.getElementById("toast");
    let toastTimer = null;

    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
    }

    // Copy email helper
    async function copyEmail() {
        const email = "abhaynautiyal002@gmail.com";
        try {
            await navigator.clipboard.writeText(email);
            showToast("Email copied to clipboard!");
        } catch {
            showToast("Email: " + email);
        }
    }

    const copyEmailBtn = document.getElementById("copy-email");
    if (copyEmailBtn) copyEmailBtn.addEventListener("click", copyEmail);

    // Resume Modal
    const resumeBtn = document.getElementById("resume-btn");
    const resumeModal = document.getElementById("resume-modal");
    const resumeModalClose = document.getElementById("resume-modal-close");

    function openResumeModal() {
        if (resumeModal) resumeModal.removeAttribute("hidden");
    }
    function closeResumeModal() {
        if (resumeModal) resumeModal.setAttribute("hidden", "");
    }

    if (resumeBtn) resumeBtn.addEventListener("click", openResumeModal);
    if (resumeModalClose) resumeModalClose.addEventListener("click", closeResumeModal);
    if (resumeModal) {
        resumeModal.addEventListener("click", function (e) {
            if (e.target === resumeModal) closeResumeModal();
        });
    }

    // Tech Stack Category Filters
    const filterButtons = document.querySelectorAll(".filter-btn");
    const stackCards = document.querySelectorAll(".stack-grid .stack-card");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
            filterButtons.forEach((b) => b.classList.remove("active"));
            this.classList.add("active");
            const filter = this.getAttribute("data-filter");

            stackCards.forEach((card) => {
                const cats = (card.getAttribute("data-category") || "").split(" ");
                card.classList.toggle("is-hidden", filter !== "all" && !cats.includes(filter));
            });
        });
    });

    // Interactive Mini Terminal
    const termOutput = document.getElementById("terminal-output");
    const termForm = document.getElementById("terminal-form");
    const termInput = document.getElementById("terminal-input");
    const termChips = document.querySelectorAll(".term-chip");

    const termCommands = {
        help: "Available: <code>whoami</code>, <code>bel</code>, <code>stack</code>, <code>edu</code>, <code>contact</code>, <code>sudo hire</code>, <code>clear</code>",
        whoami: "Abhay Nautiyal (0xA13H4Y) — AI & Robotics Engineer @ BEL CRL (Ministry of Defence).",
        bel: "BEL Central Research Laboratory (Ministry of Defence) | Aug 2026–Present | Research Associate (Software Developer — AI & Robotics).",
        stack: "ROS2, Nav2, SLAM, IMU, GPS, LiDAR | GenAI, LLMs, RAG, Agents | Python, C++, C, PyTorch, Linux.",
        edu: "M.Tech CSE (2024–2026, 8.4 CGPA) & B.Tech CS (2020–2024, 78.82%) @ GBPIET | 12th (80.40%) & 10th (87.00%) @ UBSE.",
        contact: "abhaynautiyal002@gmail.com | github.com/codetechie-abhay",
        "sudo hire": "Access granted! Initiating interview handshake -> scroll to #contact or email abhaynautiyal002@gmail.com."
    };

    function runTerminalCommand(rawCmd) {
        if (!termOutput) return;
        const cmd = rawCmd.trim().toLowerCase();
        if (!cmd) return;

        if (cmd === "clear") {
            termOutput.innerHTML = '<div class="term-res">Terminal cleared. Type <code>help</code> to list commands.</div>';
            return;
        }

        const cmdLine = document.createElement("div");
        cmdLine.className = "term-line";
        cmdLine.innerHTML = '<span class="t-prompt">$</span> ' + $("<div>").text(rawCmd).html();
        termOutput.appendChild(cmdLine);

        const resLine = document.createElement("div");
        resLine.className = "term-res";
        resLine.innerHTML =
            termCommands[cmd] ||
            'Command not found: <code>' + $("<div>").text(cmd).html() + "</code>. Try <code>help</code>.";
        termOutput.appendChild(resLine);

        termOutput.scrollTop = termOutput.scrollHeight;
        if (cmd === "sudo hire") showToast("Interview mode unlocked!");
    }

    if (termForm && termInput) {
        termForm.addEventListener("submit", function (e) {
            e.preventDefault();
            runTerminalCommand(termInput.value);
            termInput.value = "";
        });
    }

    termChips.forEach((chip) => {
        chip.addEventListener("click", function () {
            runTerminalCommand(this.getAttribute("data-cmd") || "");
        });
    });

    // Ask 0xA13H4Y AI Assistant Widget
    const aiChatBox = document.getElementById("ai-chat-box");
    const aiForm = document.getElementById("ai-form");
    const aiInput = document.getElementById("ai-input");
    const aiPromptChips = document.querySelectorAll(".ai-prompt-chip");

    function getAIAnswer(query) {
        const q = query.toLowerCase();
        if (q.includes("ros") || q.includes("nav2") || q.includes("slam") || q.includes("imu") || q.includes("gps") || q.includes("lidar") || q.includes("robot") || q.includes("sensor") || q.includes("autonom")) {
            return "In AI & Robotics, Abhay builds autonomous navigation and perception pipelines using ROS2, Nav2, and SLAM, fusing real-time IMU, GPS, and LiDAR sensor data in Python and C++ on Linux.";
        }
        if (q.includes("bel") || q.includes("crl") || q.includes("mod") || q.includes("defence") || q.includes("defense") || q.includes("ministry") || q.includes("work") || q.includes("experience") || q.includes("intern")) {
            return "Since August 2026, Abhay has been working as a Research Associate (Software Developer) in AI & Robotics at BEL CRL (Ministry of Defence). Previously, he interned as an SDE Intern (React & Node.js) at EY GDS AICTE and as an ML Intern at Ensino and Internshala.";
        }
        if (q.includes("project") || q.includes("medical") || q.includes("rag") || q.includes("mtech") || q.includes("m.tech") || q.includes("ml")) {
            return "Abhay's featured projects include a Medical RAG Clinical QA Model, ROS2 Autonomous Navigation (Nav2), Real-Time 2D/3D SLAM & Mapping, and EKF Multi-Sensor Fusion (IMU, GPS & LiDAR).";
        }
        if (q.includes("stack") || q.includes("skill") || q.includes("llm") || q.includes("genai") || q.includes("python") || q.includes("c++")) {
            return "His core stack spans AI & Robotics (ROS2, Nav2, SLAM, IMU/GPS/LiDAR sensor fusion) alongside Generative AI, LLMs, RAG, PyTorch, Transformers, and LangChain, backed by Python, C++, C, and Linux.";
        }
        if (q.includes("hire") || q.includes("why") || q.includes("role") || q.includes("job")) {
            return "Abhay combines production AI engineering (GenAI, LLMs, RAG) with Defence R&D experience in AI & Robotics (ROS2, Nav2, SLAM, IMU, GPS, LiDAR) at BEL CRL, Ministry of Defence, and strong fundamentals in Python, C, and C++.";
        }
        if (q.includes("edu") || q.includes("college") || q.includes("gbpiet") || q.includes("degree") || q.includes("m.tech") || q.includes("b.tech") || q.includes("ubse")) {
            return "Abhay completed his M.Tech in CSE (2024–2026, 8.4 CGPA) and B.Tech in Computer Science (2020–2024, 78.82%) at GBPIET, after completing 12th (80.40%) and 10th (87.00%) from UBSE.";
        }
        if (q.includes("contact") || q.includes("email") || q.includes("reach")) {
            return "You can reach Abhay directly at abhaynautiyal002@gmail.com or via LinkedIn & GitHub in the footer.";
        }
        return "Abhay (0xA13H4Y) is an AI & Robotics Engineer and Research Associate at BEL CRL (Ministry of Defence) working with ROS2, Nav2, SLAM, IMU/GPS/LiDAR data, Generative AI, LLMs, Python, C, and C++. Ask about his BEL CRL work, robotics stack, or contact info!";
    }

    function askPortfolioAI(question) {
        if (!aiChatBox || !question.trim()) return;

        const userBubble = document.createElement("div");
        userBubble.className = "ai-msg ai-user";
        userBubble.textContent = question.trim();
        aiChatBox.appendChild(userBubble);

        const botBubble = document.createElement("div");
        botBubble.className = "ai-msg ai-bot";
        botBubble.textContent = "Thinking...";
        aiChatBox.appendChild(botBubble);
        aiChatBox.scrollTop = aiChatBox.scrollHeight;

        const reply = getAIAnswer(question);
        setTimeout(() => {
            botBubble.textContent = reply;
            aiChatBox.scrollTop = aiChatBox.scrollHeight;
        }, 280);
    }

    if (aiForm && aiInput) {
        aiForm.addEventListener("submit", function (e) {
            e.preventDefault();
            askPortfolioAI(aiInput.value);
            aiInput.value = "";
        });
    }

    aiPromptChips.forEach((chip) => {
        chip.addEventListener("click", function () {
            askPortfolioAI(this.getAttribute("data-q") || "");
        });
    });

    // Global Command Palette (Ctrl+K / Cmd+K)
    const cmdPalette = document.getElementById("cmd-palette");
    const cmdSearch = document.getElementById("cmd-search");
    const cmdTrigger = document.getElementById("cmd-trigger");
    const heroCmdBtn = document.getElementById("hero-cmd-btn");
    const cmdItems = Array.from(document.querySelectorAll(".cmd-item"));

    function openCmdPalette() {
        if (!cmdPalette) return;
        cmdPalette.removeAttribute("hidden");
        if (cmdSearch) {
            cmdSearch.value = "";
            filterCmdItems("");
            setTimeout(() => cmdSearch.focus(), 20);
        }
    }

    function closeCmdPalette() {
        if (cmdPalette) cmdPalette.setAttribute("hidden", "");
    }

    function filterCmdItems(query) {
        const q = query.trim().toLowerCase();
        let firstVisible = null;
        cmdItems.forEach((item) => {
            const match = item.textContent.toLowerCase().includes(q);
            item.classList.toggle("is-hidden", !match);
            item.classList.remove("active");
            if (match && !firstVisible) firstVisible = item;
        });
        if (firstVisible) firstVisible.classList.add("active");
    }

    function executeCmdItem(item) {
        if (!item) return;
        const action = item.getAttribute("data-action");
        const target = item.getAttribute("data-target");
        closeCmdPalette();

        if (action === "nav" && target) {
            scrollToSection(target);
        } else if (action === "copy-email") {
            copyEmail();
        } else if (action === "resume") {
            openResumeModal();
        } else if (action === "theme") {
            toggleTheme();
        } else if (action === "summon-jinwoo") {
            if (typeof window.summonJinwoo === "function") window.summonJinwoo(true);
        } else if (action === "link" && target) {
            window.open(target, "_blank", "noopener,noreferrer");
        }
    }

    if (cmdTrigger) cmdTrigger.addEventListener("click", openCmdPalette);
    if (heroCmdBtn) heroCmdBtn.addEventListener("click", openCmdPalette);
    if (cmdPalette) {
        cmdPalette.addEventListener("click", function (e) {
            if (e.target === cmdPalette) closeCmdPalette();
        });
    }
    if (cmdSearch) {
        cmdSearch.addEventListener("input", function () {
            filterCmdItems(this.value);
        });
    }
    cmdItems.forEach((item) => {
        item.addEventListener("click", () => executeCmdItem(item));
    });

    document.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            if (cmdPalette && cmdPalette.hasAttribute("hidden")) {
                openCmdPalette();
            } else {
                closeCmdPalette();
            }
            return;
        }

        if (e.key === "Escape") {
            closeCmdPalette();
            closeResumeModal();
            return;
        }

        if (cmdPalette && !cmdPalette.hasAttribute("hidden")) {
            const visible = cmdItems.filter((i) => !i.classList.contains("is-hidden"));
            if (!visible.length) return;
            const currentIdx = Math.max(0, visible.findIndex((i) => i.classList.contains("active")));

            if (e.key === "ArrowDown") {
                e.preventDefault();
                visible[currentIdx].classList.remove("active");
                visible[(currentIdx + 1) % visible.length].classList.add("active");
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                visible[currentIdx].classList.remove("active");
                visible[(currentIdx - 1 + visible.length) % visible.length].classList.add("active");
            } else if (e.key === "Enter") {
                e.preventDefault();
                executeCmdItem(visible[currentIdx]);
            }
        }
    });
});

// Tab visibility Easter egg
document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") {
        document.title = "0xA13H4Y // Abhay Nautiyal — AI & Robotics Engineer";
        $("#favicon").attr("href", "./src/assets/images/logo.png");
    } else {
        document.title = "toodles !";
        $("#favicon").attr("href", "./src/assets/images/pepo.gif");
    }
});

// Typed.js effect
if (typeof Typed === "function") {
    new Typed(".typing-text", {
        strings: [
            "AI & Robotics Engineer",
            "ROS2, Nav2 & SLAM Autonomy",
            "IMU, GPS & LiDAR Sensor Fusion",
            "Generative AI & LLM Systems",
            "AI & Robotics @ BEL CRL (Ministry of Defence)",
            "Python, C & C++ Engineering"
        ],
        loop: true,
        typeSpeed: 46,
        backSpeed: 26,
        backDelay: 1200
    });
}

// VanillaTilt 3D effect
if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 6,
        speed: 400,
        glare: true,
        "max-glare": 0.12
    });
}

// Preloader fade-out (with safety fallback)
(function () {
    let hidden = false;
    function hideLoader() {
        if (hidden) return;
        hidden = true;
        const loader = document.getElementById("loader");
        if (loader) loader.classList.add("fade-out");
    }
    window.addEventListener("load", function () {
        setTimeout(hideLoader, 300);
    });
    setTimeout(hideLoader, 1800);
})();

// ScrollReveal animations
if (typeof ScrollReveal === "function") {
    const sr = ScrollReveal({
        origin: "bottom",
        distance: "28px",
        duration: 700,
        delay: 80,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        reset: false
    });

    sr.reveal(".hero-badge, .home .content h1, .hero-terminal, .hero-desc, .hero-cta, .home .socials", { interval: 70 });
    sr.reveal(".hero-showcase", { origin: "right", delay: 160 });
    sr.reveal(".bento-card", { interval: 100 });
    sr.reveal(".experience .exp-card", { interval: 120 });
    sr.reveal(".stack-card", { interval: 50 });
    sr.reveal(".projects-grid .project-card", { interval: 100 });
    sr.reveal(".education .box", { interval: 120 });
    sr.reveal(".contact .container", { delay: 100 });
}

// Interactive "Beech-Beech Mein" Sung Jinwoo Companion
(function () {
    const companion = document.getElementById("jinwoo-companion");
    const spriteBtn = document.getElementById("jinwoo-sprite-btn");
    const closeBtn = document.getElementById("jinwoo-close-btn");
    const msgEl = document.getElementById("jinwoo-msg");
    const sysTagEl = document.getElementById("jinwoo-sys-tag");
    const actionBtn = document.getElementById("jinwoo-action-btn");
    if (!companion || !spriteBtn || !msgEl || !sysTagEl || !actionBtn) return;

    const quests = [
        {
            msg: "ARISE! Check out Abhay's Medical RAG & ROS2 Nav2 projects!",
            btn: "Quest: Projects",
            target: "#projects"
        },
        {
            msg: "BEL CRL • Ministry of Defence R&D unlocked!",
            btn: "View Experience",
            target: "#experience"
        },
        {
            msg: "[SYSTEM]: ROS2, Nav2, SLAM & IMU/GPS/LiDAR equipped!",
            btn: "Inspect Stack",
            target: "#skills"
        },
        {
            msg: "Try typing 'sudo hire' in the Interactive CLI!",
            btn: "Open Terminal",
            target: "#terminal-input"
        },
        {
            msg: "M.Tech CSE (8.4 CGPA) @ GBPIET — Shadow Monarch leveled up!",
            btn: "View Education",
            target: "#education"
        },
        {
            msg: "Boss Gate open — connect with Abhay directly!",
            btn: "Get in Touch",
            target: "#contact"
        }
    ];

    let level = 1;
    let clicks = 0;
    let questIdx = 0;
    let dismissed = false;
    let hideTimer = null;
    let nextPeekTimer = null;
    let isHovering = false;
    let peekCount = 0;

    function applyQuest(idx) {
        const q = quests[idx % quests.length];
        msgEl.textContent = q.msg;
        actionBtn.textContent = q.btn;
        actionBtn.setAttribute("data-target", q.target);
    }

    function clearTimers() {
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
        if (nextPeekTimer) {
            clearTimeout(nextPeekTimer);
            nextPeekTimer = null;
        }
    }

    function scheduleNextPeek(delayMs) {
        if (dismissed) return;
        if (nextPeekTimer) clearTimeout(nextPeekTimer);
        nextPeekTimer = setTimeout(() => {
            showJinwoo(false);
        }, delayMs);
    }

    function hideJinwoo() {
        companion.classList.remove("is-visible");
        setTimeout(() => {
            if (!companion.classList.contains("is-visible")) {
                companion.setAttribute("hidden", "");
            }
        }, 420);
        scheduleNextPeek(12000 + Math.floor(Math.random() * 5000));
    }

    function scheduleAutoHide(ms) {
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            if (!isHovering) hideJinwoo();
        }, ms);
    }

    function showJinwoo(forced) {
        if (dismissed && !forced) return;
        if (forced) dismissed = false;

        // Alternate peeking left vs right so it appears naturally "beech beech mein"
        peekCount++;
        companion.classList.toggle("pos-right", peekCount % 2 === 0);

        applyQuest(questIdx++);
        companion.removeAttribute("hidden");
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                companion.classList.add("is-visible");
            });
        });

        scheduleAutoHide(6500);
    }

    window.summonJinwoo = function (forced) {
        clearTimers();
        showJinwoo(Boolean(forced));
    };

    function spawnXpPop(text) {
        const pop = document.createElement("span");
        pop.className = "jinwoo-xp-pop";
        pop.textContent = text;
        spriteBtn.appendChild(pop);
        setTimeout(() => pop.remove(), 920);
    }

    spriteBtn.addEventListener("click", function () {
        clicks++;
        if (clicks % 3 === 0) level++;
        sysTagEl.textContent = `[SYSTEM • LVL ${level}]`;

        spriteBtn.classList.remove("is-bouncing");
        void spriteBtn.offsetWidth;
        spriteBtn.classList.add("is-bouncing");

        const labels = ["ARISE!", "+10 XP", "SHADOW BOOST", "LVL UP!"];
        spawnXpPop(clicks % 3 === 0 ? `LVL ${level}!` : labels[clicks % labels.length]);

        applyQuest(questIdx++);
        scheduleAutoHide(7500);
    });

    actionBtn.addEventListener("click", function () {
        const target = this.getAttribute("data-target");
        if (!target) return;
        const el = document.querySelector(target);
        if (target === "#terminal-input" && el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            setTimeout(() => el.focus(), 450);
        } else if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
        hideJinwoo();
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            dismissed = true;
            clearTimers();
            companion.classList.remove("is-visible");
            setTimeout(() => companion.setAttribute("hidden", ""), 420);
            const toast = document.getElementById("toast");
            if (toast) {
                toast.textContent = "Jinwoo returned to the shadows (Ctrl+K → Summon Jinwoo)";
                toast.classList.add("show");
                setTimeout(() => toast.classList.remove("show"), 2600);
            }
        });
    }

    companion.addEventListener("mouseenter", function () {
        isHovering = true;
        if (hideTimer) clearTimeout(hideTimer);
    });

    companion.addEventListener("mouseleave", function () {
        isHovering = false;
        scheduleAutoHide(4500);
    });

    // First peek shortly after initial load
    setTimeout(() => showJinwoo(false), 2800);
})();
