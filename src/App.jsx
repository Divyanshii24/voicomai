const useCases = [
  {
    icon: '⚙',
    title: 'Customer Support Automation',
    description: 'Deflect repetitive tickets, route complex ones instantly, and keep response times under a minute.',
    stat: '−38% cost per ticket'
  },
  {
    icon: '📈',
    title: 'Lead Qualification at Scale',
    description: 'Score and route inbound leads automatically so sales only talks to people ready to buy.',
    stat: '4.2x faster response'
  },
  {
    icon: '📄',
    title: 'Operations & Back-Office',
    description: 'Automate invoicing, reporting, and data entry that quietly eats hours every week.',
    stat: '142 hrs saved / week'
  },
  {
    icon: '🛒',
    title: 'Retail & D2C Personalization',
    description: 'Personalize offers and inventory decisions without hiring a data science team.',
    stat: '+22% repeat purchase'
  },
  {
    icon: '🏗',
    title: 'Onboarding & Training',
    description: 'Get new hires productive faster with AI-guided onboarding flows and instant Q&A.',
    stat: '61% faster ramp-up'
  },
  {
    icon: '🔍',
    title: 'Market & Competitor Intel',
    description: 'Track competitor moves and market shifts automatically, summarized weekly for leadership.',
    stat: '5 hrs saved on research'
  }
];

const insights = [
  {
    tag: 'Case Study',
    title: 'How a 40-person logistics firm cut support costs by 38% in one quarter',
    description: 'A breakdown of the rollout, the resistance they hit, and the exact automation stack used.',
    meta: 'ROI & Case Studies · 7 min read',
    featured: true
  },
  {
    tag: 'Playbook',
    title: 'The 90-day AI adoption roadmap for SMEs',
    description: "A practical sequencing guide so automation doesn't stall after the pilot.",
    meta: 'Automation · 5 min'
  },
  {
    tag: 'Industry',
    title: 'AI in retail: where the margin actually comes from',
    description: 'Personalization isn’t the win — inventory and returns are.',
    meta: 'Industry Solutions · 6 min'
  }
];

const caseStudies = [
  {
    title: 'Support automation for a growing SaaS team',
    description: 'Reduced support backlog by 55% while improving customer satisfaction and first-response time.',
    result: '55% backlog reduction'
  },
  {
    title: 'AI-driven lead routing for a B2B services firm',
    description: 'Automated qualification cut sales cycles and increased conversion velocity by 30%.',
    result: '30% faster conversion'
  },
  {
    title: 'Finance workflow automation for a retail brand',
    description: 'Turned manual expense reconciliation into a single-click process, freeing finance for analysis.',
    result: '24 hrs reclaimed / week'
  }
];

