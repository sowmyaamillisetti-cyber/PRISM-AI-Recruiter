function SkillCard({ title, value }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
        textAlign: "center",
      }}
    >
      <h3>{title}</h3>

      <progress value="85" max="100"></progress>

      <h2>{value}</h2>
    </div>
  );
}

export default SkillCard;