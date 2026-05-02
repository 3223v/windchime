import "./windchime.css";

const chimes = [
  { tone: "rose", delay: "0s", height: "230px", x: "-150px" },
  { tone: "aqua", delay: "-1.2s", height: "285px", x: "-78px" },
  { tone: "gold", delay: "-0.4s", height: "320px", x: "0px" },
  { tone: "lilac", delay: "-1.8s", height: "275px", x: "78px" },
  { tone: "pearl", delay: "-0.9s", height: "225px", x: "150px" },
];

const petals = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 19) % 92}%`,
  delay: `${-index * 0.42}s`,
  duration: `${7 + (index % 5) * 1.1}s`,
}));

export default function WindchimePage() {
  return (
    <main className="windchime-scene" aria-label="Romantic moonlit windchime scene">
      <div className="aurora" />
      <div className="moon" />
      <div className="garden-silhouette" />

      <div className="petal-field" aria-hidden="true">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="petal"
            style={{
              left: petal.left,
              top: petal.top,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          />
        ))}
      </div>

      <section className="poem" aria-label="Windchime title">
        <p>moon garden</p>
        <h1>Windchime</h1>
        <span>Where silver strings teach the night to sing</span>
      </section>

      <section className="windchime" aria-label="Animated glass windchime">
        <div className="branch">
          <span className="branch-bloom bloom-one" />
          <span className="branch-bloom bloom-two" />
          <span className="branch-bloom bloom-three" />
        </div>
        <div className="halo-ring" />
        <div className="crown">
          <span />
          <span />
          <span />
        </div>

        <div className="chime-rack">
          {chimes.map((chime) => (
            <div
              className={`chime chime-${chime.tone}`}
              key={chime.tone}
              style={{
                "--delay": chime.delay,
                "--height": chime.height,
                "--x": chime.x,
              } as React.CSSProperties}
            >
              <i className="thread" />
              <i className="bead bead-top" />
              <i className="tube" />
              <i className="glint" />
              <i className="bell" />
            </div>
          ))}
        </div>

        <div className="sail">
          <span className="sail-thread" />
          <span className="heart-glass" />
        </div>

        <div className="sound-ripples" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <div className="foreground-flowers" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </main>
  );
}
