import "./Features.css";

function Features() {
  return (
    <section className="features">

      <h2>Platform Features</h2>

      <div className="feature-grid">

        <div className="card">
          <h3>Student Profiles</h3>
          <p>Create a profile and show your skills.</p>
        </div>

        <div className="card">
          <h3>Project Showcase</h3>
          <p>Upload projects and build your portfolio.</p>
        </div>

        <div className="card">
          <h3>Connect & Collaborate</h3>
          <p>Find teammates for hackathons and startups.</p>
        </div>

      </div>

    </section>
  );
}

export default Features;