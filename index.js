const projects = [
  {
    title: "ADVT Public Platform",
    desc: "Public-facing platform for a VT autonomous drone delivery team.",
    tech: "HTML, CSS, JS, Supabase, Vercel",
    image: "assets/advt.png",
    status: "live",
    link:"https://www.advt.design/",
    caseStudy: `
      <section>
        <h3>Overview</h3>
        <p>
          Public platform used for recruitment, transparency, and sponsor visibility.
          Built to be updated by non-technical admins.
        </p>
      </section>

      <section>
        <h3>Architecture Snapshot</h3>
        <ul>
          <li>Static frontend deployed on Vercel</li>
          <li>Supabase for auth, database, and file storage</li>
          <li>Admin dashboard pushes public updates</li>
        </ul>
      </section>

      <section>
        <h3>Hard Problems Solved</h3>
        <ul>
          <li>Separating public vs internal data safely</li>
          <li>Admin-driven content without rebuilds</li>
          <li>Performance with heavy media content</li>
        </ul>
      </section>
    `
  },
  {
  title: "ADVT Operations Dashboard",
  desc: "Internal admin system for operations, safety, and analytics (restricted access).",
  tech: "Node.js, Supabase, RBAC, Analytics",
  image: "assets/advt-dashboard.png",
  status: "internal",
  link: null,
  caseStudy: `
    <section>
      <h3>Overview</h3>
      <p>
        Internal operations dashboard built for the ADVT leadership team.
        Not publicly accessible by design.
      </p>
    </section>

    <section>
      <h3>Architecture Snapshot</h3>
      <ul>
        <li>Node.js API with role-based access control</li>
        <li>Supabase Postgres with Row Level Security</li>
        <li>Internal analytics without third-party trackers</li>
        <li>PDF export & compliance tooling</li>
      </ul>
    </section>

    <section>
      <h3>Hard Problems Solved</h3>
      <ul>
        <li>Permission-safe admin actions</li>
        <li>Audit-ready data pipelines</li>
        <li>Usable UX for non-technical operators</li>
      </ul>
    </section>

    <section>
      <h3>Access</h3>
      <p>
        This system is restricted to authorized team members.
        Architecture and implementation are demonstrated here instead.
      </p>
    </section>
  `
  },
  {
    title: "Pebble",
    desc: "Gamified learning platform with AI-generated quizzes and multiplayer games.",
    tech: "Full-stack Web, AI APIs, Game Logic",
    image: "assets/pebble.png",
    status: "active",
    link: "https://pebble-eight.vercel.app/",
    caseStudy: `
      <section>
        <h3>Overview</h3>
        <p>
          Learning platform combining notes, quizzes, and games into a single loop.
        </p>
      </section>

      <section>
        <h3>Architecture Snapshot</h3>
        <ul>
          <li>AI services for quiz generation</li>
          <li>Game logic synced across clients</li>
          <li>Persistent progress & rewards</li>
        </ul>
      </section>

      <section>
        <h3>Hard Problems Solved</h3>
        <ul>
          <li>Preventing shallow gamification</li>
          <li>Scaling quiz generation cost-effectively</li>
          <li>Designing incentives that actually help learning</li>
        </ul>
      </section>
    `
  },
  {
    title: "Multiplayer Finance Trivia",
    desc: "Real-time multiplayer trivia game focused on financial literacy.",
    tech: "Real-time State, Multiplayer Logic",
    image: "assets/trivia.png",
    status: "archived",
    link: "https://personal-finance-multiplayer-trivia.onrender.com",
    caseStudy: `
      <section>
        <h3>Status</h3>
        <p>
          This project has been shut down. It is included to demonstrate real-time
          multiplayer architecture and execution.
        </p>
      </section>

      <section>
        <h3>Architecture Snapshot</h3>
        <ul>
          <li>Server-authoritative game state</li>
          <li>Real-time synchronization</li>
          <li>Session-based multiplayer logic</li>
        </ul>
      </section>

      <section>
        <h3>Lessons Learned</h3>
        <ul>
          <li>Multiplayer complexity scales fast</li>
          <li>Operational cost matters early</li>
          <li>Killing projects is part of shipping</li>
        </ul>
      </section>
    `
  }
];

const grid = document.getElementById("projectGrid");

projects.forEach((p, i) => {
  const el = document.createElement("div");
  el.className = `project ${p.status === "archived" ? "archived" : ""}`;
  
  el.innerHTML = `
    <div class="project-image">
      <img src="${p.image}" />
    </div>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="meta">${p.tech}</div>
    <a href="#" onclick="openModal(${i}); return false;">View Case Study →</a>
  `;

  grid.appendChild(el);
});



function closeModal() {
  document.getElementById("projectModal").classList.remove("show");
}
function openModal(index) {
  const p = projects[index];

  let linkMarkup = "";

  if (p.status === "archived") {
    linkMarkup = `
      <span class="modal-note archived">
        Project shut down — archive only
      </span>
    `;
  } else if (p.status === "internal") {
    linkMarkup = `
      <span class="modal-note internal">
        Internal system — access restricted
      </span>
    `;
  } else if (p.link) {
    linkMarkup = `
      <a class="modal-link" href="${p.link}" target="_blank">
        View Live Project →
      </a>
    `;
  }

  document.getElementById("modalBody").innerHTML = `
    <div class="modal-header">
      <h3>${p.title}</h3>
      ${linkMarkup}
    </div>
    ${p.caseStudy}
  `;

  document.getElementById("projectModal").classList.add("show");
}
