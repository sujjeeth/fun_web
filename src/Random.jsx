import React, { useEffect, useMemo, useState } from "react";

// Drop this into App.jsx (Create React App / Vite).
// No external libs needed.

function Random() {
  const [step, setStep] = useState(0);
  const [noClicks, setNoClicks] = useState(0);
  const [sparkles, setSparkles] = useState([]);
  const [yesBig, setYesBig] = useState(1);

  const messages = useMemo(
    () => [
      "Hey you 💘",
      "Quick question…",
      "Will you be my Valentine? 🌹",
    ],
    []
  );

  useEffect(() => {
    const id = setInterval(() => {
      // floating hearts in background
      setSparkles((prev) => {
        const next = prev
          .map((s) => ({ ...s, y: s.y - 0.8, a: s.a - 0.004 }))
          .filter((s) => s.a > 0);
        if (Math.random() < 0.25) {
          next.push({
            id: crypto.randomUUID?.() || String(Math.random()),
            x: Math.random() * 100,
            y: 110,
            size: 10 + Math.random() * 18,
            a: 0.9,
            drift: (Math.random() - 0.5) * 0.4,
          });
        }
        return next;
      });
    }, 50);
    return () => clearInterval(id);
  }, []);

  const onNo = () => {
    setNoClicks((c) => c + 1);
    setYesBig((b) => Math.min(2.2, b + 0.18));
  };

  const noLabel = useMemo(() => {
    const options = [
      "No",
      "Are you sure? 🥺",
      "Really sure??",
      "Ok but… pls?",
      "I’ll bring snacks 😭",
      "Last chance 👀",
      "You’re making this hard 😅",
      "I’m gonna cry (jk) 😭",
      "Okay fine… No 😔",
    ];
    return options[Math.min(noClicks, options.length - 1)];
  }, [noClicks]);

  const yesLabel = useMemo(() => {
    const options = ["Yes 💖", "YES!! 💖", "OKAY YES 💘", "YESSS 🥰"];
    return options[Math.min(Math.floor(noClicks / 2), options.length - 1)];
  }, [noClicks]);

  return (
    <div style={styles.page}>
      <Background sparkles={sparkles} />

      <div style={styles.card}>
        <div style={styles.badge}>Feb 14</div>

        <h1 style={styles.title}>
          {messages[Math.min(step, messages.length - 1)]}
        </h1>

        <p style={styles.subtitle}>
          {step < 2
            ? "Tap next 🙂"
            : "Be honest… but also choose wisely 😌"}
        </p>

        <div style={styles.content}>
          {step < 2 ? (
            <button
              style={styles.primaryBtn}
              onClick={() => setStep((s) => s + 1)}
            >
              Next →
            </button>
          ) : (
            <>
              <div style={styles.btnRow}>
                <button
                  style={{
                    ...styles.yesBtn,
                    transform: `scale(${yesBig})`,
                  }}
                  onClick={() => setStep(3)}
                >
                  {yesLabel}
                </button>

                <button style={styles.noBtn} onClick={onNo}>
                  {noLabel}
                </button>
              </div>

              <div style={styles.smallNote}>
                P.S. This page was made just for you ✨
              </div>
            </>
          )}

          {step === 3 && (
            <Finale onReset={() => {
              setStep(0);
              setNoClicks(0);
              setYesBig(1);
            }} />
          )}
        </div>
      </div>

      <footer style={styles.footer}>
        Tip: edit the text in <code>messages</code> + the “Finale” message to match
        your vibe.
      </footer>
    </div>
  );
}

function Background({ sparkles }) {
  return (
    <div style={styles.bg}>
      {sparkles.map((s) => (
        <div
          key={s.id}
          style={{
            ...styles.heart,
            left: `${s.x}%`,
            top: `${s.y}%`,
            opacity: s.a,
            fontSize: s.size,
            transform: `translateX(${s.drift * (110 - s.y)}px)`,
          }}
        >
          ❤
        </div>
      ))}
      <div style={styles.glow1} />
      <div style={styles.glow2} />
    </div>
  );
}

