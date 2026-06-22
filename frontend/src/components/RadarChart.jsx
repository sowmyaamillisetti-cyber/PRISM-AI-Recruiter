function RadarChart() {
  return (
    <div
      style={{
        marginTop: "20px",
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
      }}
    >
      <h2>📊 Candidate Spectrum Analysis</h2>

      <p>Technical Skills : 85%</p>
      <progress value="85" max="100"></progress>

      <p>Leadership : 80%</p>
      <progress value="80" max="100"></progress>

      <p>Innovation : 88%</p>
      <progress value="88" max="100"></progress>

      <p>Learning Agility : 92%</p>
      <progress value="92" max="100"></progress>

      <p>Adaptability : 90%</p>
      <progress value="90" max="100"></progress>
    </div>
  );
}

export default RadarChart;