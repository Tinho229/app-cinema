import Image from "next/image";
import { footerData } from "./footerData";
import "./ContactFooter.css";

export default function ContactFooter() {
  return (
    <footer className="contact-footer">
      {/* LEFT: Main visual */}
      <section className="cf-visual">
        <Image
          src={footerData.mainImage}
          alt="Main visual"
          fill
          loading="lazy"
          quality={85}
          sizes="(max-width: 700px) 260px, (max-width: 1100px) 340px, 360px"
          className="cf-visual__image"
        />

        <div className="cf-visual__overlay" />
      </section>

      {/* RIGHT: Grid */}
      <div className="cf-right">
        {/* Avant-première event info */}
        <section className="cf-card cf-opening">
          <h3 className="cf-card__title">{footerData.openingTitle}</h3>

          <div className="cf-opening__list">
            {footerData.openingHours.map((item) => (
              <div className="cf-opening__row" key={item.day}>
                <span className="cf-opening__day">{item.day}</span>
                <span className="cf-opening__hours">{item.hours}</span>
              </div>
            ))}
          </div>

          <div className="cf-opening__tickets">
            <p className="cf-opening__ticket-title">{footerData.ticketTitle}</p>
            <table className="cf-opening__table">
              <tbody>
                {footerData.tickets.map((t) => (
                  <tr key={t.category}>
                    <td className="cf-opening__cat">{t.category}</td>
                    <td className="cf-opening__price">{t.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cf-opening__reservation">
            <span className="cf-opening__res-label">Infos &amp; réservation</span>
            <a href={`tel:${footerData.reservationPhone}`} className="cf-opening__res-phone">
              {footerData.reservationPhone}
            </a>
          </div>

          <p className="cf-opening__tagline">{footerData.tagline}</p>
        </section>


        {/* Gallery */}
        <section className="cf-gallery" aria-label="Galerie du film">
          {footerData.gallery.map((photo) => (
            <div className="cf-gallery__item" key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 700px) 45vw, (max-width: 1100px) 25vw, 18vw"
                style={{ objectPosition: photo.position }}
              />
            </div>
          ))}
        </section>
        

        {/* Map */}
        <section className="cf-card cf-map">
          <a
            className="cf-map__link"
            href="https://www.google.com/maps/search/?api=1&query=Hôtel+Mavilla,+Cotonou,+Bénin"
            target="_blank"
            rel="noreferrer"
            aria-label="Ouvrir l'itinéraire vers l'Hôtel Mavilla sur Google Maps"
          >
            <iframe
              title="Hôtel Mavilla Cotonou — carte"
              src="https://www.google.com/maps?q=Hôtel+Mavilla,+Cotonou,+Bénin&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </a>
        </section>

        {/* Contact */}
        <section className="cf-card cf-contact">
          <h3 className="cf-card__title">{footerData.contactTitle}</h3>

          <div className="cf-contact__list">
            <div className="cf-contact__row">
              <span className="cf-contact__label">{footerData.phoneLabel}</span>
              <a href={`tel:${footerData.phone}`}>{footerData.phone}</a>
            </div>
          </div>
        </section>

        {/* Barre du bas : 4 petites portions */}
        <div className="cf-legal">
          <a
            className="cf-legal__cell cf-legal__site"
            href={footerData.site.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="cf-legal__name">{footerData.site.label} ↗</span>
            <span className="cf-legal__copy">{footerData.copyright}</span>
          </a>

        </div>
      </div>
    </footer>
  );
}