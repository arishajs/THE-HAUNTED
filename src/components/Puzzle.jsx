import { useState } from "react";
import { LockKeyhole, CheckCircle2 } from "lucide-react";

export default function Puzzle() {
  const [answer, setAnswer] = useState("");
  const [solved, setSolved] = useState(false);
  const [message, setMessage] = useState("");

  const checkAnswer = (e) => {
    e.preventDefault();

    if (answer.trim().toLowerCase() === "shadow") {
      setSolved(true);
      setMessage("The secret has been unlocked!");
    } else {
      setMessage("Not quite... Think about what follows you.");
    }
  };

  return (
    <section className="puzzle-section" id="secrets">
      <div className="puzzle-box">
        <LockKeyhole size={42} className="puzzle-icon" />

        <span className="eyebrow">CLASSIFIED MYSTERY #001</span>

        <h2>THE SECRET <span>RIDDLE</span></h2>

        <p className="riddle">
          "I follow you everywhere, but disappear in the dark.
          What am I?"
        </p>

        {!solved ? (
          <form onSubmit={checkAnswer} className="puzzle-form">
            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter your answer..."
              aria-label="Your riddle answer"
            />

            <button className="primary-btn" type="submit">
              UNLOCK SECRET
            </button>
          </form>
        ) : (
          <div className="success-message">
            <CheckCircle2 size={22} />
            <p>{message}</p>
            <span>SECRET CODE: SHADOW-001</span>
          </div>
        )}

        {message && !solved && (
          <p className="error-message">{message}</p>
        )}
      </div>
    </section>
  );
}