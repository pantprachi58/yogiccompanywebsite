import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import PackagesSection from "@/components/sections/PackagesSection";
import CtaBand from "@/components/sections/CtaBand";
import { PAYMENT_LINK } from "@/lib/content/packages";
import { programDetails, issues } from "@/lib/content/packageDetails";

export const metadata = {
  title: "Packages & Pricing",
  description:
    "Yogic Company programme packages: the 3-Month Guided Program (monthly or paid together) and Exclusive One-on-One Virtual Sessions. Start with a ₹999 personal consultation.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        title="Packages & Pricing"
        breadcrumb={[{ label: "Packages" }]}
        intro="Start with a 30-minute personal consultation, then choose the programme and payment option that suits you."
      />

      <PackagesSection />

      <section className="yc-section yc-bg-cream">
        <div className="yc-container">
          <div className="row g-4">
            {programDetails.map((item, i) => (
              <Reveal className="col-md-4 d-flex" key={item.label} delay={i * 110}>
                <article className="yc-detail-card">
                  <span className="yc-eyebrow">{item.label}</span>
                  <h3 className="yc-detail-card__title">{item.title}</h3>
                  <p className="mb-0">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="yc-section yc-bg-cream-light" id="issues">
        <div className="yc-container">
          <Reveal>
            <SectionHeading
              eyebrow="Is this you?"
              title="Book Your Video Call If You Are Facing These Issues"
              text="If any of these sound like you, this video call is designed for you."
              align="center"
            />
          </Reveal>
          <div className="row g-4 mt-4">
            {issues.map((issue, i) => (
              <Reveal className="col-md-6 col-lg-4 d-flex" key={issue.title} delay={(i % 3) * 90}>
                <article className="yc-issue-card">
                  <span className="yc-issue-card__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="yc-issue-card__title">{issue.title}</h3>
                  <p className="mb-0">{issue.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-5">
            <Button href={PAYMENT_LINK} size="lg" target="_blank" rel="noopener noreferrer">
              Book Your Video Call ₹999
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
