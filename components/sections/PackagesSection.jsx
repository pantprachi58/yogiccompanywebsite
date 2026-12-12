import { FiCheck } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { packages, PAYMENT_LINK } from "@/lib/content/packages";

export default function PackagesSection({
  eyebrow = "Programs & Pricing",
  title = "Begin with a 30-minute consultation. Then choose the path that suits you.",
  text = "Our guided program runs for a minimum of 3 months, because real change in anxiety, sleep and mood needs steady practice.",
  background = "yc-bg-cream-light",
}) {
  return (
    <section className={`yc-section ${background}`} id="packages">
      <div className="yc-container">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} text={text} align="center" />
        </Reveal>
        <div className="row g-4 mt-4 align-items-stretch">
          {packages.map((pkg, i) => (
            <Reveal className="col-md-6 col-xl-4 d-flex" key={pkg.id} delay={i * 110}>
              <article className={`yc-package${pkg.featured ? " yc-package--featured" : ""}`}>
                {pkg.badge && <span className="yc-package__badge">{pkg.badge}</span>}
                <span className="yc-package__step">{pkg.step}</span>
                <h3 className="yc-package__name">{pkg.name}</h3>
                <div className="yc-package__price">
                  {pkg.comparePrice && <s className="yc-package__compare">{pkg.comparePrice}</s>}
                  <strong>{pkg.price}</strong>
                  <span>{pkg.period}</span>
                </div>
                {pkg.note && <p className="yc-package__note">{pkg.note}</p>}
                {pkg.description && <p className="yc-package__desc">{pkg.description}</p>}
                <ul className="yc-package__features">
                  {pkg.features.map((f) => (
                    <li key={f}>
                      <FiCheck aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  href={PAYMENT_LINK}
                  variant={pkg.featured ? "light" : "primary"}
                  className="yc-package__cta"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {pkg.cta}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="yc-package__footnote">
          One-time ₹999 consultation · No hidden charges, no auto-renewal · 1-on-1 personal sessions available on request.
        </p>
      </div>
    </section>
  );
}