function Finale({ onReset }) {
  return (
    <div style={styles.finale}>
      <div style={styles.finaleTitle}>YAYYYY 🎉💞</div>
      <p style={styles.finaleText}>
        Okay it’s official. You + me on Valentine’s.
        <br />
        I’m taking you out / planning something cute.
        <br />
        (And yes, you’re my favorite person.)
      </p>

      <div style={styles.finaleActions}>
        <button style={styles.primaryBtn} onClick={() => alert("💘 Date locked in!")}>
          Confirm 💌
        </button>
        <button style={styles.secondaryBtn} onClick={onReset}>
          Replay ↺
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 20,
    background:
      "radial-gradient(1200px 600px at 20% 10%, #ffe3ef 0%, rgba(255,227,239,0) 60%)," +
      "radial-gradient(900px 500px at 80% 30%, #e9e2ff 0%, rgba(233,226,255,0) 55%)," +
      "linear-gradient(180deg, #0b0b12 0%, #110a16 100%)",
    color: "white",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
    position: "relative",
    overflow: "hidden",
  },
  bg: {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
  },
  heart: {
    position: "absolute",
    filter: "drop-shadow(0 8px 18px rgba(255, 88, 156, 0.35))",
    userSelect: "none",
  },
  glow1: {
    position: "absolute",
    width: 520,
    height: 520,
    borderRadius: 9999,
    left: -120,
    bottom: -180,
    background: "rgba(255, 70, 140, 0.18)",
    filter: "blur(60px)",
  },
  glow2: {
    position: "absolute",
    width: 520,
    height: 520,
    borderRadius: 9999,
    right: -140,
    top: -170,
    background: "rgba(140, 90, 255, 0.18)",
    filter: "blur(60px)",
  },
  card: {
    width: "min(520px, 92vw)",
    borderRadius: 24,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    backdropFilter: "blur(10px)",
    padding: 24,
    position: "relative",
    zIndex: 2,
  },
  badge: {
    position: "absolute",
    top: 16,
    right: 16,
    fontSize: 12,
    letterSpacing: 0.8,
    padding: "6px 10px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.14)",
  },
  title: {
    margin: 0,
    fontSize: 34,
    lineHeight: 1.1,
    letterSpacing: -0.4,
  },
  subtitle: {
    margin: "10px 0 0",
    opacity: 0.85,
  },
  content: {
    marginTop: 22,
  },
  btnRow: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 8,
  },
  yesBtn: {
    cursor: "pointer",
    border: "none",
    color: "#13040e",
    fontWeight: 800,
    padding: "14px 22px",
    borderRadius: 16,
    background:
      "linear-gradient(135deg, rgba(255,108,180,1) 0%, rgba(255,214,156,1) 100%)",
    boxShadow: "0 14px 30px rgba(255, 88, 156, 0.28)",
    transition: "transform 120ms ease",
  },
  noBtn: {
    cursor: "pointer",
    borderRadius: 16,
    padding: "12px 18px",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.16)",
  },
  primaryBtn: {
    cursor: "pointer",
    border: "none",
    color: "#0b0b12",
    fontWeight: 800,
    padding: "12px 18px",
    borderRadius: 16,
    background: "white",
    boxShadow: "0 14px 30px rgba(0,0,0,0.25)",
  },
  secondaryBtn: {
    cursor: "pointer",
    borderRadius: 16,
    padding: "12px 18px",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.16)",
  },
  smallNote: {
    marginTop: 14,
    textAlign: "center",
    opacity: 0.85,
    fontSize: 13,
  },
  finale: {
    marginTop: 18,
    padding: 16,
    borderRadius: 18,
    background: "rgba(0,0,0,0.20)",
    border: "1px solid rgba(255,255,255,0.10)",
  },
  finaleTitle: {
    fontSize: 22,
    fontWeight: 900,
    marginBottom: 8,
  },
  finaleText: {
    margin: 0,
    opacity: 0.92,
    lineHeight: 1.5,
  },
  finaleActions: {
    display: "flex",
    gap: 10,
    marginTop: 14,
    flexWrap: "wrap",
  },
  footer: {
    position: "absolute",
    bottom: 14,
    opacity: 0.7,
    fontSize: 12,
    zIndex: 2,
    textAlign: "center",
    padding: "0 18px",
  },
};

export default Random;