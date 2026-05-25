import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";

const NAV = [
  { num: "01", label: "Home", to: "/" },
  { num: "02", label: "Charm Universe", to: "/charm-universe" },
  { num: "03", label: "Savoir-faire", to: "/savoir-faire" },
  { num: "04", label: "Garden of Luck", to: "/garden-of-luck" },
  { num: "05", label: "The Maison Register", to: "/register" },
];

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="announce">
        Discover the new Lady Dior Charm Universe
      </div>

      <header className="site-header">
        <div className="site-header__row">
          <button
            className="site-header__menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className="bars">
              <i />
              <i />
              <i />
            </span>
            The Maison
          </button>

          <Link to="/" className="site-header__brand">
            Dior
          </Link>

          <div className="site-header__utils">
            <span>Search</span>
            <span>Wishlist</span>
            <span>Account</span>
          </div>
        </div>
      </header>

      <div className={`menu-drawer${menuOpen ? " open" : ""}`}>
        <div className="menu-drawer__top">
          <span className="menu-drawer__title">The Maison</span>
          <button
            className="menu-drawer__close"
            onClick={() => setMenuOpen(false)}
          >
            Close
          </button>
        </div>
        <nav className="menu-drawer__nav">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
            >
              <span className="num">{item.num}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <main>{children}</main>

      <section className="newsletter">
        <div className="eyebrow">The Maison's Letters</div>
        <h3>Receive the Maison's letters.</h3>
        <form
          className="newsletter__form"
          onSubmit={(e) => e.preventDefault()}
        >
          <input type="email" placeholder="Email" />
          <button type="submit">Subscribe →</button>
        </form>
      </section>

      <footer className="site-footer">
        <nav className="site-footer__nav">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
          <span>Client Services</span>
          <span>Stores</span>
        </nav>
        <div className="site-footer__brand">Dior</div>
        <div className="site-footer__legal">
          © Christian Dior Couture. All rights reserved.
        </div>
      </footer>
    </>
  );
}
