export default function Capabilities() {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-container">
        {/* Layout untuk header */}
        <div className="profile-header">
          <h2 className="section-heading">CAPABILITIES</h2>
          <p className="capabilities-subtitle">
            I build fullstack web applications from the ground up, creating responsive interfaces with React and Tailwind CSS, developing secure APIs with Node.js and Express, designing efficient databases with PostgreSQL, and deploying reliable products that are easy to use and ready to grow.
          </p>
        </div>
        <div className="cards">
            <div id="card" className="card1">
                <h2>Brand Strategy</h2>
                <ul>
                    <li>Brand equity audit</li>
                    <li>Audience Analysis</li>
                    <li>Competitive Review</li>
                    <li>Strategic direction</li>
                </ul>
            </div>
            <div id="card" className="card2">
                <h2>Brand Identity</h2>
                <ul>
                    <li>Visual positioning</li>
                    <li>Visual identity system</li>
                    <li>Icon &amp; illustration guides</li>
                    <li>Brand Application</li>
                </ul>
            </div>
            <div id="card" className="card3">
                <h2>Communication Strategy</h2>
                <ul>
                    <li>Verbal Identity</li>
                    <li>Tagline exploration</li>
                    <li>Communication style guide</li>
                </ul>
            </div>
        </div>
      </div>
    </section>
  )
}
