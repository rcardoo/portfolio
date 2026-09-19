// PERSONALIZE AQUI: troque apenas os dados abaixo pelo seu conteúdo.
const portfolio = {
  name: "José Ricardo Teixeira",
  role: "Desenvolvedor Full Stack | Ciência de Dados",
  initials: "JR",
  email: "josericardo.barras18@gmail.com",
  phone: "(86) 99570-5825",
  linkedin: "https://www.linkedin.com/in/josé-ricardo-teixeira-980301196",
  portfolioUrl: "https://ricardo-zeta.vercel.app",
  intro:
    "Transformo dados e ideias em soluções digitais — de aplicações web a modelos de inteligência artificial.",
  about:
    "Desenvolvedor em formação contínua, com conhecimentos em Python, JavaScript, React, SQL e desenvolvimento web. Uno minha base em Análise e Desenvolvimento de Sistemas ao aprofundamento em Ciência de Dados, Inteligência Artificial e desenvolvimento Full Stack.",
  location: "Fortaleza – CE",
  languages: "Português · Inglês (básico)",
  interests: "Desenvolvimento Web · Dados & IA",
  skills: [
    "Python",
    "JavaScript",
    "React.js",
    "SQL",
    "MongoDB",
    "HTML5",
    "CSS3",
    "Desenvolvimento Full Stack",
    "Aprendizado de Máquina",
    "Preparação e análise de dados",
    "Git",
    "GitHub",
  ],
  projects: [
    {
      title: "Fine-Tuning de LLM com GPT-2 e LoRA",
      description:
        "Projeto acadêmico de aprendizado de máquina para adaptar um modelo GPT-2 ao português. Envolveu preparação dos dados, divisão em treino/validação/teste, tokenização, treinamento, avaliação e análise dos resultados com técnicas de Fine-Tuning usando LoRA.",
      technologies: ["Python", "Machine Learning", "LoRA", "NLP"],
      link: "#",
    },
    {
      title: "TapCatGame — Jogo Interativo",
      description:
        "Aplicação web em React com mecânicas de coleção de personagens, raridades, moedas e loja. Criado para praticar desenvolvimento Front-End e lógica de aplicação.",
      technologies: ["React", "JavaScript", "Front-End"],
      link: "https://tapcat-v1.vercel.app",
    },
  ],
  experiences: [
    {
      period: "Em andamento",
      role: "Formação Full Stack",
      company: "Digital College · Geração Tech — Instituto Euvaldo Lodi (IEL)",
      description:
        "Formação realizada com bolsa integral do programa Geração Tech, voltada ao desenvolvimento web Full Stack e à construção de conhecimentos práticos em front-end e back-end.",
    },
    {
      period: "Em andamento",
      role: "Pós-graduação em Ciência de Dados",
      company: "Universidade de Fortaleza (UNIFOR)",
      description:
        "Aprofundamento em Ciência de Dados, Aprendizado de Máquina e Inteligência Artificial.",
    },
    {
      period: "Concluído em dez. 2025",
      role: "Análise e Desenvolvimento de Sistemas",
      company: "Unifacid",
      description:
        "Formação em desenvolvimento de software, lógica de programação, bancos de dados e desenvolvimento web.",
    },
  ],
};

const selectAll = (selector) => document.querySelectorAll(selector);

function fillPersonalData() {
  selectAll("[data-name]").forEach((element) => (element.textContent = portfolio.name));
  selectAll("[data-initials]").forEach((element) => (element.textContent = portfolio.initials));
  selectAll("[data-role]").forEach((element) => (element.textContent = portfolio.role));
  selectAll("[data-intro]").forEach((element) => (element.textContent = portfolio.intro));
  selectAll("[data-about]").forEach((element) => (element.textContent = portfolio.about));
  selectAll("[data-location]").forEach((element) => (element.textContent = portfolio.location));
  selectAll("[data-languages]").forEach((element) => (element.textContent = portfolio.languages));
  selectAll("[data-interests]").forEach((element) => (element.textContent = portfolio.interests));
  selectAll("[data-email-link]").forEach((element) => (element.href = `mailto:${portfolio.email}`));
  selectAll("[data-linkedin]").forEach((element) => (element.href = portfolio.linkedin));
  selectAll("[data-portfolio]").forEach((element) => (element.href = portfolio.portfolioUrl));
  selectAll("[data-phone-link]").forEach((element) => {
    element.href = `tel:${portfolio.phone.replace(/[^\d+]/g, "")}`;
    element.textContent = portfolio.phone;
  });

  const copyButton = document.querySelector("#copy-email");
  copyButton.dataset.email = portfolio.email;
  document.title = `Portfólio | ${portfolio.name}`;
}

function renderSkills() {
  const skillList = document.querySelector("#skill-list");
  if (!skillList) return;

  skillList.innerHTML = portfolio.skills
    .map((skill) => `<span class="skill">${skill}</span>`)
    .join("");
}

function renderProjects() {
  const projectList = document.querySelector("#project-list");

  projectList.innerHTML = portfolio.projects
    .map(
      (project, index) => `
        <article class="project-card card">
          <div>
            <div class="project-number">${String(index + 1).padStart(2, "0")}</div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
          </div>
          <div class="project-footer">
            <div class="tags">
              ${project.technologies.map((technology) => `<span class="tag">${technology}</span>`).join("")}
            </div>
            <a class="project-link" href="${project.link}" ${project.link.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>
              Ver projeto →
            </a>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderExperiences() {
  const experienceList = document.querySelector("#experience-list");

  experienceList.innerHTML = portfolio.experiences
    .map(
      (item) => `
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <p class="timeline-meta">${item.period}</p>
          <h3>${item.role}</h3>
          <p class="timeline-company">${item.company}</p>
          <p class="timeline-description">${item.description}</p>
        </article>
      `,
    )
    .join("");
}

function setupMenu() {
  const button = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#navigation");

  const closeMenu = () => {
    button.classList.remove("open");
    nav.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
  };

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    button.classList.toggle("open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
  });

  selectAll(".nav-link").forEach((link) => link.addEventListener("click", closeMenu));
}

function setupActiveNavigation() {
  const sections = selectAll("main section[id]");
  const links = selectAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (!visible) return;

      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    { rootMargin: "-30% 0px -60%", threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
}

function setupTheme() {
  const button = document.querySelector("#theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.body.classList.add("dark");
  }

  const updateLabel = () => {
    const isDark = document.body.classList.contains("dark");
    button.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
  };

  updateLabel();
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("portfolio-theme", document.body.classList.contains("dark") ? "dark" : "light");
    updateLabel();
  });
}

function setupCopyEmail() {
  const button = document.querySelector("#copy-email");
  const feedback = document.querySelector("#copy-feedback");

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      feedback.textContent = "E-mail copiado!";
    } catch {
      feedback.textContent = button.dataset.email;
    }

    window.setTimeout(() => (feedback.textContent = ""), 2500);
  });
}

fillPersonalData();
renderSkills();
renderProjects();
renderExperiences();
setupMenu();
setupActiveNavigation();
setupTheme();
setupCopyEmail();
document.querySelector("#year").textContent = new Date().getFullYear();
