const tools = ["Figma", "Photoshop", "Claude", "AI Assistant", "ChatGPT", "Illustrator"];

export default function Tools() {
  return (
    <section className="tools">
      <div className="container">
        <p className="tools__label">1 years of Design Experience</p>
        <div className="tools__row">
          {tools.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
