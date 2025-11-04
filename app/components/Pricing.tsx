import Link from "next/link";

const plans = [
  {
    name: "Starter Trainer",
    price: "0€",
    description: "Idéal pour vendre vos premières cartes et découvrir le marché.",
    features: [
      "5 listings actifs",
      "Paiements sécurisés instantanés",
      "Analytics de prix basiques",
      "Support par chat 5j/7"
    ]
  },
  {
    name: "Pro Dealer",
    price: "49€",
    accent: true,
    description: "Optimisé pour les revendeurs réguliers et stores spécialisés.",
    features: [
      "Listings illimités",
      "Drops privés & enchères flash",
      "Conciergerie expédition express",
      "Tableau de bord premium"
    ]
  },
  {
    name: "Elite Vault",
    price: "Sur audit",
    description: "Programme sur invitation avec gestion complète de votre inventaire.",
    features: [
      "Salle des ventes personnalisée",
      "Assurance globale jusqu'à 250k€",
      "Authentification sur site",
      "Gestionnaire de compte dédié"
    ]
  }
];

export function Pricing() {
  return (
    <section id="vendre" className="container" style={{ marginTop: "6rem" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <span className="badge">
          Tarifs transparents
        </span>
        <h2 className="section-title">Choisissez la formule adaptée à votre collection</h2>
        <p className="section-subtitle" style={{ margin: "0 auto" }}>
          De la revente occasionnelle à la gestion d&apos;un stock de milliers de cartes, PokéDealers
          propose un accompagnement calibré à vos objectifs.
        </p>
      </div>
      <div className="grid cards" style={{ alignItems: "stretch" }}>
        {plans.map((plan) => (
          <article
            key={plan.name}
            className="pricing-card"
            style={
              plan.accent
                ? {
                    background:
                      "linear-gradient(155deg, rgba(244,115,33,0.3), rgba(2,6,23,0.9))",
                    border: "1px solid rgba(244,115,33,0.45)",
                    transform: "translateY(-16px)"
                  }
                : undefined
            }
          >
            <div>
              <h3 style={{ margin: 0, fontSize: "1.35rem" }}>{plan.name}</h3>
              <strong>{plan.price}</strong>
              <p style={{ color: "rgba(226,232,240,0.78)" }}>{plan.description}</p>
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "0.65rem" }}>
              {plan.features.map((feature) => (
                <li key={feature} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <span
                    style={{
                      width: "0.75rem",
                      height: "0.75rem",
                      borderRadius: "999px",
                      background: "rgba(244,115,33,0.8)"
                    }}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              href="#contact"
              className={`cta-button ${plan.accent ? "" : "secondary"}`}
              style={{ justifyContent: "center" }}
            >
              {plan.accent ? "Rejoindre PokéDealers Pro" : "Prendre contact"}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
