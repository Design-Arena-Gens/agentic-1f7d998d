import { marketStats, marketplaceNews } from "../data/cards";
import { Shield } from "./icons/Shield";
import { Sparkles } from "./icons/Sparkles";

export function MarketInsights() {
  return (
    <section className="container" style={{ marginTop: "6rem" }}>
      <div className="two-column">
        <div className="glass" style={{ padding: "2.75rem", display: "grid", gap: "2rem" }}>
          <div>
            <span className="badge">
              <Shield />
              Sécurité & Transparence
            </span>
            <h2 className="section-title">Un marché premium pour les collectionneurs exigeants</h2>
            <p className="section-subtitle">
              Notre équipe vérifie chaque carte, scelle les transactions et assure vos expéditions.
              Les listings sont mis à jour en temps réel avec analyses de prix et historique d&apos;enchères.
            </p>
          </div>
          <div className="market-stats">
            {marketStats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <span style={{ color: "rgba(148,163,184,0.7)" }}>{stat.label}</span>
                <strong>{stat.value}</strong>
                <small style={{ color: "rgb(52, 211, 153)", fontWeight: 500 }}>{stat.trend}</small>
              </div>
            ))}
          </div>
          <div className="trusted-logos">
            <span>
              <Sparkles /> Traders certifiés PSA
            </span>
            <span>Garanties BGS &bull; CGC</span>
            <span>Assurance ChronoSafe</span>
            <span>Support concierge 7j/7</span>
          </div>
        </div>
        <div className="glass" style={{ padding: "2.5rem", display: "grid", gap: "1.4rem" }}>
          <div>
            <span className="badge">
              <Sparkles />
              Newsroom
            </span>
            <h3 className="section-title" style={{ fontSize: "1.6rem" }}>
              Dernières actualités
            </h3>
          </div>
          <div className="grid" style={{ gap: "1rem" }}>
            {marketplaceNews.map((item) => (
              <article key={item.title} className="news-card">
                <span style={{ color: "rgba(148,163,184,0.65)", fontSize: "0.85rem" }}>
                  {item.date}
                </span>
                <strong>{item.title}</strong>
                <p style={{ margin: 0, color: "rgba(203,213,225,0.82)" }}>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
