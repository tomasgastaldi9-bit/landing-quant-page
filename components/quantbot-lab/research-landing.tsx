import { MethodFlow } from "./method-flow";
import { ResearchDemo } from "./research-demo";
import { HeroOrbit } from "./hero-orbit";
import { Reveal } from "./reveal";
import { LabMotion, ResearchFaq, SimulationStory, WorkflowExplorer } from "./research-story";
import s from "./research-landing.module.css";
import hero from "./research-hero.module.css";

const method = [
  {
    number: "01",
    title: "Prepare the data",
    copy: "Organize historical crypto market data. Set aside an evaluation period before tuning the strategy.",
  },
  {
    number: "02",
    title: "Backtest the rules",
    copy: "Simulate how the strategy would have behaved, accounting for trading costs rather than looking at the curve alone.",
  },
  {
    number: "03",
    title: "Evaluate out of sample",
    copy: "Evaluate the rules on a period you did not use for tuning. Strong historical results may not repeat.",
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
    <div lang="en" className={s.site}>
      <LabMotion />
      <header className={s.masthead}>
        <div className={s.width + " " + s.headerInner}>
          <a className={s.wordmark} href="#main" aria-label="QuantBot home"><OrbitMark /><span>QuantBot</span></a>
          <nav className={s.nav} aria-label="QuantBot sections">
            <a href="#flujo">Workflow</a>
            <a className={s.methodNav} href="#metodo">Method</a>
            <a className={s.simNav} href="#simulacion">Simulation</a>
            <a href="#demo">Demo <Arrow /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className={hero.heroScene} aria-labelledby="hero-title">
          <HeroOrbit />
          <div className={s.width + " " + hero.heroGrid}>
          <div className={hero.heroCopy}>
            <Reveal><p className={hero.heroIndex}>QUANTITATIVE RESEARCH <small> / LAB 01</small></p></Reveal>
            <Reveal delay={0.08}><h1 id="hero-title" className={hero.heroTitle}>Test trading ideas <span>before risking capital.</span></h1></Reveal>
            <Reveal delay={0.17}><p className={hero.heroLede}>QuantBot is a Python research lab for backtesting strategies, accounting for trading costs, and evaluating rules on data held out from tuning.</p></Reveal>
            <Reveal delay={0.24}>
              <div className={s.actions}>
              <a href="#demo" className={s.primary}>Try the demo <Arrow /></a>
              <a href="#metodo" className={s.secondary}>How it works <Arrow down /></a>
            </div>
            <p className={hero.instrumentNote}>Illustrative data · No live trading or real capital</p>
            </Reveal>
          </div>
          <Reveal delay={0.14}><ResearchDemo /></Reveal>
          </div>
        </section>

        <WorkflowExplorer />

        <section id="metodo" className={s.method} aria-labelledby="method-title">
          <div className={s.width}>
            <Reveal onScroll>
            <p className={s.kicker}><i aria-hidden="true" /> METHOD</p>
            <div className={s.methodHeader}>
              <h2 id="method-title">From hypothesis to evidence.</h2>
              <p>Know what you tested, which data you used, and what the results can tell you.</p>
            </div>
            </Reveal>
            <MethodFlow steps={method} />
          </div>
        </section>
        <SimulationStory />
        <ResearchFaq />
      </main>

      <footer className={s.footer}>
        <div className={s.width + " " + s.footerInner}>
          <div><p className={s.footerBrand}><OrbitMark /><span>QuantBot</span></p><a href="https://operia.website">A project by Operia <Arrow /></a></div>
          <p>For research only. Not financial advice or an investment recommendation.</p>
        </div>
      </footer>
    </div>
  );
}
