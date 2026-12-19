/* =====================================================================
   SANDEHEP S S — PORTFOLIO  |  script.js

   WHAT TO EDIT
   ------------
   1. Skills & percentages ........ CONFIG.skills   (just below)
   2. Project details ............. CONFIG.projects (just below)
   Everything under the "DO NOT EDIT" line is the site's behaviour.

   Other content (name, bio, internships, education, contact) is in index.html.
   Photo: replace photo.jpg in this folder (keep the file name).
   Colours and fonts: top of style.css (the :root block).
   ===================================================================== */

const CONFIG = {

  /* ---------------------------------------------------------------
     SKILLS
     Format:  ["Skill name", percentage]
     - Add a skill: copy a line and change it.
     - Remove a skill: delete its line.
     - Add a category: copy a whole { category: ..., items: [...] } block.
     --------------------------------------------------------------- */
  skills: [
    {
      category: "Data Science & ML",
      items: [
        ["Python", 90],
        ["scikit-learn", 80],
        ["TensorFlow", 70],
        ["CNN (Xception)", 70],
        ["Transfer Learning", 70]
      ]
    },
    {
      category: "Data Handling",
      items: [
        ["Data Cleaning", 80],
        ["Data Preprocessing", 80],
        ["Feature Scaling", 75],
        ["Encoding", 75],
        ["Class Balancing", 70]
      ]
    },
    {
      category: "Analytics & BI",
      items: [
        ["SQL / MySQL", 80],
        ["Power BI", 70],
        ["Microsoft Excel", 75],
        ["Pivot Tables", 70],
        ["Data Visualization", 75]
      ]
    },
    {
      category: "UI/UX Design",
      items: [
        ["Figma", 80],
        ["Wireframing", 80],
        ["Prototyping", 75],
        ["User Flows", 75],
        ["UI Design", 80]
      ]
    },
    {
      category: "Frontend",
      items: [
        ["HTML5", 99],
        ["CSS3", 99],
        ["JavaScript (Basics)", 50],
        ["Bootstrap", 70],
        ["Responsive Design", 95],
        ["Mobile-First Development", 95]
      ]
    },
    {
      category: "Backend",
      items: [
        ["Flask", 70],
        ["PHP", 65],
        ["MySQL (CRUD)", 70]
      ]
    },
    {
      category: "Tools",
      items: [
        ["Git", 70],
        ["GitHub", 90],
        ["VS Code", 100],
        ["Linux", 60],
        ["GoDaddy Hosting & DNS", 75]
      ]
    }
  ],

  /* ---------------------------------------------------------------
     PROJECTS
     Keep this ORDER: 1) Retinal  2) VYBE  3) OD Tracker.
     It matches the three wallet cards in index.html.
     "link" is optional: leave it "" for no button.
     --------------------------------------------------------------- */
  projects: [
    {
      title: "Retinal Image Analysis",
      subtitle: "Five-Class Eye Disease Detection",
      type: "Full-Stack Machine Learning Application",
      tech: ["Python", "CNN", "TensorFlow", "HTML", "CSS", "Bootstrap", "JavaScript"],
      points: [
        "Built a deep-learning web application that classifies retinal fundus images across five disease categories: DR, MH, ODC, DN and ARMD.",
        "Designed a CNN-based multi-class classification model using transfer learning.",
        "Applied image augmentation and class balancing to address imbalanced medical datasets.",
        "Developed a responsive web interface to upload retinal images and receive predictions."
      ],
      link: ""
    },
    {
      title: "VYBE Fitness Studio",
      subtitle: "Live Production Website",
      type: "Responsive, mobile-first website · live with real paying customers",
      tech: ["HTML", "CSS", "JavaScript", "GoDaddy"],
      points: [
        "Designed and developed a fully responsive, mobile-first website for a fitness studio.",
        "Website is live and serving real paying customers.",
        "Implemented smooth-scroll animations.",
        "Integrated enquiry and contact functionality to generate leads.",
        "Independently managed domain configuration, DNS, hosting and deployment."
      ],
      link: "https://vybefitnessstudio.com"
    },
    {
      title: "OD Tracker",
      subtitle: "Student Leave Management System",
      type: "Full-Stack Web Application",
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      points: [
        "Developed a portal where students submit on-duty leave requests and faculty approve or reject them.",
        "Designed a normalized MySQL database to manage leave history.",
        "Implemented automated faculty-level reporting.",
        "Added session-based authentication with separate student and faculty dashboards."
      ],
      link: ""
    }
  ]
};

/* =====================================================================
   DO NOT EDIT BELOW THIS LINE (site behaviour)
   ===================================================================== */

