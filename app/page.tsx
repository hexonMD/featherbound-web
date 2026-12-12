import FieldDeck from "@/components/FieldDeck";
import AppTour from "@/components/AppTour";
import { Feather, ArrowRight } from "lucide-react";
import { featured } from "@/lib/data";
import { APP_STORE_URL } from "@/lib/app-store";

export default function Home() {
  const deck = ["northern-cardinal", "blue-jay", "american-goldfinch", "barn-owl", "eastern-bluebird"].map(
    (slug) => {
      const { speciesCommon, speciesSci } = featured.find((a) => a.slug === slug)!;
      return { slug, speciesCommon, speciesSci };
    },
  );
  return (
    <main className="guide-home">
      <section className="landing">
        <div className="wrap panorama">
          <div className="intro">
            <div className="kicker">
              <Feather size={19} /> Free on iPhone &amp; iPad
            </div>
            <h1>
              Collect the birds
              <br />
              <em>around you.</em>
            </h1>
            <p>
              Snap a photo or record a song to identify a bird, even offline. Each new species adds an
              illustrated card to your field guide.
            </p>
            <div className="get-app">
              <a href={APP_STORE_URL}>
                <img
                  src="/app-store-badge.svg"
                  width="180"
                  height="60"
                  alt="Download Feather Bound on the App Store"
                />
              </a>
              <div className="scan">
                <img
                  width="84"
                  height="84"
                  src="/guide/app-store.png"
                  alt="QR code for Feather Bound on the App Store"
                />
                <span>
                  Scan to
                  <br />
                  download
                </span>
              </div>
            </div>
          </div>
          <FieldDeck birds={deck} />
        </div>
      </section>
      <AppTour />
      {/* Prints */}
      <section className="section" id="prints">
        <div className="wrap">
          <div className="kicker">The print shop</div>
          <h2>
            Bring your favourite birds <em>home.</em>
          </h2>
          <p className="lead">
            Museum-quality fine-art prints of the field-guide plates, printed to order and shipped
            worldwide. A share of every sale goes to the illustrator.
          </p>
          <div className="prints">
            {featured.slice(0, 4).map((a) => (
              <a key={a.id} className="print" href={`/print/${a.slug}`}>
                <div className="frame">
                  <img src={"/guide/" + a.slug + ".png"} alt={a.speciesCommon} loading="lazy" />
                </div>
                <div className="meta">
                  <div className="name">{a.speciesCommon}</div>
                  <div className="sci">{a.speciesSci}</div>
                  <div className="price">from ${a.priceUsd}</div>
                </div>
              </a>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 34 }}>
            <a className="cta" href="/store" style={{ display: "inline-flex" }}>
              Shop all prints <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* For artists */}
      <section className="section" id="artists">
        <div className="wrap">
          <div className="kicker">For artists</div>
          <h2>
            Illustrate the <em>guide.</em>
          </h2>
          <p className="lead">
            Every plate in FeatherBound is an open commission. Illustrators are claiming species one by one
            — your art appears in the app beside the bird you drew, credited to you, and sells as a fine-art
            print you earn from.
          </p>
          <div className="artist-cta">
            <div className="card">
              <h3>1 · Submit</h3>
              <p>
                Send us your bird illustrations. Any species in the guide can carry several artists&rsquo;
                versions.
              </p>
            </div>
            <div className="card">
              <h3>2 · We feature</h3>
              <p>
                Approved pieces appear in the app beside your bird and go on sale as museum-quality prints,
                shipped by Prodigi.
              </p>
            </div>
            <div className="card">
              <h3>3 · You earn</h3>
              <p>You earn from every print sold, with your own artist profile and portfolio on the site.</p>
            </div>
          </div>
          <details className="criteria">
            <summary>Illustration guidelines</summary>
            <h3 style={{ textAlign: "center", fontSize: 24, marginBottom: 8 }}>What we look for</h3>
            <p
              style={{
                textAlign: "center",
                color: "var(--ink-2)",
                maxWidth: 620,
                margin: "0 auto 24px",
                lineHeight: 1.5,
              }}
            >
              Art that&rsquo;s a joy in the app and holds up as a print. In short:
            </p>
            <ul className="look-for">
              <li>
                <b>True to the bird.</b> Field-guide accurate — the right plumage, proportions and the key
                marks a birder identifies it by.
              </li>
              <li>
                <b>One bird, clean plate.</b> A single species on a transparent or simple background, so it
                reads as a guide plate and drops cleanly onto a tee or mug.
              </li>
              <li>
                <b>Print-ready.</b> High resolution — 300 DPI, longest edge at least 3000px — as a PNG or
                layered file.
              </li>
              <li>
                <b>Your own work.</b> Original art you hold the rights to license — you keep the copyright
                and can keep using it anywhere else. A distinctive style is a plus; personality beats
                photorealism.
              </li>
              <li>
                <b>Species that fill gaps.</b> Common North American and European birds help most first —
                that&rsquo;s most of what players are catching.
              </li>
              <li>
                <b>A range, if you can.</b> Male/female or seasonal plumages of the same species are
                especially welcome.
              </li>
            </ul>
          </details>
          <div style={{ textAlign: "center", marginTop: 34 }}>
            <a
              className="cta"
              href="mailto:artists@featherbound.app?subject=Feather%20Bound%20artist%20submission"
            >
              Submit your art
            </a>
            <p style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 14, opacity: 0.75 }}>
              Artists keep the majority of each print sale; full contributor terms shared on acceptance.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
