import {
  CAMERA_LANGUAGE,
  MOOD,
  NEGATIVE_PROMPT,
  SHOTS,
  STYLE_KEYWORDS,
  SUBJECT,
} from "./journey";
import Reveal from "./Reveal";
import Footer from "./Footer";

/** Wire this to your real ordering system (online ordering, store, etc.) on Vercel. */
const ORDER_URL = process.env.NEXT_PUBLIC_ORDER_URL ?? "#order";

export default function Home() {
  return (
    <main id="top" style={{ flex: 1 }}>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          isolation: "isolate",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          overflow: "hidden",
          color: "var(--white)",
        }}
      >
        <video
          style={{
            position: "absolute",
            inset: 0,
            zIndex: -2,
            height: "100%",
            width: "100%",
            objectFit: "cover",
          }}
          src="/video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: -1,
            background:
              "linear-gradient(to bottom, rgba(26,21,18,0.72), rgba(26,21,18,0.45) 50%, rgba(26,21,18,0.85))",
          }}
        />
        <div
          style={{
            maxWidth: "48rem",
            padding: "0 var(--space-5)",
            textAlign: "center",
          }}
        >
          <p className="overline" style={{ color: "var(--crust-400)", marginBottom: "var(--space-4)" }}>
            Wood-fired · Artisanal · Warm-modern
          </p>
          <h1
            style={{
              fontSize: "clamp(var(--text-4xl), 8vw, var(--text-6xl))",
              color: "var(--white)",
              margin: 0,
            }}
          >
            Dough to Doorstep
          </h1>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-xl)",
              color: "var(--crust-400)",
              marginTop: "var(--space-3)",
            }}
          >
            The Pizza Journey
          </p>
          <p
            style={{
              maxWidth: "36rem",
              margin: "var(--space-5) auto 0",
              color: "rgba(255,253,248,0.82)",
              lineHeight: "var(--leading-relaxed)",
            }}
          >
            Fresh, wood-fired pizza made the classic way — real dough, real
            mozzarella, baked to perfection. Order yours and taste the
            difference.
          </p>
          <div style={{ marginTop: "var(--space-7)", display: "flex", gap: "var(--space-3)", justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn-primary" href={ORDER_URL}>Order now</a>
            <a className="btn-ghost" href="#journey" style={{ color: "var(--white)", borderColor: "rgba(255,253,248,0.3)" }}>
              See how it&apos;s made
            </a>
          </div>
          <ul className="trust-strip">
            <li>🔥 Wood-fired</li>
            <li>🌿 Fresh dough</li>
            <li>🧀 Real mozzarella</li>
            <li>🍕 Classic margherita</li>
          </ul>
        </div>
      </section>

      {/* Style & format */}
      <section id="style" className="section">
        <div className="container" style={{ maxWidth: "var(--container-lg)" }}>
          <Reveal>
            <p className="overline">Style &amp; format</p>
            <h2 style={{ fontSize: "var(--text-3xl)", marginTop: "var(--space-3)" }}>
              Cinematic, warm, consistent
            </h2>
            <p style={{ marginTop: "var(--space-4)", color: "var(--text-secondary)", lineHeight: "var(--leading-relaxed)" }}>
              {STYLE_KEYWORDS}
            </p>
          </Reveal>
          <div
            style={{
              marginTop: "var(--space-7)",
              display: "grid",
              gap: "var(--space-5)",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            }}
          >
            <div className="card">
              <p className="overline">Subject</p>
              <p style={{ marginTop: "var(--space-2)", color: "var(--text-secondary)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-relaxed)" }}>
                {SUBJECT}
              </p>
            </div>
            <div className="card">
              <p className="overline">Camera language</p>
              <p style={{ marginTop: "var(--space-2)", color: "var(--text-secondary)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-relaxed)" }}>
                {CAMERA_LANGUAGE}
              </p>
            </div>
            <div className="card">
              <p className="overline">Mood</p>
              <p style={{ marginTop: "var(--space-2)", color: "var(--text-secondary)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-relaxed)" }}>
                {MOOD}
              </p>
            </div>
            <div className="card">
              <p className="overline">Negative prompt</p>
              <p style={{ marginTop: "var(--space-2)", color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-relaxed)" }}>
                {NEGATIVE_PROMPT}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shot sequence */}
      <section id="journey" className="section" style={{ background: "var(--bg-elevated)" }}>
        <div className="container" style={{ maxWidth: "var(--container-lg)" }}>
          <Reveal>
            <p className="overline">Shot sequence</p>
            <h2 style={{ fontSize: "var(--text-3xl)", marginTop: "var(--space-3)" }}>Eight shots, in order</h2>
            <p style={{ marginTop: "var(--space-3)", color: "var(--text-muted)" }}>
              Keep the same margherita and warm color grade throughout. 4–8s per shot.
            </p>
          </Reveal>
          <ol style={{ listStyle: "none", padding: 0, margin: "var(--space-7) 0 0", display: "grid", gap: "var(--space-5)" }}>
            {SHOTS.map((shot) => (
              <li id={`shot-${shot.number}`} key={shot.number}><Reveal className="card" delay={(shot.number - 1) * 80}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "var(--space-4)" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "var(--text-3xl)",
                      color: "var(--accent-gold)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {String(shot.number).padStart(2, "0")}
                  </span>
                  <h3 style={{ fontSize: "var(--text-xl)", margin: 0 }}>{shot.title}</h3>
                </div>
                <p style={{ marginTop: "var(--space-3)", color: "var(--text-secondary)", lineHeight: "var(--leading-relaxed)" }}>
                  {shot.description}
                </p>
                <p style={{ marginTop: "var(--space-3)" }}>
                  <span className="badge badge-veggie">{shot.camera}</span>
                </p>
              </Reveal></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final CTA */}
      <section id="order" className="section cta-band">
        <div className="container" style={{ maxWidth: "var(--container-md)" }}>
          <Reveal>
            <p className="overline" style={{ color: "var(--crust-400)" }}>Ready when you are</p>
            <h2 style={{ fontSize: "var(--text-4xl)", marginTop: "var(--space-3)" }}>
              Your perfect pizza is one click away
            </h2>
            <p style={{ marginTop: "var(--space-4)", lineHeight: "var(--leading-relaxed)" }}>
              Freshly made, wood-fired, and on its way to your door. Order now
              and taste the difference.
            </p>
            <div style={{ marginTop: "var(--space-6)", display: "flex", gap: "var(--space-3)", justifyContent: "center", flexWrap: "wrap" }}>
              <a className="btn-primary" href={ORDER_URL}>Order now</a>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
