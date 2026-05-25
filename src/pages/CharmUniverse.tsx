import { useState } from "react";
import { Link } from "react-router-dom";
import { IMG } from "../lib/assets";

const CHARMS = [
  { key: "clover", name: "Clover", meaning: "Luck of Destiny", img: IMG.charmClover, copy: "The four-leafed clover Monsieur Dior carried in every pocket. A charm for the unbidden turn of fortune." },
  { key: "daisy", name: "Daisy", meaning: "Of Beauty", img: IMG.charmDaisy, copy: "The flower of the Granville garden, picked by his mother. A charm for grace given without effort." },
  { key: "ladybug", name: "Ladybug", meaning: "Of Joy", img: IMG.charmLadybug, copy: "The small visitor on a sleeve before the first collection in 1947. A charm for delight that lands without warning." },
  { key: "lily", name: "Lily of the Valley", meaning: "Of Success", img: IMG.charmLily, copy: "Sewn into every hem at Avenue Montaigne since the beginning. A charm for the season that is about to turn." },
];

const CITIES = [
  { name: "Paris", desc: "An Evening at Avenue Montaigne", date: "March – April 2026", hash: "#paris" },
  { name: "London", desc: "A Conservatory in Mayfair", date: "May 2026", hash: "#london" },
  { name: "Milan", desc: "A Courtyard in Brera", date: "June 2026", hash: "#milan" },
  { name: "Zurich", desc: "A House on the Limmat", date: "July 2026", hash: "#zurich" },
  { name: "Berlin", desc: "An Atelier in Mitte", date: "September 2026", hash: "#berlin" },
  { name: "Copenhagen", desc: "A Garden in Frederiksstaden", date: "October 2026", hash: "#copenhagen" },
  { name: "Luxembourg", desc: "A Pavilion in the Old Town", date: "December 2026", hash: "#luxembourg" },
];

const QUIZ_OPTIONS = [
  "What I have prepared",
  "What the day brings me",
  "The light, the air, the small things",
  "An unexpected smile",
];

export default function CharmUniverse() {
  const [slots, setSlots] = useState<(string | null)[]>([null, null]);

  const addCharm = (key: string) => {
    setSlots((curr) => {
      const next = [...curr];
      const empty = next.findIndex((s) => s === null);
      if (empty === -1) {
        next[next.length - 1] = key;
      } else {
        next[empty] = key;
      }
      return next;
    });
  };

  const clear = () => setSlots([null, null]);

  const charmFor = (k: string | null) =>
    CHARMS.find((c) => c.key === k);

  return (
    <>
      <section className="hero">
        <div className="eyebrow hero__eyebrow">The Charm Universe</div>
        <h1 className="hero__title" style={{ maxWidth: 900, margin: "0 auto" }}>
          A Lady Dior, <em>written by you.</em>
        </h1>
      </section>

      <div className="container" style={{ marginTop: 60 }}>
        <img
          src={IMG.charmCloseup}
          alt="The Lady Dior chain with founding charms"
          style={{ width: "100%", maxHeight: 720, objectFit: "cover" }}
        />
      </div>

      <section className="section container">
        <div className="chain-builder">
          <div className="chain-display">
            <div className="chain-anchor">CD</div>
            {slots.map((slot, i) => {
              const c = charmFor(slot);
              return (
                <div key={i} className={`chain-slot${c ? " filled" : ""}`}>
                  <span className="slot-label">Slot {i === 0 ? "I" : "II"}</span>
                  {c ? `${c.name} · ${c.meaning}` : "Empty"}
                </div>
              );
            })}
          </div>
          <div className="chain-picker">
            <h3>Compose her chain</h3>
            <p>Choose a charm.</p>
            <div className="chain-picker__list">
              {CHARMS.map((c) => (
                <button
                  key={c.key}
                  className={`chain-picker__btn${slots.includes(c.key) ? " active" : ""}`}
                  onClick={() => addCharm(c.key)}
                >
                  <span className="name">{c.name}</span>
                  <span className="meaning">{c.meaning}</span>
                </button>
              ))}
            </div>
            <button className="chain-clear" onClick={clear}>
              Clear chain
            </button>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="two-col">
          <img src={IMG.diorPocket} alt="Christian Dior's small talismans on a marble table" />
          <div className="two-col__content">
            <div className="eyebrow">Christian Dior's Pocket</div>
            <h2 className="headline">
              Six small things, <em>always</em>.
            </h2>
            <p className="body-text">
              He carried a piece of wood, a four-leafed clover, a star, a lily
              of the valley pressed flat, a small saint, and a fragment of his
              sister's letter. Six talismans for one day of work. The Maison's
              superstition is older than the Maison itself — and it has never
              been ironic.
            </p>
            <p className="body-text">
              The Lady Dior's new chain is a discreet inheritance of that
              pocket. A place to keep the small things that mean everything,
              where they will not be lost.
            </p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">The Four Founding Charms</span>
        </div>
        <h2 className="headline" style={{ marginBottom: 60 }}>
          A garden, by <em>Anderson</em>.
        </h2>
        <div className="card-grid">
          {CHARMS.map((c) => (
            <div key={c.key} className="charm-card">
              <img src={c.img} alt={c.name} />
              <div className="charm-card__name">{c.name}</div>
              <div className="charm-card__meta">{c.meaning}</div>
              <p className="charm-card__copy">{c.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="container" style={{ marginTop: 40 }}>
        <img
          src={IMG.bagOnChairPond}
          alt=""
          style={{ width: "100%", maxHeight: 640, objectFit: "cover" }}
        />
      </div>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">A European Tour</span>
        </div>
        <h2 className="headline" style={{ marginBottom: 48 }}>
          Seven evenings, <em>seven houses.</em>
        </h2>
        <p className="body-text" style={{ maxWidth: 720, marginBottom: 40 }}>
          The four founding charms travel with the Maison. Each city is its own
          evening — a room, a ritual, a single sealed line — but the charms
          themselves belong only to the Granville garden.
        </p>
        <div className="city-list">
          {CITIES.map((c) => (
            <Link key={c.name} to={`/garden-of-luck${c.hash}`}>
              <span className="city-name">{c.name}</span>
              <span className="city-desc">{c.desc}</span>
              <span className="city-date">{c.date}</span>
              <span className="city-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="two-col reverse">
          <div className="two-col__content">
            <div className="eyebrow">The Ritual</div>
            <h2 className="headline">
              Added by hand, <em>in the boutique</em>.
            </h2>
            <p className="body-text">
              No charm leaves the Maison alone. None is sold separately. None is
              fitted at home. Every charm is set onto her chain by a single
              named artisan, whose signature is recorded in the Maison register
              beside her serial.
            </p>
            <Link to="/savoir-faire" className="link-arrow">
              The Making of the Charm →
            </Link>
          </div>
          <img src={IMG.charmFitting} alt="" />
        </div>
      </section>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">A Brief Diversion</span>
        </div>
        <h2 className="headline center-text" style={{ marginBottom: 48 }}>
          Find your <em>founding charm</em>.
        </h2>
        <div className="quiz">
          <div className="quiz__meta">Question 1 of 4</div>
          <div className="quiz__q">When the day begins, what do you trust?</div>
          <div className="quiz__options">
            {QUIZ_OPTIONS.map((q) => (
              <button key={q} className="quiz__option">
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
