import { motion } from "framer-motion";
import { ArrowDown, DoorOpen } from "lucide-react";

export default function Hero({ onEnter }) {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 45 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <p className="eyebrow">
          ✦ SOME SECRETS SHOULD NEVER BE FOUND ✦
        </p>

        <h1>
          THE <span>HAUNTED</span>
        </h1>

        <h2>HOUSE OF SECRETS</h2>

        <p className="hero-description">
          Beyond these forgotten doors lies a world of
          mysteries, forgotten memories and untold stories.
          Dare to discover what waits inside?
        </p>

        <button className="primary-btn" onClick={onEnter}>
          <DoorOpen size={19} />
          ENTER THE MANSION
        </button>

        <div className="hero-bottom">
          <ArrowDown size={18} />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </motion.div>

      <div className="hero-number">001 / THE BEGINNING</div>
    </section>
  );
}