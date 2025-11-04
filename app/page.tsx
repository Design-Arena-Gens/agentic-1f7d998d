import { Hero } from "./components/Hero";
import { CardShowcase } from "./components/CardShowcase";
import { MarketInsights } from "./components/MarketInsights";
import { Pricing } from "./components/Pricing";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { trustedShops } from "./data/cards";

export default function Home() {
  return (
    <main style={{ width: "100%", paddingBottom: "4rem" }}>
      <Hero />
      <CardShowcase />
      <MarketInsights />
      <section id="drops" className="container" style={{ marginTop: "6rem" }}>
        <div className="glass" style={{ padding: "2.5rem", display: "grid", gap: "1.8rem" }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <span className="badge">Drops privés</span>
            <h2 className="section-title" style={{ margin: 0 }}>
              Les drops du vendredi soir
            </h2>
            <p className="section-subtitle">
              Chaque semaine, nous ouvrons un salon de vente limité à 200 membres pour des cartes
              ultra rares, avec authentification en direct et paiements sous séquestre.
            </p>
          </div>
          <div className="grid" style={{ gap: "1rem" }}>
            <article className="news-card">
              <span className="tag legendary">Drop légendaire</span>
              <strong>Collection complète Neo Destiny PSA 10</strong>
              <p style={{ margin: 0 }}>
                16 cartes holo, estimation 42 000€. Acheteurs pré-qualifiés, enchères silencieuses
                clôturées le 14 juin à 21h CET.
              </p>
            </article>
            <article className="news-card">
              <span className="tag shadow">Shadow Drop</span>
              <strong>Booster Base Set 1999 scellé</strong>
              <p style={{ margin: 0 }}>
                Certification BBCe incluse. Livraison coffre-fort en Europe sous 72h. Mise à prix 7
                500€.
              </p>
            </article>
            <article className="news-card">
              <span className="tag">Meta compétitif</span>
              <strong>Deck Worlds 2024 - Build Lugia VSTAR</strong>
              <p style={{ margin: 0 }}>
                Liste complète + cartes alternatives full art. Coach stratégique dédié pour vos tournois
                régionaux.
              </p>
            </article>
          </div>
          <div className="showcase-footer" style={{ justifyContent: "flex-start", gap: "1.5rem" }}>
            <a href="#contact" className="cta-button">
              Demander un accès VIP
            </a>
            <span>Places limitées &bull; Vérification identité requise</span>
          </div>
        </div>
      </section>
      <Pricing />
      <section className="container" style={{ marginTop: "6rem" }}>
        <div className="glass" style={{ padding: "2.5rem", display: "grid", gap: "1.25rem" }}>
          <span className="badge">Revendeurs vérifiés</span>
          <h2 className="section-title" style={{ margin: 0 }}>
            Ils dealent déjà sur PokéDealers
          </h2>
          <p className="section-subtitle">
            Un réseau international de boutiques spécialisées et de collectionneurs certifiés, prêts à
            sécuriser vos transactions et expéditions.
          </p>
          <div className="trusted-logos">
            {trustedShops.map((shop) => (
              <span key={shop}>{shop}</span>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
      <Footer />
    </main>
  );
}
