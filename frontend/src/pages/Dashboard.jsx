import SkillCard from "../components/SkillCard";
import HiddenGem from "../components/HiddenGem";
import RadarChart from "../components/RadarChart";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#0f172a",
          color: "white",
          padding: "30px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          🚀 PRISM Talent Intelligence Dashboard
        </h1>

        <p
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          AI-powered talent intelligence platform that discovers
          hidden potential and predicts future performers.
        </p>

        <div
          style={{
            background: "#16a34a",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          ✅ Resume Parsed Successfully
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
          }}
        >
          <SkillCard title="Skill Match" value="85%" />
          <SkillCard title="Learning Agility" value="92/100" />
          <SkillCard title="Leadership" value="87/100" />
          <SkillCard title="Innovation" value="88/100" />
          <SkillCard title="Growth Potential" value="94/100" />
        </div>

        <HiddenGem />

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>👤 Candidate Profile</h2>

          <p><b>Name:</b> John Doe</p>
          <p><b>Skills:</b> Java, SQL, React</p>
          <p><b>Education:</b> B.Tech CSE</p>
          <p><b>Experience:</b> Fresher</p>
          <p><b>Projects:</b> AI Healthcare Prediction</p>
          <p><b>Certification:</b> AWS Cloud Practitioner</p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <h2>🏅 Candidate Ranking</h2>

          <h1 style={{ color: "#facc15" }}>
            Rank #1
          </h1>

          <p>Top Candidate Among Applicants</p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>🔍 Hidden Talent Discovery</h2>

          <p>
            Candidate does not fully match JD keywords but
            shows strong future potential through projects,
            certifications and learning agility.
          </p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>📚 Learning Agility Analysis</h2>

          <p>Learning Agility Score : 92/100</p>

          <p>
            Candidate shows rapid learning ability through
            certifications, projects and skill progression.
          </p>

          <p>
            Strong evidence of continuous improvement and
            self-learning mindset.
          </p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>💡 Innovation Potential</h2>

          <p>Innovation Score : 88/100</p>

          <p>
            Candidate demonstrates creativity and unique
            problem-solving ability through project work.
          </p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>📈 Future Growth Forecast</h2>

          <p>Current Level: Junior Developer</p>

          <ul>
            <li>Backend Developer</li>
            <li>Cloud Engineer</li>
            <li>Tech Lead</li>
          </ul>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>🔮 Future Talent Forecast</h2>

          <ul>
            <li>Backend Developer (1 Year)</li>
            <li>Cloud Engineer (3 Years)</li>
            <li>Technical Lead (5 Years)</li>
          </ul>
        </div>

        <RadarChart />

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>⚖️ Bias-Free Hiring</h2>

          <p>
            Candidate evaluation is based on skills,
            projects, certifications and growth potential.
          </p>

          <p>
            Name, gender and college prestige are ignored.
          </p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>👨‍💼 Leadership Potential</h2>

          <p>Leadership Score : 87/100</p>

          <p>
            Strong initiative taking ability and
            team collaboration indicators detected.
          </p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>🔄 Adaptability Analysis</h2>

          <p>Adaptability Score : 90/100</p>

          <p>
            Candidate can easily transition across
            technologies and domains.
          </p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>📊 Skill Gap Analysis</h2>

          <ul>
            <li>Spring Boot</li>
            <li>Docker</li>
            <li>Kubernetes</li>
          </ul>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>✅ Why Selected?</h2>

          <p>✔ Strong Project Experience</p>
          <p>✔ Fast Learning Ability</p>
          <p>✔ Leadership Indicators Found</p>

          <h3>Needs Improvement</h3>

          <p>✖ Spring Boot Missing</p>
          <p>✖ Docker Missing</p>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>🤖 AI Interview Questions</h2>

          <ol>
            <li>Explain Java OOP Concepts</li>
            <li>Difference Between SQL and NoSQL</li>
            <li>Explain Your Project Architecture</li>
            <li>What are REST APIs?</li>
            <li>How do you handle team conflicts?</li>
          </ol>
        </div>

        <div
          style={{
            marginTop: "20px",
            background: "#22c55e",
            color: "black",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <h1>🏆 PRISM FINAL DECISION</h1>

          <h2>SELECTED ✅</h2>

          <p>
            High Growth Potential + Hidden Talent Detected
          </p>
        </div>
      </div>
    </>
  );
}

export default Dashboard;