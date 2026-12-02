import { HERO_BLUR, HERO_DIM } from "@/lib/showcaseState";
import {
  GALLERY_EYEBROW,
  GALLERY_TITLE,
  TESTIMONIALS,
} from "./testimonials";
import "./TransformationGallery.css";

export function TransformationGallery() {
  return (
    <div className="tg-layer">
      <div className="tg-bg" aria-hidden="true">
        <img
          src="/images/hero.webp"
          alt="Fèmi — affiche du film"
          loading="lazy"
          decoding="async"
          style={{ filter: `blur(${HERO_BLUR}px)`, transform: "scale(1.08)" }}
        />
        <div className="tg-bg__dim" style={{ opacity: 1 - HERO_DIM }} />
      </div>

      <div className="tg-inner">
        <div className="tg-left">
          <p className="tg-eyebrow">
            <i aria-hidden="true" />
            {GALLERY_EYEBROW}
          </p>

          <h2 className="tg-title">
            {GALLERY_TITLE.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>

          <p className="tg-lead">
            Le 22 Décembre, découvre avec
            <br />
            Nous le <strong>retour glorieux de Fèmi </strong>.
          </p>
        </div>

        <div className="tg-dial">
          {/* Demi-cercle occupant ~85 % de la hauteur avec cercle transparent sur son périmètre */}
          <svg
            className="tg-dial__svg"
            viewBox="0 0 360 600"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {/* Arc demi-cercle (centre à x=340, y=300, rayon=270, côté gauche) */}
            <path
              d="M 340 30 A 270 270 0 0 0 340 570"
              fill="none"
              stroke="rgba(255, 255, 255, 0.28)"
              strokeWidth="1.5"
            />
            {/* Repères discrets pour les 3 témoignages sur l'arc */}
            <circle cx="205" cy="66.2" r="3.5" fill="rgba(255, 255, 255, 0.45)" />
            <circle cx="70" cy="300" r="3.5" fill="rgba(255, 255, 255, 0.45)" />
            <circle cx="205" cy="533.8" r="3.5" fill="rgba(255, 255, 255, 0.45)" />

            {/* Cercle transparent visible par ses bords qui glisse sur le périmètre */}
            <circle
              className="tg-dial__orb"
              cx="205"
              cy="66.2"
              r="16"
              fill="transparent"
              stroke="#ffffff"
              strokeWidth="2"
            />
          </svg>

          {/* Au centre du demi-cercle : le chiffre et le texte qui changent au scroll */}
          <div className="tg-dial__center">
            {TESTIMONIALS.map((item, i) => (
              <article key={`${item.name}-${i}`} className="tg-dial__item">
                <div className="tg-dial__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                  <span> / {String(TESTIMONIALS.length).padStart(2, "0")}</span>
                </div>

                <p className="tg-name">{item.name}</p>

                <p className="tg-quote">“{item.quote}”</p>

                <dl className="tg-meta">
                  <div>
                    <dt>Focus :</dt>
                    <dd>{item.program}</dd>
                  </div>
                  <div>
                    <dt>Impact :</dt>
                    <dd>{item.result}</dd>
                  </div>
                  <div>
                    <dt>Initiative :</dt>
                    <dd>{item.duration}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
