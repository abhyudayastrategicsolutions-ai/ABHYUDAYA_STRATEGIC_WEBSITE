const whatsapp = "https://wa.me/918770425379?text=Hello%20Abhyudaya%2C%20I%27d%20like%20to%20discuss%20my%20business%20requirements.";

export default function AboutPage() {
  return <main className="site-shell inner-page">
    <header className="site-header"><div className="container nav">
      <a className="brand" href="/"><span className="brand-mark">A</span><span>ABHYUDAYA<span>STRATEGIC SOLUTIONS</span></span></a>
      <nav className="nav-links"><a href="/about">About</a><a href="/services">Services</a><a href="/work">Our Work</a></nav>
      <a className="nav-cta" href="/contact">LET&apos;S TALK ↗</a>
    </div></header>
    <section className="inner-hero about-hero"><div className="container">
      <div className="eyebrow">WHO WE ARE · WHAT WE BELIEVE</div>
      <h1>More Than a Service Provider. <em>A Strategic Growth Partner.</em></h1>
      <p>We bring business thinking, technology and creative execution together to help organisations move forward with clarity and confidence.</p>
    </div></section>
    <section className="section"><div className="container about-detail-grid">
      <div><div className="section-kicker">ABOUT ABHYUDAYA</div><h2 className="section-heading">Built around <em>your business.</em></h2></div>
      <div><p className="section-intro">Abhyudaya Strategic Solutions works with businesses to understand their goals, identify challenges and build practical ways to grow. We connect strategic thinking with the people, platforms and execution needed to turn plans into progress.</p><p className="section-intro">Our work spans marketing, digital experiences, software, automation, dashboards and creative communication. Instead of treating every requirement as a standalone service, we look at the bigger picture and bring together the capabilities that best support each business.</p></div>
    </div></section>
    <section className="image-statement"><div className="image-statement-image"/><div className="image-statement-shade"/><div className="container image-statement-content"><span>OUR BELIEF</span><h2>Good businesses deserve<br/><em>thoughtful transformation.</em></h2><p>Meaningful progress begins with understanding the business before recommending the solution.</p></div></section>
    <section className="section"><div className="container">
      <div className="section-kicker">OUR PURPOSE</div><h2 className="section-heading">A clear direction. <em>Practical action.</em></h2>
      <div className="about-values-grid">
        <article><span>01 / VISION</span><h3>Make growth more intentional.</h3><p>Help businesses build stronger foundations, make informed decisions and unlock new opportunities through the thoughtful use of strategy and technology.</p></article>
        <article><span>02 / MISSION</span><h3>Connect thinking with execution.</h3><p>Understand each organisation's needs and bring together the right strategy, digital capabilities and creative implementation to address them.</p></article>
        <article><span>03 / APPROACH</span><h3>Start by listening.</h3><p>We first understand the context, then identify priorities, recommend a way forward and support implementation.</p></article>
      </div>
    </div></section>
    <section className="section founder-section"><div className="container founder-grid">
      <div className="founder-image" role="img" aria-label="Founder portrait placeholder"><span>FOUNDER PORTRAIT</span></div>
      <div><div className="section-kicker">LEADERSHIP</div><h2 className="section-heading">Meet the <em>Founder & CEO.</em></h2><h3 className="founder-name">Founder Name</h3><p className="section-intro">The vision behind Abhyudaya Strategic Solutions is to bring strategy, technology and creative problem-solving together to help businesses progress. This profile will be updated with the founder's background, experience, philosophy and leadership journey.</p><p className="founder-placeholder-note">Founder biography and portrait to be provided.</p></div>
    </div></section>
    <section className="cta-section"><div className="container cta-inner"><div><div className="section-kicker">YOUR NEXT STEP STARTS HERE</div><h2>Let&apos;s Build.</h2></div><a className="cta-button" href="/contact">START A CONVERSATION ↗</a></div></section>
    <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="/"><span className="brand-mark">A</span><span>ABHYUDAYA<span>STRATEGIC SOLUTIONS</span></span></a><span>© {new Date().getFullYear()} ABHYUDAYA STRATEGIC SOLUTIONS</span><div className="footer-links"><a href="/about">About</a><a href="/services">Services</a><a href="/work">Our Work</a></div></div></footer>
  </main>;
}