export function IntroContent() {
  return (
    <>
      <header className="resume-header resume-header--centered intro-header">
        <p className="resume-header__banner">Hey, Down Here!</p>
      </header>
      <header className="resume-header resume-header--centered intro-header">
        <h1 className="resume-name">Hi, I&apos;m Hayden</h1>
        <p className="resume-title">Software Engineering · Cybersecurity</p>
        <div className="resume-contact intro-contact">
          <span>Valley Center, CA</span>
          <span>haydenckaufmann@gmail.com</span>
          <span><a href="https://www.linkedin.com/in/hayden-kaufmann" target="_blank" rel="noopener noreferrer">linkedin.com/in/hayden-kaufmann</a></span>
        </div>
        <p className="resume-header__tagline">&quot;If it ain&apos;t fixed, don&apos;t break it&quot;</p>
      </header>

      <section className="resume-section intro-section">
        <h2 className="resume-section__title">About</h2>
        <div className="resume-section__content intro-section__content">
          <ul className="intro-list">
            <li>Software Engineering graduate from Chapman University, minor in Information Security and Policy.</li>
            <li>Focus on building reliable systems and security-oriented work.</li>
            <li>Experience from SOC operations and capture-the-flag competitions to full-stack development and machine learning projects.</li>
          </ul>
        </div>
      </section>

      <section className="resume-section intro-section">
        <h2 className="resume-section__title">What I Do</h2>
        <div className="resume-section__content intro-section__content">
          <ul className="intro-list">
            <li><strong>Security &amp; operations:</strong> SOC analyst work—investigating alerts, vulnerability scanning, reviewing access and privileged activity, automating response workflows with scripting and custom Rust tooling.</li>
            <li><strong>Software &amp; systems:</strong> Proficient in C, Python, Java, C++, SQL, and Rust; frontend, backend, and AWS. Built responsive applications, data pipelines, and simulations (e.g. C++ Game of Life with toroidal and mirrored variants; this site is a React version).</li>
            <li><strong>Data &amp; ML:</strong> Data structures, algorithms, and machine learning on real-world datasets—preprocessing, analysis, insight generation. Prioritize clear code and documentation.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
