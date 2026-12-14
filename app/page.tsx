const services = [
  {
    number: "01",
    icon: "↗",
    title: "Performance Marketing",
    description: "Reach high-intent audiences, generate qualified leads and improve campaign performance through focused paid advertising and data-led optimisation."
  },
  {
    number: "02",
    icon: "◎",
    title: "Digital Marketing",
    description: "Build a stronger online presence with connected digital campaigns, audience targeting, channel planning and measurable marketing activity."
  },
  {
    number: "03",
    icon: "◉",
    title: "Social Media Management",
    description: "Create a consistent and engaging social presence through content calendars, platform management, community engagement and performance tracking."
  },
  {
    number: "04",
    icon: "✳",
    title: "Branding",
    description: "Shape a distinctive brand identity with clear positioning, visual direction, brand messaging and consistent communication."
  },
  {
    number: "05",
    icon: "▧",
    title: "Web Design",
    description: "Create modern, responsive and user-focused websites that communicate your value, build trust and turn visitors into enquiries."
  },
  {
    number: "06",
    icon: "⌕",
    title: "Search Engine Optimisation",
    description: "Improve your search visibility through technical SEO, on-page optimisation, keyword strategy and content improvements."
  },
  {
    number: "07",
    icon: "▣",
    title: "App Development",
    description: "Turn ideas into practical mobile and web applications designed around your users, workflows and business requirements."
  },
  {
    number: "08",
    icon: "⌘",
    title: "Software Development",
    description: "Build custom software and digital systems that solve operational challenges, connect processes and support business growth."
  },
  {
    number: "09",
    icon: "⌁",
    title: "AI Automation & Business Dashboards",
    description: "Reduce repetitive work and gain clearer business insights with AI-powered workflows, process automation and decision-ready dashboards."
  },
  {
    number: "10",
    icon: "▶",
    title: "Creative Design, Video & Advertising",
    description: "Bring your message to life through creative concepts, ad designs, product visuals, motion graphics, promotional videos and campaign assets."
  }
];

