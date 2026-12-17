import React from "react";
import { StarIcon } from "../design/Icons";
import { Avis, ClientLogo, visibleAvis, visibleLogos } from "../../content/avis";

// Pastilles de couleur quand un avis n'a pas de logo (reprend la palette).
const DOTS = ["#5b8e4f", "#121212", "#ffa07a"];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

// Typographie française : espaces insécables avant ! ? ; : et dans les guillemets.
const frenchSpacing = (text: string) => text.trim().replace(/ ([!?;:])/g, "\u202f$1");

const Stars: React.FC<{ rating: number }> = ({ rating }) => {
  const n = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className="we-stars" role="img" aria-label={`${n} étoiles sur 5`}>
      {Array.from({ length: n }, (_, i) => (
        <StarIcon key={i} size={20} />
      ))}
    </div>
  );
};

const QuoteMark: React.FC = () => (
  <svg width="44" height="34" viewBox="0 0 44 34" aria-hidden="true">
    <path
      d="M0 34V20C0 8 6 1.5 18 0v7c-5 1.2-8 4.5-8 10h8v17zm26 0V20c0-12 6-18.5 18-20v7c-5 1.2-8 4.5-8 10h8v17z"
      fill="currentColor"
    />
  </svg>
);

const LogoChip: React.FC<{ client: ClientLogo }> = ({ client }) => {
  const inner = client.logo ? (
    <img src={client.logo} alt={client.name} loading="lazy" />
  ) : (
    <span className="we-logo-name">{client.name}</span>
  );
  return client.url ? (
    <a className="we-logo-chip" href={client.url} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <span className="we-logo-chip">{inner}</span>
  );
};

const LogoBand: React.FC<{ clients: ClientLogo[] }> = ({ clients }) => (
  <div className="we-logos">
    <p className="we-logos-label">Ils nous ont fait confiance</p>
    <div className="we-logos-track">
      {/* Deux copies pour un défilement continu ; la seconde est ignorée des lecteurs d'écran. */}
      <ul className="we-logos-row">
        {clients.map((c) => (
          <li key={c.name}>
            <LogoChip client={c} />
          </li>
        ))}
      </ul>
      <ul className="we-logos-row" aria-hidden="true">
        {clients.map((c) => (
          <li key={`copy-${c.name}`}>
            <LogoChip client={{ ...c, url: undefined }} />
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const AvisCard: React.FC<{ avis: Avis; index: number }> = ({ avis, index }) => {
  const variant = (index % 3) + 1;
  const subtitle = [avis.role, avis.company].filter(Boolean).join(" · ");
  return (
    <figure className={`we-quote we-quote-${variant}`}>
      <div className="we-quote-top">
        {variant === 2 || !avis.rating ? <QuoteMark /> : <Stars rating={avis.rating} />}
        {avis.service && <span className="we-quote-tag">{avis.service}</span>}
      </div>
      <blockquote>{`«\u00a0${frenchSpacing(avis.quote)}\u00a0»`}</blockquote>
      <figcaption>
        {avis.logo ? (
          <span className="we-quote-logo">
            <img src={avis.logo} alt={avis.company ?? ""} loading="lazy" />
          </span>
        ) : (
          <span
            className="we-quote-dot"
            style={{ background: DOTS[index % DOTS.length] }}
            aria-hidden="true"
          >
            {initials(avis.company ?? avis.author)}
          </span>
        )}
        <span>
          <strong>{avis.author}</strong>
          {subtitle && <small>{subtitle}</small>}
        </span>
      </figcaption>
    </figure>
  );
};

const AvisSection: React.FC = () => (
  <section id="avis" className="we-testimonials" aria-labelledby="avis-title">
    <div className="we-wrap">
      <div className="we-sec-head">
        <div className="we-sec-title">
          <span className="we-eyebrow">Avis clients</span>
          <h2 id="avis-title" className="we-h2">
            Ce qu'ils <span className="we-accent">en disent</span>
          </h2>
        </div>
        <p className="we-sec-lead">
          Mairies, entreprises, associations ou particuliers : ils ont confié leur événement à Marco.
        </p>
      </div>
    </div>

    {visibleLogos.length > 0 && <LogoBand clients={visibleLogos} />}

    {visibleAvis.length > 0 && (
      <div className="we-wrap">
        <div className="we-testi">
          {visibleAvis.map((a, i) => (
            <AvisCard key={`${a.author}-${i}`} avis={a} index={i} />
          ))}
        </div>
      </div>
    )}
  </section>
);

export default AvisSection;
