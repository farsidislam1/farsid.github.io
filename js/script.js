// ===== TOP BAR =====
// Adds a soft shadow under the bar once the page is scrolled
const topBar = document.querySelector(".custom-nav");

if (topBar) {
    const updateTopBar = () => topBar.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", updateTopBar, { passive: true });
    updateTopBar();

    // Mark the page you're on, so the phone menu can highlight it
    const page = window.location.pathname.split("/").pop() || "index.html";
    topBar.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("href") === page) link.setAttribute("aria-current", "page");
    });
}

// ===== DARK MODE BUTTON =====
// The starting theme is set in theme.js. This switches it for the rest of the visit.
// The sun and moon animation on the button itself is in style.css.
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    const root = document.documentElement;
    const isDark = () => root.getAttribute("data-bs-theme") === "dark";

    const updateLabel = () => {
        themeToggle.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode");
    };

    const switchTheme = () => {
        const next = isDark() ? "light" : "dark";
        root.setAttribute("data-bs-theme", next);
        try { sessionStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
        updateLabel();
    };

    themeToggle.addEventListener("click", () => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // Older browsers, and visitors with motion turned off, just switch right away
        if (!document.startViewTransition || reduceMotion) {
            switchTheme();
            return;
        }

        // The new theme spreads out in a circle from the button
        const box = themeToggle.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

        const transition = document.startViewTransition(switchTheme);
        transition.ready.then(() => {
            root.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 800, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
            );
        }).catch(() => { /* skipped, for example by a quick second click */ });
    });

    updateLabel();
}

// ===== SCROLL REVEAL =====
// Anything with the "reveal" class fades in the first time it scrolls into view
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

function watchReveals(container) {
    container.querySelectorAll(".reveal:not(.visible)").forEach(item => revealObserver.observe(item));
}

watchReveals(document);

// ===== HOME PAGE INTRO =====
// Types out the heading, then fades in the rest of the hero one piece at a time
const typedTitle = document.getElementById("typedTitle");

