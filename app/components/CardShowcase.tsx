import Image from "next/image";
import { featuredCards } from "../data/cards";
import { Sparkles } from "./icons/Sparkles";

export function CardShowcase() {
  return (
    <section id="market" className="cards-showcase container">
      <div className="glass card-frame">
        <div className="meta">
          <span className="badge">
            <Sparkles />
            Sélection du jour
          </span>
          <span>Livraison sécurisée &bull; Paiement protégé</span>
        </div>
        <div className="card-gallery">
          {featuredCards.map((card) => (
            <article key={card.id} className="glass" style={{ padding: "0.75rem" }}>
              <Image
                src={card.image}
                alt={`${card.name} - ${card.set}`}
                width={320}
                height={452}
                style={{ borderRadius: "18px" }}
              />
              <div className="meta" style={{ padding: "0.35rem 0.25rem 0.75rem" }}>
                <div>
                  <strong>{card.name}</strong>
                  <p style={{ margin: 0, color: "rgba(148,163,184,0.75)", fontSize: "0.85rem" }}>
                    {card.set} • {card.grade}
                  </p>
                </div>
                <div className="price">€{card.price.toLocaleString("fr-FR")}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {card.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="showcase-footer">
          <span> cartes vérifiées quotidiennement &bull; Garantie satisfaction </span>
          <a href="#drops" className="cta-button secondary">
            Voir les drops privés
          </a>
        </div>
      </div>
    </section>
  );
}