function App() {
  return (
    <>
      <header>
        <div className="nav wrap">
          <div className="logo">
            <span className="logo-dot" />vai<span style={{ opacity: 0.5 }}>.in</span>
          </div>
          <nav className="nav-links">
            <a href="#usecases">Use Cases</a>
            <a href="#insights">Insights</a>
            <a href="#case-studies">Case Studies</a>
            <a href="#roi">ROI Calculator</a>
            <a href="#about">About</a>
          </nav>
          <a href="#demo" className="nav-cta">
            Book a Demo
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner wrap">
          <div>
            <span className="eyebrow">● AI for Business — Built for Outcomes</span>
            <h1>
              Automation that pays for itself in <em>weeks</em>, not roadmaps.
            </h1>
            <p className="sub">
              We help founders and operations leaders turn AI from a slide in a deck into a line item on the P&amp;L — with use cases, ROI breakdowns, and implementation playbooks built for real teams.
            </p>
            <div className="hero-ctas">
              <a href="#usecases" className="btn-primary">
                Explore Use Cases
              </a>
              <a href="#insights" className="btn-secondary">
                Read the Insights
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="panel">
              <div className="panel-head">
                <span>Automation Snapshot</span>
                <span>Live</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Hours saved / week</span>
                <span className="metric-value up">142</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Support cost reduced</span>
                <span className="metric-value amber">38%</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Leads auto-qualified</span>
                <span className="metric-value">1,204</span>
              </div>
              <div style={{ marginTop: 6 }}>
                <div className="metric-label" style={{ marginBottom: 6 }}>
                  Implementation progress
                </div>
                <div className="panel-bar">
                  <i style={{ width: '72%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ledger" aria-hidden="true">
          <div className="ledger-track">
            <span className="ledger-item">
              <b>+38%</b> support cost cut <span className="tag">· retail SME</span>
            </span>
            <span className="ledger-item">
              <b>142 hrs</b> saved weekly <span className="tag">· logistics co.</span>
            </span>
            <span className="ledger-item">
              <b>4.2x</b> lead response speed <span className="tag">· SaaS startup</span>
            </span>
            <span className="ledger-item">
              <b>₹18L</b> saved annually <span className="tag">· D2C brand</span>
            </span>
            <span className="ledger-item">
              <b>61%</b> faster onboarding <span className="tag">· fintech</span>
            </span>
            <span className="ledger-item">
              <b>+38%</b> support cost cut <span className="tag">· retail SME</span>
            </span>
            <span className="ledger-item">
              <b>142 hrs</b> saved weekly <span className="tag">· logistics co.</span>
            </span>
            <span className="ledger-item">
              <b>4.2x</b> lead response speed <span className="tag">· SaaS startup</span>
            </span>
            <span className="ledger-item">
              <b>₹18L</b> saved annually <span className="tag">· D2C brand</span>
            </span>
            <span className="ledger-item">
              <b>61%</b> faster onboarding <span className="tag">· fintech</span>
            </span>
          </div>
        </div>
      </section>

      <section className="cases" id="usecases">
        <div className="wrap">
          <div className="section-head">
            <span className="section-eyebrow">Where it works</span>
            <h2>AI use cases built for business outcomes</h2>
            <p>Not research demos — operational playbooks teams are running today, with the ROI math shown upfront.</p>
          </div>
          <div className="case-grid">
            {useCases.map((item) => (
              <div className="case-card" key={item.title}>
                <div className="case-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="case-stat">{item.stat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="case-studies" id="case-studies">
        <div className="wrap">
          <div className="section-head">
            <span className="section-eyebrow">Case Studies</span>
            <h2>Real results, real transformations</h2>
            <p>Stories from teams that moved from pilot to ROI with AI workflows that scale.</p>
          </div>
          <div className="case-grid">
            {caseStudies.map((caseStudy) => (
              <div className="case-card" key={caseStudy.title}>
                <div className="case-icon">✅</div>
                <h3>{caseStudy.title}</h3>
                <p>{caseStudy.description}</p>
                <span className="case-stat">{caseStudy.result}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="insights" id="insights">
        <div className="wrap">
          <div className="section-head">
            <span className="section-eyebrow">Insights</span>
            <h2>ROI breakdowns, case studies, and playbooks</h2>
            <p>Written for decision-makers, not engineers — what to automate, what it costs, and what it returns.</p>
          </div>
          <div className="insight-grid">
            {insights.map((insight) => (
              <div className={`insight-card${insight.featured ? ' featured' : ''}`} key={insight.title}>
                <div className="insight-thumb">
                  <span className="tag-chip">{insight.tag}</span>
                </div>
                <div className="insight-body">
                  <h3>{insight.title}</h3>
                  <p>{insight.description}</p>
                  <div className="insight-meta">{insight.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter" id="roi">
        <div className="wrap">
          <h2>Get one ROI-backed AI use case every week</h2>
          <p>No hype, no jargon — just what worked, what it cost, and what it returned. Join operators already reading.</p>
          <form className="signup-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="you@company.com" required />
            <button type="submit">Subscribe</button>
          </form>
          <p className="fine">Free, weekly, unsubscribe anytime.</p>
        </div>
      </section>

      <footer>
        <div className="wrap footer-grid">
          <div>
            <div className="footer-logo">vai.in</div>
            <p>AI for Business — use cases, automation strategy, and ROI-focused insights for founders and operators.</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <a href="#usecases">Use Cases</a>
            <a href="#insights">Insights</a>
            <a href="#case-studies">Case Studies</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#demo">Partnerships</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-col">
            <h4>Ecosystem</h4>
            <a href="#">vai.ai — Product</a>
            <a href="#">vai.in — AI News</a>
            <a href="#">vai.com — Engineering</a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© 2026 vai.in — Part of the Vai ecosystem</span>
          <span>Privacy · Terms</span>
        </div>
      </footer>
    </>
  );
}

export default App;
