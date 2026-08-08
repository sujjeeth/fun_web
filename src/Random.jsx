
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const HEARTS_TO_WIN = 8;

export default function App() {
  const [stage, setStage] = useState("intro");
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [loveValue, setLoveValue] = useState(50);
  const [giftOpen, setGiftOpen] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    if (stage !== "catch") return;

    const timer = setInterval(() => {
      setHearts((old) => [
        ...old.slice(-10),
        {
          id: crypto.randomUUID?.() || Math.random(),
          left: 5 + Math.random() * 85,
          top: 15 + Math.random() * 65,
          size: 38 + Math.random() * 25,
          rotate: -20 + Math.random() * 40,
        },
      ]);
    }, 650);

    return () => clearInterval(timer);
  }, [stage]);

  useEffect(() => {
    if (accepted) {
      const particles = Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1.5,
        duration: 2.5 + Math.random() * 2,
        emoji: ["💖", "💕", "🌸", "✨", "💗"][Math.floor(Math.random() * 5)],
      }));

      setConfetti(particles);
    }
  }, [accepted]);

  const catchHeart = (id) => {
    setHearts((h) => h.filter((x) => x.id !== id));
    setScore((s) => {
      const next = s + 1;

      if (next >= HEARTS_TO_WIN) {
        setTimeout(() => setStage("meter"), 400);
      }

      return next;
    });
  };

  const moveNo = () => {
    setNoPos({
      x: Math.random() * 240 - 120,
      y: Math.random() * 120 - 60,
    });
  };

  if (accepted) {
    return (
      <div className="app finale-page">
        <BackgroundHearts />

        {confetti.map((x) => (
          <span
            key={x.id}
            className="confetti"
            style={{
              left: `${x.left}%`,
              animationDelay: `${x.delay}s`,
              animationDuration: `${x.duration}s`,
            }}
          >
            {x.emoji}
          </span>
        ))}

        <div className="final-card">
          <div className="final-heart">💖</div>

          <div className="mini-label">MISSION COMPLETE</div>

          <h1>
            SHE SAID
            <span> YESSS!!!</span>
          </h1>

          <p className="final-sub">
            Okay. This is officially my favorite website now.
          </p>

          <div className="date-ticket">
            <div>
              <span>VALENTINE DATE</span>
              <strong>YOU + ME</strong>
            </div>

            <div className="ticket-heart">♡</div>

            <div>
              <span>STATUS</span>
              <strong>LOCKED IN 💘</strong>
            </div>
          </div>

          <button
            className="main-btn"
            onClick={() => {
              setAccepted(false);
              setScore(0);
              setStage("intro");
              setGiftOpen(false);
              setLoveValue(50);
            }}
          >
            Replay this madness ↺
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <BackgroundHearts />

      <nav className="nav">
        <div className="brand">
          <div className="brand-heart">♥</div>
          <span>onlyForYou.exe</span>
        </div>

        <div className="nav-pill">
          <span className="live-dot"></span>
          romantic mode
        </div>
      </nav>

      <main className="main">
        {stage === "intro" && (
          <Intro onStart={() => setStage("catch")} />
        )}

        {stage === "catch" && (
          <HeartGame
            hearts={hearts}
            score={score}
            catchHeart={catchHeart}
          />
        )}

        {stage === "meter" && (
          <LoveMeter
            value={loveValue}
            setValue={setLoveValue}
            onNext={() => setStage("gift")}
          />
        )}

        {stage === "gift" && (
          <GiftGame
            open={giftOpen}
            setOpen={setGiftOpen}
            onNext={() => setStage("question")}
          />
        )}

        {stage === "question" && (
          <Proposal
            noPos={noPos}
            moveNo={moveNo}
            onYes={() => setAccepted(true)}
          />
        )}
      </main>

      <footer>
        made with questionable amounts of affection ♥
      </footer>
    </div>
  );
}

function Intro({ onStart }) {
  const [flirt, setFlirt] = useState(false);

  return (
    <section className="hero-card">
      <div className="floating-orbit orbit-one">💗</div>
      <div className="floating-orbit orbit-two">✨</div>
      <div className="floating-orbit orbit-three">🌷</div>

      <div className="mini-label">PRIVATE EXPERIENCE</div>

      <h1 className="hero-title">
        Hey
        <br />
        <span>pretty girl.</span>
      </h1>

      <p className="hero-copy">
        I could have sent a boring text...
        <br />
        but where's the fun in that?
      </p>

      <div className="intro-actions">
        <button className="main-btn" onClick={onStart}>
          Enter my heart 💘
        </button>

        <button
          className="ghost-btn"
          onClick={() => setFlirt((x) => !x)}
        >
          Don't click this 👀
        </button>
      </div>

      {flirt && (
        <div className="secret-pop">
          Too late 😌
          <br />
          You're cute.
        </div>
      )}

      <div className="scroll-hint">
        <span>↓</span>
        tiny adventure ahead
      </div>
    </section>
  );
}

function HeartGame({ hearts, score, catchHeart }) {
  return (
    <section className="game-card">
      <div className="game-header">
        <div>
          <div className="mini-label">LEVEL 01</div>
          <h2>Catch my heart</h2>
        </div>

        <div className="score-bubble">
          {score}/{HEARTS_TO_WIN} 💗
        </div>
      </div>

      <p className="game-desc">
        I apparently lost a few hearts because of you.
        <br />
        Catch them before they escape.
      </p>

      <div className="heart-zone">
        <div className="zone-glow" />

        {hearts.map((heart) => (
          <button
            key={heart.id}
            className="catch-heart"
            onClick={() => catchHeart(heart.id)}
            style={{
              left: `${heart.left}%`,
              top: `${heart.top}%`,
              fontSize: heart.size,
              transform: `rotate(${heart.rotate}deg)`,
            }}
          >
            💗
          </button>
        ))}

        {score === 0 && (
          <div className="zone-message">
            tap the hearts 💕
          </div>
        )}
      </div>

      <div className="progress">
        <div
          className="progress-fill"
          style={{
            width: `${(score / HEARTS_TO_WIN) * 100}%`,
          }}
        />
      </div>

      <p className="game-tip">
        Every heart you catch makes this site slightly more dramatic.
      </p>
    </section>
  );
}

