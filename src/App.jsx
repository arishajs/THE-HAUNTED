import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Ghost, Sparkles } from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RoomExplorer from "./components/RoomExplorer";
import Puzzle from "./components/Puzzle";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [selectedRoom, setSelectedRoom] = useState(null);

  const enterMansion = () => {
    document.getElementById("mansion")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero onEnter={enterMansion} />

        <section className="intro-section">
          <span className="eyebrow">ESTABLISHED IN 1926</span>
          <h2>WELCOME TO THE <span>UNKNOWN</span></h2>
          <p>
            An abandoned mansion. Three mysterious rooms.
            Countless untold secrets. Your journey begins here.
          </p>
        </section>

        <RoomExplorer onSelect={setSelectedRoom} />

        <Puzzle />

        <section className="final-section">
          <Ghost size={45} />
          <h2>THE NIGHT IS <span>YOUNG.</span></h2>
          <p>Are you ready to uncover the final mystery?</p>
          <button className="primary-btn" onClick={enterMansion}>
            EXPLORE AGAIN
          </button>
        </section>
      </main>

      <Footer />

      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            className="room-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRoom(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedRoom(null)}
                aria-label="Close room"
              >
                <X />
              </button>

              <Sparkles color="#b51226" size={32} />

              <span className="eyebrow">
                MANSION ARCHIVE / ROOM {selectedRoom.number}
              </span>

              <h2>{selectedRoom.name}</h2>

              <p>{selectedRoom.description}</p>

              <div className="secret-clue">
                <span>HIDDEN CLUE</span>
                <p>{selectedRoom.clue}</p>
              </div>

              <button
                className="primary-btn"
                onClick={() => setSelectedRoom(null)}
              >
                CLOSE THE DOOR
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;