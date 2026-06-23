function Navbar() {
  const scrollToUpload = () => {
    document
      .getElementById("upload-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const navItemStyle = {
    cursor: "pointer",
    color: "#cbd5e1",
    fontSize: "16px",
    fontWeight: "500",
    transition: "all 0.3s ease",
  };

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        backdropFilter: "blur(20px)",
        background: "rgba(15, 23, 42, 0.9)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        padding: "18px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 8px 30px rgba(6,182,212,0.08)",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            fontSize: "40px",
            filter: "drop-shadow(0 0 10px rgba(34,211,238,0.5))",
          }}
        >
          🚀
        </div>

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: "30px",
              fontWeight: "800",
              letterSpacing: "2px",
              color: "#f8fafc",
            }}
          >
            PRISM
          </h2>

          <p
            style={{
              margin: 0,
              color: "#94a3b8",
              fontSize: "13px",
            }}
          >
            AI-Powered Talent Intelligence Platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "30px",
        }}
      >
        <span
          onClick={scrollToUpload}
          style={navItemStyle}
          onMouseOver={(e) => {
            e.target.style.color = "#22d3ee";
            e.target.style.transform = "translateY(-3px)";
          }}
          onMouseOut={(e) => {
            e.target.style.color = "#cbd5e1";
            e.target.style.transform = "translateY(0px)";
          }}
        >
          Dashboard
        </span>

        <span
          onClick={scrollToUpload}
          style={navItemStyle}
          onMouseOver={(e) => {
            e.target.style.color = "#818cf8";
            e.target.style.transform = "translateY(-3px)";
          }}
          onMouseOut={(e) => {
            e.target.style.color = "#cbd5e1";
            e.target.style.transform = "translateY(0px)";
          }}
        >
          Analytics
        </span>

        <span
          onClick={scrollToUpload}
          style={navItemStyle}
          onMouseOver={(e) => {
            e.target.style.color = "#38bdf8";
            e.target.style.transform = "translateY(-3px)";
          }}
          onMouseOut={(e) => {
            e.target.style.color = "#cbd5e1";
            e.target.style.transform = "translateY(0px)";
          }}
        >
          Candidates
        </span>

        <button
          onClick={scrollToUpload}
          style={{
            background: "linear-gradient(135deg, #06b6d4, #6366f1)",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "700",
            fontSize: "15px",
            boxShadow: "0 0 25px rgba(99,102,241,0.35)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.transform =
              "translateY(-3px) scale(1.05)";
            e.target.style.boxShadow =
              "0 0 35px rgba(99,102,241,0.55)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform =
              "translateY(0px) scale(1)";
            e.target.style.boxShadow =
              "0 0 25px rgba(99,102,241,0.35)";
          }}
        >
          Get Started →
        </button>
      </div>
    </div>
  );
}

export default Navbar;