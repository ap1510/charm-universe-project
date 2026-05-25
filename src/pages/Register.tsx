import { Link } from "react-router-dom";
import { IMG } from "../lib/assets";

export default function Register() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow hero__eyebrow">The Maison Register</div>
        <h1 className="hero__title" style={{ maxWidth: 900, margin: "0 auto" }}>
          Begin her <em>passport</em>.
        </h1>
        <p className="body-text" style={{ maxWidth: 640, margin: "24px auto 0" }}>
          Already own a Lady Dior? Register her with the Maison. Each charm she
          carries, each city she has visited, each artisan who has signed for
          her — kept in one quiet ledger, for her eyes only.
        </p>
      </section>

      <div className="container" style={{ marginTop: 60 }}>
        <img
          src={IMG.charmCloseup}
          alt="The Lady Dior with her built-in charm chain"
          style={{ width: "100%", maxHeight: 640, objectFit: "cover" }}
        />
      </div>

      <section className="section container">
        <div className="two-col">
          <div className="two-col__content">
            <div className="eyebrow">Registration</div>
            <h2 className="headline">The opening of her ledger.</h2>
            <form className="form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-field">
                <label>Your name</label>
                <input type="text" />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input type="email" />
              </div>
              <div className="form-field">
                <label>Bag serial number</label>
                <input type="text" />
                <span className="hint">
                  Engraved on the leather tag inside her cannage lining. Your
                  boutique can read it to you.
                </span>
              </div>
              <div className="form-field">
                <label>City of fitting</label>
                <select defaultValue="">
                  <option value="" disabled>Select a city</option>
                  <option>Paris · Avenue Montaigne</option>
                  <option>London</option>
                  <option>Milan</option>
                  <option>Zurich</option>
                  <option>Berlin</option>
                  <option>Copenhagen</option>
                  <option>Luxembourg</option>
                  <option>Another boutique</option>
                </select>
              </div>
              <div className="form-field">
                <label>Date of fitting</label>
                <input type="date" />
              </div>
              <div className="form-field">
                <label>Her founding charm</label>
                <select defaultValue="">
                  <option value="" disabled>Select a charm</option>
                  <option>Clover · Luck of Destiny</option>
                  <option>Daisy · Of Beauty</option>
                  <option>Ladybug · Of Joy</option>
                  <option>Lily of the Valley · Of Success</option>
                  <option>None yet</option>
                </select>
              </div>
              <button className="form-submit" type="submit">Open her passport →</button>
            </form>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>A Passport Preview</div>
            <h2 className="headline" style={{ marginBottom: 32 }}>
              What a registered <em>owner sees</em>.
            </h2>
            <div className="passport">
              <div className="passport__top">
                <span>Maison</span>
                <span>2026</span>
                <span>Sealed</span>
              </div>
              <div className="passport__title">The Maison Register · Passport</div>
              <div className="passport__name">Margaux L.</div>
              <div className="passport__serial">№ 1947 · CD · 04621</div>
              <div className="passport__rows">
                <div className="passport__row">
                  <span className="label">In the name of</span>
                  <span className="value">Margaux L.</span>
                </div>
                <div className="passport__row">
                  <span className="label">Serial</span>
                  <span className="value">№ 1947 · CD · 04621</span>
                </div>
                <div className="passport__row">
                  <span className="label">Fitted in</span>
                  <span className="value">Paris · Avenue Montaigne</span>
                </div>
                <div className="passport__row">
                  <span className="label">By the hand of</span>
                  <span className="value">Lucia M.</span>
                </div>
                <div className="passport__row">
                  <span className="label">Founding charm</span>
                  <span className="value">Clover · Luck of Destiny</span>
                </div>
                <div className="passport__row">
                  <span className="label">Next invitation</span>
                  <span className="value">Luxembourg · December</span>
                </div>
                <div className="passport__row">
                  <span className="label">Evenings attended</span>
                  <span className="value" style={{ fontSize: 14, lineHeight: 1.6 }}>
                    An Evening at Avenue Montaigne · Paris, April 2026
                    <br />
                    A Courtyard in Brera · Milan, June 2026
                  </span>
                </div>
              </div>
              <div className="passport__footer">Her next evening awaits.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">What the Register gives you</span>
        </div>
        <h2 className="headline" style={{ marginBottom: 60 }}>
          Three small <em>privileges</em>.
        </h2>
        <div className="privileges">
          <div className="privilege">
            <div className="privilege__num">01</div>
            <h4>First word of the Garden</h4>
            <p>
              When her city's Garden opens, the invitation arrives in your inbox
              a fortnight before the world knows.
            </p>
          </div>
          <div className="privilege">
            <div className="privilege__num">02</div>
            <h4>A letter every season</h4>
            <p>
              Four letters a year, written by the Maison. New charms, archival
              notes, the artisan behind your bag.
            </p>
          </div>
          <div className="privilege">
            <div className="privilege__num">03</div>
            <h4>Her anniversary, remembered</h4>
            <p>
              On the date of her fitting each year, a hand-pressed card from
              Florence. A small ritual, kept only by the Maison.
            </p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">Where she travels next</span>
        </div>
        <h2 className="headline" style={{ marginBottom: 40 }}>
          Two doors, <em>held open</em>.
        </h2>
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          <Link to="/garden-of-luck" className="link-arrow">
            See the Calendar →
          </Link>
          <Link to="/savoir-faire" className="link-arrow">
            Discover the Savoir-faire →
          </Link>
        </div>
      </section>
    </>
  );
}
