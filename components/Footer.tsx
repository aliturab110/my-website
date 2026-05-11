import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="footer-copy">© 2026 Ali Turab. All rights reserved.</div>
      <div className="footer-links">
        <a href="mailto:aliturab4vu@gmail.com">Email</a>
        <a href="https://www.linkedin.com/in/aaliturab/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://www.behance.net/aliturab" target="_blank" rel="noreferrer">Behance</a>
        <Link href="/greetr">Case Study</Link>
      </div>
    </footer>
  );
}