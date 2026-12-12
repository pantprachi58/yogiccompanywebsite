// Pricing packages, sourced from https://lp.yogiccompany.in/
export const PAYMENT_LINK = "https://rzp.io/rzp/yogiccompany";

export const packages = [
  {
    id: "monthly",
    step: "Option A · Pay monthly",
    name: "3-Month Guided Program — Pay Monthly",
    price: "₹25,000",
    period: "per month",
    note: "3 × ₹25,000 = ₹75,000 · Mon–Sat, 7:00 AM",
    features: [
      "Minimum 3-month commitment",
      "Personalised assessment and plan",
      "Guided breathwork & mind-body practices",
      "Regular progress monitoring",
      "Direct guidance from Yogacharya Manish",
    ],
    cta: "Start With ₹999 Consultation",
  },
  {
    id: "three-months",
    step: "Option B · Pay together",
    badge: "Best value",
    name: "3-Month Guided Program — Pay Together",
    price: "₹60,000",
    comparePrice: "₹75,000",
    period: "for 3 months",
    note: "Save ₹15,000",
    features: [
      "Everything in Option A",
      "One payment, zero monthly hassle",
      "Ongoing progress monitoring",
      "Long-term wellness planning",
      "₹15,000 lower than paying monthly",
    ],
    cta: "Start With ₹999 Consultation",
    featured: true,
  },
  {
    id: "premium",
    step: "Exclusive · One-on-One",
    badge: "Premium",
    name: "Exclusive One-on-One Virtual Sessions",
    price: "₹2,50,000",
    period: "per month",
    note: "Premium One-on-One Virtual Program",
    features: [
      "Personalised 1:1 guidance",
      "Fully customised wellness plan",
      "Live virtual interactive sessions",
      "Completely flexible timings",
      "Continuous support and progress tracking",
    ],
    cta: "Start With ₹999 Consultation",
  },
];