if (typedTitle) {
    const introItems = document.querySelectorAll(".intro-item");
    const showIntro = () => introItems.forEach((item, i) => {
        setTimeout(() => item.classList.add("visible"), i * 150);
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        // Skip the animation for visitors who have motion turned off
        introItems.forEach(item => item.classList.add("visible"));
    } else {
        const text = typedTitle.textContent;
        typedTitle.setAttribute("aria-label", text);

        // Every letter is on the page from the start but invisible, so nothing shifts while typing
        typedTitle.innerHTML = text.split(" ").map(word =>
            `<span class="typed-word">${[...word].map(c => `<span class="typed-char">${c}</span>`).join("")}</span>`
        ).join(" ");
        typedTitle.classList.add("typing");

        const chars = typedTitle.querySelectorAll(".typed-char");

        // Type the name in the middle of the screen first. It glides to its normal
        // spot once it's finished.
        const onPhone = window.matchMedia("(max-width: 767px)").matches;
        const centered = window.scrollY < 50;

        if (centered) {
            // Measure the letters themselves, since the heading is wider than its text
            const first = chars[0].getBoundingClientRect();
            const last = chars[chars.length - 1].getBoundingClientRect();
            const textMiddleX = (first.left + last.right) / 2;
            const textMiddleY = (first.top + last.bottom) / 2;
            const scale = onPhone ? 1.08 : 1.35;
            const barHeight = document.querySelector(".custom-nav").offsetHeight;
            const middle = (barHeight + window.innerHeight) / 2;
            const moveX = document.documentElement.clientWidth / 2 - textMiddleX;

            // Grow from the middle of the text, so it stays centered at the bigger size
            const box = typedTitle.getBoundingClientRect();
            typedTitle.style.transformOrigin = `${textMiddleX - box.left}px ${textMiddleY - box.top}px`;
            typedTitle.style.transform = `translate(${moveX}px, ${middle - textMiddleY}px) scale(${scale})`;
        }

        const settleTitle = () => {
            typedTitle.style.transition = "transform 0.9s cubic-bezier(0.65, 0, 0.35, 1)";
            typedTitle.style.transform = "none";
        };
        let next = 0;

        const typeNext = () => {
            if (next > 0) chars[next - 1].classList.remove("cursor");

            if (next < chars.length) {
                chars[next].classList.add("typed", "cursor");
                next++;
                setTimeout(typeNext, 75);
            } else {
                chars[chars.length - 1].classList.add("cursor", "blink");

                if (centered) {
                    // Short pause so the full name can be read, then move it and bring in the rest
                    setTimeout(settleTitle, 350);
                    setTimeout(showIntro, 850);
                } else {
                    showIntro();
                }

                setTimeout(() => chars[chars.length - 1].classList.remove("cursor", "blink"), 2500);
            }
        };
        setTimeout(typeNext, 300);
    }
}

// ===== PROJECTS PAGE =====
const grid = document.getElementById("projectGrid");
const filterBar = document.getElementById("filters");
let allProjects = [];

// Build one card per project
function renderProjects(list) {
    grid.innerHTML = "";

    if (list.length === 0) {
        grid.innerHTML = `<p class="text-center text-muted">No projects in this category yet.</p>`;
        return;
    }

    list.forEach(project => {
        const index = allProjects.indexOf(project);
        const tags = project.technologies.map(tech => `<span>${tech}</span>`).join("");
        const liveLink = project.link
            ? `<a class="btn btn-outline-navy btn-sm mt-2" href="${project.link}" target="_blank" rel="noopener">Visit Website</a>`
            : "";

        grid.innerHTML += `
      <div class="col-md-6 col-lg-4 reveal">
        <div class="card project-card h-100 cat-${project.category.toLowerCase()}">
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <i class="bi ${project.icon} project-icon"></i>
              <span class="category-badge">${project.category}</span>
            </div>
            <h5 class="card-title">${project.title}</h5>
            <p class="project-date">${project.date}</p>
            <p class="card-text">${project.description}</p>
            <div class="tech-tags mt-auto">${tags}</div>
            <button class="btn btn-accent btn-sm mt-3 details-btn" data-index="${index}">View Details</button>
            ${liveLink}
          </div>
        </div>
      </div>`;
    });

    watchReveals(grid);
}

// Build filter buttons from the categories in the JSON
function buildFilters() {
    const categories = ["All", ...new Set(allProjects.map(p => p.category))];

    filterBar.innerHTML = categories.map(cat => {
        const count = cat === "All"
            ? allProjects.length
            : allProjects.filter(p => p.category === cat).length;
        const activeClass = cat === "All" ? "active" : "";
        return `<button class="filter-btn ${activeClass}" data-cat="${cat}">${cat} <span>${count}</span></button>`;
    }).join("");
}

if (grid) {
    // 1. Fetch the JSON and turn it into JavaScript objects
    fetch("data/projects.json")
        .then(response => response.json())
        .then(data => {
            allProjects = data;
            buildFilters();
            renderProjects(allProjects);
        })
        .catch(error => {
            grid.innerHTML = `<p class="text-danger">Could not load projects. Make sure you're using a local server. (${error})</p>`;
        });

    // 2. Filter when a category button is clicked
    filterBar.addEventListener("click", event => {
        const button = event.target.closest(".filter-btn");
        if (!button) return;

        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.cat;
        const filtered = category === "All"
            ? allProjects
            : allProjects.filter(p => p.category === category);

        renderProjects(filtered);
    });

    // 3. Open the modal when "View Details" is clicked
    grid.addEventListener("click", event => {
        const button = event.target.closest(".details-btn");
        if (!button) return;

        const project = allProjects[button.dataset.index];

        document.getElementById("modalTitle").textContent = project.title;
        document.getElementById("modalMeta").textContent = `${project.category} | ${project.date}`;
        document.getElementById("modalDescription").textContent = project.description;
        // Role and impact are optional, so hide them when a project has none
        const modalRole = document.getElementById("modalRole");
        modalRole.textContent = project.role ? `My role: ${project.role}` : "";
        modalRole.classList.toggle("d-none", !project.role);

        const modalImpact = document.getElementById("modalImpact");
        modalImpact.textContent = project.impact || "";
        modalImpact.classList.toggle("d-none", !project.impact);

        document.getElementById("modalHighlights").innerHTML =
            project.highlights.map(h => `<li>${h}</li>`).join("");
        document.getElementById("modalTech").innerHTML =
            project.technologies.map(t => `<span>${t}</span>`).join("");

        // Only show the live site button for projects that have a link
        const modalLink = document.getElementById("modalLink");
        modalLink.classList.toggle("d-none", !project.link);
        modalLink.href = project.link || "#";

        bootstrap.Modal.getOrCreateInstance(document.getElementById("projectModal")).show();
    });
}

// count-up animation for impact stats
const counters = document.querySelectorAll(".stat-number");

counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || "";
    let current = 0;
    const step = Math.ceil(target / 40);

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        counter.textContent = current.toLocaleString("en-US") + suffix;
    }, 30);
});

// ===== CONTACT PAGE =====
const copyBtn = document.getElementById("copyEmailBtn");

if (copyBtn) {
    copyBtn.addEventListener("click", () => {
        const email = copyBtn.dataset.email;

        navigator.clipboard.writeText(email).then(() => {
            // Show the toast
            const toast = bootstrap.Toast.getOrCreateInstance(document.getElementById("copyToast"));
            toast.show();

            // Briefly change the button text
            copyBtn.innerHTML = `<i class="bi bi-check2"></i> Copied!`;
            setTimeout(() => {
                copyBtn.innerHTML = `<i class="bi bi-clipboard"></i> Copy Email`;
            }, 2000);
        });
    });
}