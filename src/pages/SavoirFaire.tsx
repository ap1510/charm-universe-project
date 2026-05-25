import { Link } from "react-router-dom";
import { IMG } from "../lib/assets";

const STEPS = [
  { num: "01", label: "The sketch", img: IMG.atelierHands },
  { num: "02", label: "The brass model", img: IMG.charmStilllife },
  { num: "03", label: "The enamel", img: IMG.charmStilllife },
  { num: "04", label: "The polishing", img: IMG.charmChain },
  { num: "05", label: "The link", img: IMG.charmCloseup },
  { num: "06", label: "The bolt", img: IMG.charmFitting },
  { num: "07", label: "The signing", img: IMG.atelierHands },
  { num: "08", label: "The register", img: IMG.atelierFlorence },
];

export default function SavoirFaire() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow hero__eyebrow">Savoir-faire</div>
        <h1 className="hero__title" style={{ maxWidth: 900, margin: "0 auto" }}>
          The making of <em>the charm.</em>
        </h1>
      </section>

      <div className="container" style={{ marginTop: 60 }}>
        <img
          src={IMG.charmFitting}
          alt="An artisan bolting a daisy charm onto the Lady Dior chain"
          style={{ width: "100%", maxHeight: 720, objectFit: "cover" }}
        />
      </div>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">The Film</span>
        </div>
        <h2 className="headline" style={{ marginBottom: 24 }}>
          Bolted by hand, <em>onto her chain</em>.
        </h2>
        <div className="film">
          <iframe
            src="https://www.youtube.com/embed/6YIAidw_Npc?rel=0&modestbranding=1&color=white"
            title="The charm bench"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <p className="body-text" style={{ fontStyle: "italic", marginTop: 16 }}>
          A film by the Maison. The charm bench, 2026.
        </p>
      </section>

      <section className="pull-quote">
        <blockquote>
          "He kept six different charms in his pockets. A piece of wood, a
          four-leafed clover, a star, a lily of the valley pressed flat. He
          never went to a fitting without them."
        </blockquote>
        <cite>— Soizic Pfaff, Head Curator, Christian Dior Archives</cite>
      </section>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">From Sketch to Chain</span>
        </div>
        <h2 className="headline" style={{ marginBottom: 32 }}>
          Eight steps, <em>one charm</em>.
        </h2>
        <p className="body-text" style={{ maxWidth: 720, marginBottom: 60 }}>
          Each Lady Dior charm passes between two ateliers and four pairs of
          hands. From the first graphite sketch in Paris to the bolt that joins
          it to her built-in chain — the work is divided as it has been since
          1947, slowly, in sequence, and never alone.
        </p>
        <div className="steps-grid">
          {STEPS.map((s) => (
            <div key={s.num} className="step">
              <img src={s.img} alt="" />
              <div className="eyebrow">{s.num}</div>
              <div className="step__label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="two-col">
          <div className="two-col__content">
            <div className="eyebrow">Spring – Summer 2026</div>
            <h2 className="headline">
              Anderson's <em>botanical celebration</em>.
            </h2>
            <p className="body-text">
              For his second season at the Maison, Jonathan Anderson returns to
              the Granville garden — the cliffside in Normandy where Christian
              Dior first learned the names of flowers from his mother. The four
              founding charms are drawn from the plants that grew there: clover
              at the edges of the lawn, daisies in the long grass, ladybugs on
              the climbing roses, and lilies of the valley along the cooler
              northern wall.
            </p>
            <p className="body-text">
              The botanical line is rendered in pale enamel and gilded brass —
              small, restrained, and unmistakably Dior.
            </p>
          </div>
          <img src={IMG.charmStilllife} alt="" />
        </div>
      </section>

      <section className="section container">
        <div className="two-col reverse">
          <div className="two-col__content">
            <div className="eyebrow">The Fitting Bench</div>
            <h2 className="headline">
              A single bolt, <em>a single signature</em>.
            </h2>
            <p className="body-text">
              The chain is not detachable — it is born with the bag. When the
              charm arrives at the boutique, it is brought to the fitting bench
              in its own muslin pouch. A single artisan opens the smallest link
              with a jeweller's spreader, slides the charm through, and closes
              the link by hand.
            </p>
            <p className="body-text">
              The fitting takes less than a minute. The register entry takes
              longer. From that moment on, the bag and her charm share a single
              signature.
            </p>
            <Link to="/charm-universe" className="link-arrow">
              Return to the Charm Universe →
            </Link>
          </div>
          <img src={IMG.charmChain} alt="" />
        </div>
      </section>
    </>
  );
}
