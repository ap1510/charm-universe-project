import { IMG } from "../lib/assets";

const CITIES = [
  { id: "paris", name: "Paris", desc: "An Evening at Avenue Montaigne", date: "March – April 2026" },
  { id: "london", name: "London", desc: "A Conservatory in Mayfair", date: "May 2026" },
  { id: "milan", name: "Milan", desc: "A Courtyard in Brera", date: "June 2026" },
  { id: "zurich", name: "Zurich", desc: "A House on the Limmat", date: "July 2026" },
  { id: "berlin", name: "Berlin", desc: "An Atelier in Mitte", date: "September 2026" },
  { id: "copenhagen", name: "Copenhagen", desc: "A Garden in Frederiksstaden", date: "October 2026" },
  { id: "luxembourg", name: "Luxembourg", desc: "A Pavilion in the Old Town", date: "December 2026" },
];

export default function GardenOfLuck() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow hero__eyebrow">The Garden of Luck</div>
        <h1 className="hero__title" style={{ maxWidth: 900, margin: "0 auto" }}>
          Seven private evenings, <em>across Europe.</em>
        </h1>
      </section>

      <div className="container" style={{ marginTop: 60 }}>
        <img
          src={IMG.bagOnChairPond}
          alt=""
          style={{ width: "100%", maxHeight: 720, objectFit: "cover" }}
        />
      </div>

      <section className="section container">
        <div className="two-col">
          <div className="two-col__content">
            <div className="eyebrow">The Concept</div>
            <h2 className="headline">
              Six acts, <em>one defining moment</em>.
            </h2>
            <p className="body-text">
              Each evening is built as a single walk in six parts.{" "}
              <strong>The arrival</strong> — a quiet courtyard, a glass of cold
              tea. <strong>The preparation</strong> — a single attendant who
              reads aloud the meaning of the four founding charms.
            </p>
            <p className="body-text">
              <strong>The presentation</strong> — the charms shown on a velvet
              pillow. <strong>The threshold</strong> — a curtain of silk thread
              the visitor parts with her own hand. <strong>The moment</strong> —
              a room lit by a single overhead lantern, where the visitor stands
              alone for as long as she chooses.
            </p>
            <p className="body-text">
              <strong>The seal</strong> — the writing of a single line on
              Granville-watermarked parchment, sealed in wax, slipped into the
              lining of her Lady Dior. The Maison keeps no copy.
            </p>
          </div>
          <img src={IMG.fountainDaisies} alt="" />
        </div>
      </section>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">The Calendar</span>
        </div>
        <h2 className="headline" style={{ marginBottom: 48 }}>
          Seven cities, <em>one season</em>.
        </h2>
        <div className="city-list">
          {CITIES.map((c) => (
            <div key={c.id} className="city-row" id={c.id}>
              <span className="city-name">{c.name}</span>
              <span className="city-desc">{c.desc}</span>
              <span className="city-date">{c.date}</span>
              <span className="city-arrow">→</span>
            </div>
          ))}
        </div>
      </section>

      <div className="container" style={{ marginTop: 40 }}>
        <img
          src={IMG.modelBwPond}
          alt=""
          style={{ width: "100%", maxHeight: 640, objectFit: "cover" }}
        />
      </div>

      <section className="section container">
        <div className="two-col reverse">
          <div className="two-col__content">
            <div className="eyebrow">Reserve an Evening</div>
            <h2 className="headline">
              By <em>private invitation</em>.
            </h2>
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
                <label>City</label>
                <select defaultValue="">
                  <option value="" disabled>Select a city</option>
                  {CITIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label>Preferred date</label>
                <input type="date" />
              </div>
              <div className="form-field">
                <label>The moment you are preparing for (optional)</label>
                <textarea rows={3} />
              </div>
              <button className="form-submit" type="submit">Reserve my visit →</button>
            </form>
          </div>
          <img src={IMG.modelPortrait} alt="" />
        </div>
      </section>

      <section className="section container">
        <div className="two-col">
          <img src={IMG.waxSeal} alt="" />
          <div className="two-col__content">
            <div className="eyebrow">The Sealed Letter</div>
            <h2 className="headline">
              Something only <em>she knows</em>.
            </h2>
            <p className="body-text">
              At the close of every evening, the visitor sits at a low writing
              table. One line, written in her own hand, on parchment
              watermarked with the Granville lily of the valley. She seals it
              in wax with the stamp of her chosen charm and slips it, folded
              twice, into the lining of her Lady Dior. The Maison never reads
              it. The Maison never asks.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
