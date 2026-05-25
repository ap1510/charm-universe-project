import { Link } from "react-router-dom";
import { IMG } from "../lib/assets";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow hero__eyebrow">The Iconic Lady Dior</div>
        <p className="body-text" style={{ letterSpacing: "0.15em", textTransform: "uppercase", fontSize: 12 }}>
          Spring – Winter 2026
        </p>
      </section>

      <div className="image-strip">
        <img src={IMG.modelGarden} alt="" />
        <img src={IMG.charmCloseup} alt="" />
        <img src={IMG.modelBwPond} alt="" />
        <img src={IMG.bagOnChairPond} alt="" />
      </div>

      <section className="section container">
        <div className="section-eyebrow-row">
          <span className="eyebrow">A Film by the Maison</span>
          <span className="eyebrow">Granville → A European Tour</span>
        </div>

        <h1 className="display" style={{ maxWidth: 900, marginBottom: 48 }}>
          An object of desire, continually <em>rewritten</em>.
        </h1>

        <div className="two-col" style={{ marginTop: 64 }}>
          <div className="two-col__content">
            <p className="body-text">
              Now built to receive her charms. A new ecosystem, hand-fitted in
              the boutique, kept in the Maison's register.
            </p>
            <p className="body-text">
              Every Lady Dior now carries her own universe of charms.
            </p>
          </div>
          <img src={IMG.modelWalking} alt="" />
        </div>
      </section>

      <div className="image-strip" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <img src={IMG.bagCream} alt="" />
        <img src={IMG.modelPortrait} alt="" />
        <img src={IMG.bagOnChairPond} alt="" />
      </div>

      <section className="section container">
        <div className="two-col">
          <div className="two-col__content">
            <div className="eyebrow">The Charm Universe</div>
            <h2 className="headline">
              A Lady Dior, <em>written by you</em>.
            </h2>
            <p className="body-text">
              Each Lady Dior is now born with her own chain — built, not added —
              designed to receive the charms that mark her seasons and her
              unspoken intentions.
            </p>
            <p className="body-text">
              Four founding charms, drawn from the Granville garden of Christian
              Dior's childhood. None of them sold separately. Each one fitted by
              hand, in the boutique, by a single named artisan.
            </p>
            <Link to="/charm-universe" className="link-arrow">
              Discover the Universe →
            </Link>
          </div>
          <img src={IMG.charmCloseup} alt="" />
        </div>
      </section>

      <section className="pull-quote">
        <blockquote>
          "He kept six different charms in his pockets."
        </blockquote>
        <cite>— Soizic Pfaff, Head Curator, Christian Dior Archives</cite>
      </section>

      <section className="section container">
        <div className="two-col reverse">
          <div className="two-col__content">
            <p className="body-text">
              The Maison's superstition is older than the Maison itself. At the
              close of the work, a charm is fitted by hand to her chain — the
              same hand that signs the register.
            </p>
            <Link to="/savoir-faire" className="link-arrow">
              The Making of the Charm →
            </Link>
          </div>
          <img src={IMG.atelierHands} alt="" />
        </div>
      </section>

      <section className="section container">
        <div className="two-col">
          <div className="two-col__content">
            <div className="eyebrow">Spring – Winter 2026</div>
            <h2 className="headline">
              The Maison opens a <em>Garden of Luck</em>.
            </h2>
            <p className="body-text">
              Seven private evenings, across seven European houses. From Avenue
              Montaigne in the spring to a stone pavilion above the Pétrusse
              valley in December — each closes with a single sealed letter,
              slipped into the lining of her Lady Dior.
            </p>
            <Link to="/garden-of-luck" className="link-arrow">
              See the Calendar →
            </Link>
          </div>
          <img src={IMG.fountainDaisies} alt="" />
        </div>
      </section>

      <section className="section container">
        <div className="two-col reverse">
          <div className="two-col__content">
            <div className="eyebrow">For Owners</div>
            <h2 className="headline">
              Already carry a <em>Lady Dior</em>?
            </h2>
            <p className="body-text">
              Open her passport. Register her serial with the Maison and each
              charm she carries, each evening she has attended, each artisan who
              has signed for her will be kept in one quiet ledger — for her eyes
              only.
            </p>
            <Link to="/register" className="link-arrow">
              Begin her passport →
            </Link>
          </div>
          <img src={IMG.modelPortrait} alt="" />
        </div>
      </section>
    </>
  );
}