/* Makes text safe to put inside HTML */
const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/* ---------- 1. Skills: build the bars, animate when scrolled into view ---------- */
function renderSkills() {
  const grid = document.getElementById("skillgrid");

  grid.innerHTML = CONFIG.skills.map((group) => {
    const rows = group.items.map(([name, level], i) =>
      '<div class="skill-box"><span class="title">' + esc(name) + '</span>' +
      '<div class="skill-bar"><span class="skill-per" style="--w:' + level + '%;transition-delay:' + (i * 0.08).toFixed(2) + 's">' +
      '<span class="tooltip">' + level + '%</span></span></div></div>'
    ).join("");
    return '<div class="sk-container"><h3>' + esc(group.category) + '</h3>' + rows + '</div>';
  }).join("");

  const boxes = grid.querySelectorAll(".sk-container");
  const showAll = () => boxes.forEach((b) => b.classList.add("sk-in"));

  try {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("sk-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    boxes.forEach((b) => observer.observe(b));
  } catch (err) {
    showAll();
  }
}

/* ---------- 2. Projects: show all details, wallet cards jump to them ---------- */
function projectHTML(p) {
  const chips = p.tech.map((t) => "<li>" + esc(t) + "</li>").join("");
  const points = p.points.map((t) => "<li>" + esc(t) + "</li>").join("");
  const button = p.link
    ? '<a class="btn" href="' + esc(p.link) + '" target="_blank" rel="noopener">Visit Live Website ↗</a>'
    : "";
  return '<h3>' + esc(p.title) + '</h3><p class="sub">' + esc(p.subtitle) + '</p><p class="ty">' + esc(p.type) +
         '</p><ul class="chips">' + chips + '</ul><ul class="d">' + points + '</ul>' + button;
}

function renderProjects() {
  const box = document.getElementById("detail");
  const cards = document.querySelectorAll(".wl-card");

  box.innerHTML = CONFIG.projects.map((p, i) =>
    '<article class="panel' + (p.link ? " vy" : "") + '" id="pj' + i + '">' +
    '<div class="num">PROJECT 0' + (i + 1) + (p.link ? " · LIVE" : "") + '</div>' +
    projectHTML(p) + '</article>'
  ).join("");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const target = document.getElementById("pj" + card.dataset.p);
      cards.forEach((c) => c.classList.toggle("sel", c === card));
      document.querySelectorAll(".pd .panel").forEach((a) => a.classList.toggle("hl", a === target));
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}

/* ---------- 3. Internship numbers (the animated "15" and "30") ---------- */
/* Each digit is a drawn shape. Available digits: 0, 1, 3, 5 */
const DIGITS = {
  "3": '<path class="face__eye-lid" d="M 40 30 L 130 30 L 80 110 C 125 105 150 140 145 170 C 140 205 95 230 40 215"/>',
  "0": '<rect class="face__eye-lid" x="185" y="30" width="90" height="200" rx="4" ry="4"/>',
  "1": '<path class="face__eye-lid" d="M 65 75 L 115 30 L 115 230"/>',
  "5": '<path class="face__eye-lid" d="M 275 30 L 200 30 L 190 115 C 210 100 250 100 268 125 C 290 160 275 215 230 225 C 210 230 195 222 188 212"/>'
};

function renderNumbers() {
  document.querySelectorAll("[data-n]").forEach((el) => {
    const n = el.dataset.n;
    el.innerHTML =
      '<svg class="face" viewBox="0 0 320 380" aria-hidden="true">' +
      '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="25">' +
      '<g class="face__eyes" transform="translate(0,112.5)">' + DIGITS[n[0]] + '</g>' +
      '<g class="face__eyes" transform="translate(0,112.5)">' + DIGITS[n[1]] + '</g>' +
      '<g transform="translate(65,334)" stroke-dasharray="102 102">' +
      '<path class="face__mouth-left" d="M 0 30 C 0 30 40 0 95 0"/>' +
      '<path class="face__mouth-right" d="M 95 0 C 150 0 190 30 190 30"/></g>' +
      '</g></svg>';
  });
}

/* ---------- 4. Navigation: smooth scroll + highlight current section ---------- */
function setupNav() {
  const links = document.querySelectorAll(".menu a");
  const sections = [].slice.call(document.querySelectorAll("section"));
  let waiting = false;
  let lockUntil = 0; /* pause highlight updates while a click-scroll is running */

  const highlight = (id) => links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));

  function update() {
    waiting = false;
    if (lockUntil > Date.now()) return;
    const line = window.innerHeight * 0.4;
    let current = sections[0].id;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) current = s.id; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    highlight(current);
  }

  window.addEventListener("scroll", () => {
    if (!waiting) { waiting = true; requestAnimationFrame(update); }
  }, { passive: true });

  links.forEach((a) => {
    a.addEventListener("click", (event) => {
      const target = document.getElementById(a.getAttribute("href").slice(1));
      if (!target) return;
      event.preventDefault();
      lockUntil = Date.now() + 1000;
      highlight(target.id);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(update, 1050);
      try { history.replaceState(null, "", "#" + target.id); } catch (err) { /* ignore */ }
    });
  });

  update();
}

/* ---------- Start everything ---------- */
renderNumbers();
renderSkills();
renderProjects();
setupNav();
