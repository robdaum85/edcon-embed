import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) throw new Error("App não encontrado.");

type Metric = {
  value: string;
  label: string;
};

type CardItem = {
  title: string;
  description?: string;
};

const metrics: Metric[] = [
  { value: "52", label: "ações formativas realizadas" },
  { value: "10.070", label: "participantes no período" },
  { value: "582", label: "horas-aula acumuladas" },
  { value: "+30", label: "parceiros institucionais" },
  { value: "22", label: "espaços utilizados" },
];

const axes: CardItem[] = [
  { title: "Educação para o consumo" },
  { title: "Formação de fiscais" },
  { title: "Fortalecimento dos Procons" },
  { title: "Integração institucional" },
  { title: "Produção de conhecimento" },
];

const knowledge: CardItem[] = [
  { title: "CDC Comentado" },
  { title: "Educação Financeira da Família" },
  { title: "Consumidor a Bordo" },
];

const expansion: CardItem[] = [
  {
    title: "Cursos regulares",
    description: "Ampliação das ações de capacitação e educação para o consumo.",
  },
  {
    title: "Circuito do Consumidor",
    description: "Capacitações presenciais nas regiões administrativas do estado.",
  },
  {
    title: "Plataforma digital",
    description: "Ensino síncrono e assíncrono para ampliar o acesso à formação.",
  },
  {
    title: "Procon Mirim",
    description: "Educação para o consumo voltada a crianças do ensino fundamental.",
  },
];

const renderMetric = (metric: Metric): string => `
  <article class="metric reveal">
    <strong>${metric.value}</strong>
    <span>${metric.label}</span>
  </article>
`;

const renderCard = (item: CardItem): string => `
  <article class="card reveal">
    <h3>${item.title}</h3>
    ${item.description ? `<p>${item.description}</p>` : ""}
  </article>
`;

app.innerHTML = `
  <main class="page">
    <section class="hero">
      <div class="container">
        <div class="hero__wrap">
          <div class="hero__content reveal">
            <span class="eyebrow">Escola de Governo</span>
            <h1>EDCONRJ</h1>
            <p class="lead">
              Escola Estadual de Defesa do Consumidor Ministro Waldemar Zveiter,
              vinculada à Secretaria de Estado de Defesa do Consumidor do Estado do Rio de Janeiro.
            </p>
            <p class="muted">
              Criada em 2024, a EDCON atua na formação, qualificação técnica e disseminação
              de conhecimento para fortalecer a política pública de defesa do consumidor.
            </p>
          </div>

          <div class="hero__media reveal reveal-delay-1">
            <img
              src="https://kngofnnx.com/wp-content/uploads/2026/04/edcon.png"
              alt="EDCONRJ"
              class="hero__image"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container narrow">
        <div class="panel reveal">
          <span class="eyebrow">Institucional</span>
          <h2>O que é a EDCON</h2>
          <p>
            Mais do que uma escola, a EDCON é uma estrutura estratégica voltada a formar
            quem protege, educar quem consome e integrar o Sistema Estadual de Defesa do Consumidor.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container narrow">
        <div class="panel reveal">
          <span class="eyebrow">Missão</span>
          <h2>Fortalecer a política pública de defesa do consumidor</h2>
          <p>
            Por meio da formação, capacitação e desenvolvimento de servidores públicos,
            membros do Sistema de Defesa do Consumidor e da sociedade em geral.
          </p>
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <div class="section__header reveal">
          <span class="eyebrow">Atuação</span>
          <h2>Eixos de Atuação</h2>
        </div>

        <div class="grid grid--5">
          ${axes.map(renderCard).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section__header reveal">
          <span class="eyebrow">Resultados</span>
          <h2>EDCON em números</h2>
        </div>

        <div class="metrics">
          ${metrics.map(renderMetric).join("")}
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <div class="section__header reveal">
          <span class="eyebrow">Conhecimento</span>
          <h2>Produção de Conhecimento</h2>
          <p>
            Desenvolvimento de materiais educativos acessíveis, com linguagem simples
            e orientação prática, voltados à educação para o consumo e à cidadania.
          </p>
        </div>

        <div class="grid grid--3">
          ${knowledge.map(renderCard).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section__header reveal">
          <span class="eyebrow">Expansão</span>
          <h2>Próximos passos</h2>
        </div>

        <div class="grid grid--4">
          ${expansion.map(renderCard).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container narrow">
        <div class="impact reveal">
          <span class="eyebrow eyebrow--light">Impacto</span>
          <h2>Importância para o Estado</h2>
          <p>
            A EDCON consolida-se como política pública estruturante, fortalecendo os Procons,
            ampliando a eficiência da fiscalização e promovendo consumidores mais informados.
          </p>
        </div>
      </div>
    </section>
  </main>
`;

const reveals = document.querySelectorAll<HTMLElement>(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

reveals.forEach((element) => observer.observe(element));