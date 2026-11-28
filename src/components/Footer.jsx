
import { Skull, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="discover">
      <div className="footer-content">

        <Skull size={35} color="#b51226" />

        <h2>THE HAUNTED</h2>

        <p>Some mysteries are better left undiscovered.</p>

        <div className="footer-socials">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>

          <a href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>

        <a href="#home" className="back-top">
          BACK TO THE BEGINNING
          <ArrowUp size={15} />
        </a>

      </div>

      <div className="copyright">
        © 2026 THE HAUNTED. ALL SECRETS RESERVED.
      </div>
    </footer>
  );
}
