import { Skull, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["The Mansion", "#mansion"],
    ["Secrets", "#secrets"],
    ["Discover", "#discover"],
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <Skull size={25} color="#b51226" />
        <span>THE <b>HAUNTED</b></span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${open ? "show" : ""}`}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="#discover" className="nav-button"
          onClick={() => setOpen(false)}>
          ENTER NOW
        </a>
      </div>
    </nav>
  );
}