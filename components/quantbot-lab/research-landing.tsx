import { ResearchDemo } from "./research-demo";
import { HeroOrbit } from "./hero-orbit";
import { Reveal } from "./reveal";
import { LabMotion, ResearchFaq, SimulationStory, WorkflowExplorer } from "./research-story";
import s from "./research-landing.module.css";
import hero from "./research-hero.module.css";

const method = [
  {
    number: "01",
    title: "Preparar datos",
    copy: "Ordená series históricas de mercados cripto. Separá desde el inicio los datos de ajuste de los que vas a reservar para evaluar.",
  },
  {
    number: "02",
    title: "Probar las reglas",
    copy: "Simulá cómo se habría comportado una estrategia y tené en cuenta el costo de operar, en vez de mirar solo la curva.",
  },
  {
    number: "03",
    title: "Evaluar por separado",
    copy: "Medí las reglas en un período que no usaste para ajustarlas. Un buen resultado en el histórico no garantiza que se repita.",
  },
];

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
      {down ? <path d="M8 2.7v10.6m-4-4 4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M2.7 8h10.6m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

function OrbitMark() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 120 120" width="30" height="30">
      <path d="M84.24 94.31A45.5 45.5 0 1 1 95.22 32.06" stroke="#EDF2F4" strokeWidth="8" strokeLinecap="round" />
      <path d="M73 69 94 90 110 106" stroke="#79C8CB" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ResearchLanding() {
  return (
    <div lang="es-AR" className={s.site}>
      <LabMotion />
      <header className={s.masthead}>
        <div className={s.width + " " + s.headerInner}>
          <a className={s.wordmark} href="#main" aria-label="QuantBot, inicio"><OrbitMark /><span>QuantBot</span></a>
          <nav className={s.nav} aria-label="Secciones de QuantBot">
            <a href="#flujo">Flujo</a>
            <a className={s.methodNav} href="#metodo">Método</a>
            <a className={s.simNav} href="#simulacion">Simulación</a>
            <a href="#demo">Demo <Arrow /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className={hero.heroScene} aria-labelledby="hero-title">
          <HeroOrbit />
          <div className={s.width + " " + hero.heroGrid}>
          <div className={hero.heroCopy}>
            <Reveal><p className={hero.heroIndex}>INVESTIGACIÓN CUANTITATIVA <small> / LAB 01</small></p></Reveal>
            <Reveal delay={0.08}><h1 id="hero-title" className={hero.heroTitle}>Probá ideas de trading <span>antes de arriesgar capital.</span></h1></Reveal>
            <Reveal delay={0.17}><p className={hero.heroLede}>QuantBot es un laboratorio en Python para probar estrategias con datos históricos, incorporar costos y evaluar con datos que no usaste para ajustarlas.</p></Reveal>
            <Reveal delay={0.24}>
              <div className={s.actions}>
              <a href="#demo" className={s.primary}>Ver la demo <Arrow /></a>
              <a href="#metodo" className={s.secondary}>Cómo funciona <Arrow down /></a>
            </div>
            <p className={hero.instrumentNote}>Datos de ejemplo · Sin trading en vivo ni capital real</p>
            </Reveal>
          </div>
          <Reveal delay={0.14}><ResearchDemo /></Reveal>
          </div>
        </section>

        <WorkflowExplorer />

        <section id="metodo" className={s.method} aria-labelledby="method-title">
          <div className={s.width}>
            <Reveal onScroll>
            <p className={s.kicker}><i aria-hidden="true" /> MÉTODO</p>
            <div className={s.methodHeader}>
              <h2 id="method-title">De una hipótesis a una prueba.</h2>
              <p>El objetivo es saber qué evaluaste, con qué datos y qué límites tiene el resultado.</p>
            </div>
            </Reveal>
            <Reveal onScroll delay={0.09}>
            <ol className={s.steps} aria-label="Pasos de investigación">
              {method.map(({ number, title, copy }) => (
                <li key={number}>
                  <Reveal onScroll delay={(Number(number) - 1) * 0.105}>
                    <span aria-hidden="true" className={s.stepNumber}>{number}</span>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            </Reveal>
          </div>
        </section>
        <SimulationStory />
        <ResearchFaq />
      </main>

      <footer className={s.footer}>
        <div className={s.width + " " + s.footerInner}>
          <div><p className={s.footerBrand}><OrbitMark /><span>QuantBot</span></p><a href="https://operia.website">Un proyecto de Operia <Arrow /></a></div>
          <p>Herramienta de investigación. No es asesoramiento financiero ni una recomendación de inversión.</p>
        </div>
      </footer>
    </div>
  );
}