function LoveMeter({ value, setValue, onNext }) {
  const message = useMemo(() => {
    if (value < 30) return "Hmm... suspicious 🤨";
    if (value < 60) return "Okayyy... we're getting somewhere 👀";
    if (value < 85) return "Now that's more like it 🥰";
    if (value < 100) return "Dangerously cute territory 💘";

    return "OVERLOADED. SYSTEM CAN'T HANDLE THIS 💖";
  }, [value]);

  return (
    <section className="game-card">
      <div className="mini-label">LEVEL 02</div>

      <h2 className="center-title">
        How much do you like me?
      </h2>

      <p className="game-desc center">
        Totally scientific test.
        <br />
        Definitely not biased.
      </p>

      <div className="meter-box">
        <div className="love-face">
          {value < 50
            ? "🙂"
            : value < 80
            ? "🥰"
            : value < 100
            ? "😍"
            : "💘"}
        </div>

        <div className="love-number">
          {value}
          <span>%</span>
        </div>

        <input
          className="love-slider"
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
        />

        <div className="meter-labels">
          <span>friends? 👀</span>
          <span>obsessed 💗</span>
        </div>

        <div className="meter-message">
          {message}
        </div>

        {value === 100 && (
          <div className="achievement">
            🏆 Achievement unlocked:
            <strong> Excellent taste</strong>
          </div>
        )}
      </div>

      <button
        className="main-btn full-btn"
        disabled={value < 70}
        onClick={onNext}
      >
        {value < 70
          ? "Hmm... increase it first 😌"
          : "Fine, you may continue →"}
      </button>
    </section>
  );
}

function GiftGame({ open, setOpen, onNext }) {
  return (
    <section className="game-card center">
      <div className="mini-label">LEVEL 03</div>

      <h2>Mystery gift</h2>

      <p className="game-desc center">
        One little surprise before the final question.
      </p>

      <div
        className={`gift ${open ? "gift-open" : ""}`}
        onClick={() => setOpen(true)}
      >
        {!open ? (
          <>
            <div className="gift-lid">
              <div className="ribbon-v"></div>
            </div>

            <div className="gift-body">
              <div className="ribbon-v"></div>
              <div className="ribbon-h"></div>
            </div>

            <span className="gift-tap">
              tap me
            </span>
          </>
        ) : (
          <div className="gift-surprise">
            <div className="burst-heart">
              💝
            </div>
          </div>
        )}
      </div>

      {open && (
        <div className="gift-content">
          <h3>Coupon unlocked 🎟️</h3>

          <div className="coupon">
            <div>
              <span>VALID FOR</span>
              <strong>
                Unlimited hugs
              </strong>
            </div>

            <div className="coupon-cut">
              ♡
            </div>

            <div>
              <span>EXPIRY</span>
              <strong>Never</strong>
            </div>
          </div>

          <button
            className="main-btn"
            onClick={onNext}
          >
            Claim & continue 💌
          </button>
        </div>
      )}
    </section>
  );
}

function Proposal({
  noPos,
  moveNo,
  onYes,
}) {
  const [attempts, setAttempts] = useState(0);

  const runAway = () => {
    moveNo();
    setAttempts((x) => x + 1);
  };

  const noTexts = [
    "No",
    "Wait 😭",
    "Wrong button",
    "Try again 😂",
    "Nice try",
    "Stop chasing me",
  ];

  return (
    <section className="proposal-card">
      <div className="question-heart">
        ♡
      </div>

      <div className="mini-label">
        FINAL LEVEL
      </div>

      <h1>
        So...
        <br />
        <span>
          will you be my Valentine?
        </span>
      </h1>

      <p>
        Warning: saying yes may result in
        excessive smiling, food and affection.
      </p>

      <div className="proposal-zone">
        <button
          className="yes-btn"
          onClick={onYes}
        >
          YESSS 💖
        </button>

        <button
          className="no-btn"
          onMouseEnter={runAway}
          onClick={runAway}
          onTouchStart={runAway}
          style={{
            transform: `translate(${noPos.x}px, ${noPos.y}px)`,
          }}
        >
          {
            noTexts[
              Math.min(
                attempts,
                noTexts.length - 1
              )
            ]
          }
        </button>
      </div>

      {attempts > 2 && (
        <div className="tease">
          😂 Babe, it's literally running away from you.
        </div>
      )}
    </section>
  );
}

function BackgroundHearts() {
  const hearts = Array.from(
    { length: 16 },
    (_, i) => i
  );

  return (
    <div className="bg-layer">
      <div className="pink-glow glow-a"></div>
      <div className="pink-glow glow-b"></div>
      <div className="purple-glow"></div>

      {hearts.map((_, i) => (
        <span
          key={i}
          className="ambient-heart"
          style={{
            left: `${(i * 17) % 100}%`,
            animationDelay: `${(i % 8) * 0.7}s`,
            animationDuration: `${
              8 + (i % 5)
            }s`,
          }}
        >
          ♡
        </span>
      ))}
    </div>
  );
}

