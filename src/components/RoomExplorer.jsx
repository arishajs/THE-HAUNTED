import { motion } from "framer-motion";
import {
  DoorClosed,
  Eye,
  KeyRound,
  Moon,
} from "lucide-react";

const rooms = [
  {
    id: 1,
    name: "THE RED ROOM",
    icon: Eye,
    description: "A room where every mirror tells a different story.",
    clue: "The mirror remembers what the walls have forgotten.",
    number: "01",
  },
  {
    id: 2,
    name: "FORGOTTEN LIBRARY",
    icon: KeyRound,
    description: "Ancient books hold secrets of the mansion.",
    clue: "Some stories are written in places without words.",
    number: "02",
  },
  {
    id: 3,
    name: "THE MIDNIGHT HALL",
    icon: Moon,
    description: "A mysterious hallway frozen in time.",
    clue: "When the clock stops, the hidden door appears.",
    number: "03",
  },
];

export default function RoomExplorer({ onSelect }) {
  return (
    <section className="rooms-section" id="mansion">
      <div className="section-heading">
        <span className="eyebrow">EXPLORE THE UNKNOWN</span>
        <h2>THE <span>MANSION</span></h2>
        <p>Every room has a story. Every story has a secret.</p>
      </div>

      <div className="rooms-grid">
        {rooms.map((room, index) => {
          const Icon = room.icon;

          return (
            <motion.article
              className={`room-card room-${room.id}`}
              key={room.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <span className="room-number">{room.number}</span>
              <Icon size={40} className="room-icon" />

              <h3>{room.name}</h3>
              <p>{room.description}</p>

              <button
                className="explore-btn"
                onClick={() => onSelect(room)}
              >
                EXPLORE ROOM <DoorClosed size={16} />
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}