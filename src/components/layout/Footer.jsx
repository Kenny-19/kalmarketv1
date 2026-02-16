export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} MyMarket. Tous droits réservés.</p>
      <div className="footer-links">
        <a href="#cgu">Conditions générales</a>
        <a href="#confidentialite">Confidentialité</a>
        <a href="#contact">Contact</a>
      </div>
    </footer>
  )
}