const process = [
  ["01", "Understand", "We start by understanding your business, goals and current challenges."],
  ["02", "Identify", "We find the gaps and opportunities that matter most."],
  ["03", "Recommend", "We shape a practical strategy around your priorities."],
  ["04", "Execute", "We bring the right people, tools and expertise together."],
  ["05", "Improve", "We review, refine and keep moving towards better outcomes."]
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#home" aria-label="ABSTAT home">
            <span className="brand-mark">A</span>
            <span>ABSTAT<span>STRATEGIC SOLUTIONS</span></span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#approach">Our Approach</a>
            <a href="#work">Our Work</a>
          </nav>
          <a className="nav-cta" href="https://wa.me/918770425379?text=Hello%20Abhyudaya%2C%20I%27d%20like%20to%20discuss%20my%20business%20requirements." target="_blank" rel="noopener noreferrer">LET&apos;S TALK <span>↗</span></a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">STRATEGY · TECHNOLOGY · GROWTH</div>
            <h1>Building Smarter Businesses. <em>Driving Meaningful Growth.</em></h1>
            <p className="hero-copy">
              We help businesses grow, strengthen their digital presence and streamline operations through strategic thinking, technology and creative execution.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="https://wa.me/918770425379?text=Hello%20Abhyudaya%2C%20I%27d%20like%20to%20discuss%20my%20business%20requirements." target="_blank" rel="noopener noreferrer">Let&apos;s Discuss Your Business <span>↗</span></a>
              <a className="button-link" href="#work">Explore Our Work <span>→</span></a>
            </div>
            <div className="hero-note">Strategy meets execution.</div>
          </div>
          <div className="hero-art" role="img" aria-label="Premium modern office with glass walls and warm architectural lighting">
            <div className="hero-image-overlay" />
            <div className="hero-image-caption"><span>01 / THE ABHYUDAYA APPROACH</span><strong>Space to think.<br/>Clarity to move.</strong></div>
            <div className="hero-image-tag">STRATEGY MEETS EXECUTION <b>↗</b></div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="container trust-inner">
          <span>Built around your business</span><strong>STRATEGY FIRST</strong><span>Technology with purpose</span><strong>EXECUTION THAT MATTERS</strong>
        </div>
      </div>

      <section className="image-statement" aria-label="A modern workspace">
        <div className="image-statement-image" />
        <div className="image-statement-shade" />
        <div className="container image-statement-content">
          <span>BUILT FOR WHAT'S NEXT</span>
          <h2>Good businesses deserve<br/><em>thoughtful transformation.</em></h2>
          <p>We bring business thinking, digital capability and creative execution into one connected partnership.</p>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container about-grid">
          <div>
            <div className="section-kicker">A LITTLE ABOUT ABSTAT</div>
            <h2 className="section-heading">More Than a Service Provider. <em>A Strategic Growth Partner.</em></h2>
          </div>
          <div>
            <p className="section-intro">
              Every business has a different starting point, a different set of challenges and a different idea of success. We bring strategy, technology and creative thinking together to help make progress practical.
            </p>
            <div className="about-aside">We don&apos;t begin with a list of services. We begin by understanding <span>what your business actually needs.</span></div>
          </div>
        </div>
      </section>

      <section className="section service-section" id="services">
        <div className="container">
          <div className="section-kicker">WHAT WE DO</div>
          <h2 className="section-heading">The right thinking. <em>The right execution.</em></h2>
          <p className="section-intro">A connected set of capabilities to help you move from business challenges to meaningful outcomes.</p>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-image" aria-hidden="true">
                  <span className="service-image-label">{service.number} / CAPABILITY</span>
                  <span className="service-image-arrow">↗</span>
                </div>
                <div className="service-card-content">
                  <div className="service-icon" aria-hidden="true">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="https://wa.me/918770425379?text=Hello%20Abhyudaya%2C%20I%27d%20like%20to%20discuss%20my%20business%20requirements." target="_blank" rel="noopener noreferrer">Discuss your requirement <span>↗</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="visual-break">
        <div className="visual-break-photo" />
        <div className="visual-break-copy"><span>FROM POSSIBILITY TO PROGRESS</span><h2>Make your next move<br/><em>your best move.</em></h2></div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-kicker">HOW WE CREATE VALUE</div>
          <h2 className="section-heading">Strategy building meets <em>implementation.</em></h2>
          <p className="section-intro">Good ideas need a clear direction — and the right execution to make them real.</p>
          <div className="split-section">
            <article className="split-card">
              <div className="section-kicker">01 / STRATEGY BUILDING</div>
              <h3>Know what needs to change.</h3>
              <p>We assess your current situation, understand your goals, identify bottlenecks and map a focused plan of action.</p>
            </article>
            <article className="split-card">
              <div className="section-kicker">02 / IMPLEMENTATION</div>
              <h3>Turn direction into progress.</h3>
              <p>From digital platforms and campaigns to automation and creative execution, we help put the plan into action.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="image-band" aria-label="Modern collaborative workspace">
        <div className="image-band-overlay" />
        <div className="container image-band-inner"><span>ONE PARTNER. CONNECTED CAPABILITIES.</span><strong>Think strategically.<br/>Build intelligently.<br/>Grow confidently.</strong></div>
      </section>

      <section className="section" id="approach">
        <div className="container">
          <div className="section-kicker">OUR APPROACH</div>
          <h2 className="section-heading">A thoughtful process. <em>Measurable progress.</em></h2>
          <div className="process">
            {process.map(([number, title, description]) => (
              <article className="process-step" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="container">
          <div className="section-kicker">SELECTED WORK</div>
          <h2 className="section-heading">Good work starts with <em>the right question.</em></h2>
          <div className="work-panel">
            <div>
              <h3>Let&apos;s talk about what you&apos;re building.</h3>
              <p>We&apos;re shaping this space around real projects, practical outcomes and the problems we help businesses solve. Our work stories will be added here as each case study is prepared.</p>
            </div>
            <a className="button-primary" href="https://wa.me/918770425379?text=Hello%20Abhyudaya%2C%20I%27d%20like%20to%20discuss%20my%20business%20requirements." target="_blank" rel="noopener noreferrer">Start a Conversation <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="container cta-inner">
          <div><div className="section-kicker">YOUR NEXT STEP STARTS HERE</div><h2>Let&apos;s Build What&apos;s Next.</h2></div>
          <a className="cta-button" href="https://wa.me/918770425379?text=Hello%20Abhyudaya%2C%20I%27d%20like%20to%20discuss%20my%20business%20requirements." target="_blank" rel="noopener noreferrer">LET&apos;S DISCUSS YOUR BUSINESS ↗</a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#home"><span className="brand-mark">A</span><span>ABSTAT<span>STRATEGIC SOLUTIONS</span></span></a>
          <span>© {new Date().getFullYear()} ABHYUDAYA STRATEGIC SOLUTIONS</span>
          <div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="https://wa.me/918770425379?text=Hello%20Abhyudaya%2C%20I%27d%20like%20to%20discuss%20my%20business%20requirements." target="_blank" rel="noopener noreferrer">Contact</a></div>
        </div>
      </footer>
    </main>
  );
}