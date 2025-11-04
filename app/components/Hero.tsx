import Link from "next/link";
import { Sparkles } from "./icons/Sparkles";
import { Shield } from "./icons/Shield";
import { Flash } from "./icons/Flash";

export function Hero() {
  return (
    <header className="hero container">
      <span className="badge">
        <Sparkles />
        Marche Pokémon #1 en Europe
      </span>
      <h1>Votre Deal Room pour Cartes Pokémon d&apos;Exception</h1>
      <p>
        Accédez aux meilleures enchères, ventes directes et drops privés de cartes Pokémon certifiées.
        PokaDealers authentifie chaque carte, sécurise les paiements et livre sous 48h.
      </p>
      <div className="hero-cta">
        <Link href="#market" className="cta-button">
          <Flash />
          Explorer les listings
        </Link>
        <Link href="#vendre" className="cta-button secondary">
          <Shield />
          Vendre mes cartes rares
        </Link>
      </div>
    </header>
  );
}
