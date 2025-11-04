import Link from "next/link";

export function ContactSection() {
  return (
    <section id="contact" className="container" style={{ marginTop: "6rem" }}>
      <div className="two-column">
        <div className="contact-card">
          <div>
            <span className="badge">Conciergerie Deal Room</span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              Nous trouvons la carte qu&apos;il vous faut
            </h2>
            <p className="section-subtitle">
              Décrivez votre recherche : édition, grade, budget cible. Notre équipe vous propose des
              vendeurs certifiés et négocie pour vous sous 24h.
            </p>
          </div>
          <form>
            <input type="text" name="name" placeholder="Nom complet" required />
            <input type="email" name="email" placeholder="Email professionnel" required />
            <textarea
              name="message"
              rows={4}
              placeholder="Je recherche une carte Dracaufeu 1st Edition PSA 10..."
              required
            />
            <button type="submit" className="cta-button" style={{ justifyContent: "center" }}>
              Lancer la recherche personnalisée
            </button>
          </form>
        </div>
        <div className="newsletter">
          <h3 style={{ margin: 0, fontSize: "1.35rem" }}>Drops privés chaque vendredi</h3>
          <p style={{ margin: 0 }}>
            Recevez les accès VIP aux enchères silencieuses, rapports de prix et arrivages
            scellés. Spots limités à 1 000 abonnés.
          </p>
          <form>
            <input type="email" placeholder="Email de collectionneur" required />
            <button
              type="submit"
              className="cta-button"
              style={{
                justifyContent: "center",
                background: "rgba(15,23,42,0.85)",
                border: "1px solid rgba(15,23,42,0.45)"
              }}
            >
              Rejoindre le club
            </button>
          </form>
          <div style={{ display: "grid", gap: "0.5rem", fontSize: "0.85rem" }}>
            <span>• Offres exclusives et listings avant publication</span>
            <span>• Prix de réserve révélés 24h avant chaque drop</span>
            <span>
              • Accès à notre{" "}
              <Link href="#" style={{ textDecoration: "underline" }}>
                canal Discord Premium
              </Link>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
