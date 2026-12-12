export const site = {
  name: "Yogic Company",
  legalName: "Yogic Company",
  tagline: "",
  shortDescription: "Breathing Life",
  description:
    "Yogic Company brings ancient Indian breathing techniques and mindful postures to the forefront, guiding you toward balance, connection and a renewed sense of vitality.",
  url: "https://yogiccompany.com",
  email: "info@yogiccompany.com",
  phone: "+91 8171067206",
  phoneHref: "tel:+918171067206",
  whatsappHref: "https://wa.me/8171067206",
  // International format without "+" — what wa.me expects.
  whatsappNumber: "918171067206",
  location: "Dehradun, Uttarakhand, India",
  locationTagline: "Rooted in the Himalayas. Dehradun & Mussorie, India",
  locality: "Dehradun",
  region: "Uttarakhand",
  country: "India",
};

export const socials = [
  {
    label: "Instagram",
    meta: "Follow the practice",
    href: "https://www.instagram.com/yogacharya_manish/",
    icon: "instagram",
  },
  {
    label: "Facebook",
    meta: "Community updates",
    href: "https://www.facebook.com/sanskarshuddhiyoga",
    icon: "facebook",
  },
  {
    label: "YouTube",
    meta: "Guided sessions",
    href: "https://youtube.com/@yogiccompany",
    icon: "youtube",
  },
  {
    label: "WhatsApp",
    meta: "Message us directly",
    href: "https://wa.me/8171067206",
    icon: "whatsapp",
  },
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/aboutus" },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "All Programs", href: "/programs" },
      { label: "Serenity Blueprint", href: "/programs/serenity-blueprint" },
      { label: "Breathe Life Guide", href: "/programs/breathe-life-guide" },
      { label: "Revive Your Sleep", href: "/programs/revive-your-sleep" },
      { label: "Yogic Breathing White Paper", href: "/whitepaper" },
    ],
  },
  {
    label: "Classes",
    href: "/classes",
    children: [
      { label: "All Classes", href: "/classes" },
      { label: "Online Zoom Classes", href: "/classes#group-classes" },
      { label: "Personal Sessions", href: "/classes#personal-sessions" },
      { label: "Wellness Workshops", href: "/classes#wellness-workshops" },
      { label: "Remote Healing", href: "/healing" },
      { label: "Book a Consultation", href: "/consultation" },
    ],
  },
  {
    label: "Healing",
    href: "/we-deal-with",
    children: [
      { label: "All Wellness Areas", href: "/we-deal-with" },
      { label: "Stress & Anxiety", href: "/we-deal-with/stress-and-anxiety" },
      { label: "Back Pain", href: "/we-deal-with/back-pain" },
      { label: "Infertility", href: "/we-deal-with/infertility" },
      { label: "Mental Health", href: "/we-deal-with/mental-health" },
      { label: "Chronic Diseases", href: "/we-deal-with/chronic-diseases" },
    ],
  },
  {
    label: "Library",
    href: "/blogs",
    children: [
      { label: "Blogs", href: "/blogs" },
      { label: "Wisdom of the Sutras", href: "/sutras" },
      { label: "The Art of Stillness", href: "/meditation" },
      { label: "Yogic Breathing White Paper", href: "/whitepaper" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  { label: "Packages", href: "/packages" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "About Yogic Company", href: "/aboutus" },
      { label: "Our Programmes", href: "/programs" },
      { label: "Packages & Pricing", href: "/packages" },
      { label: "Our Classes", href: "/classes" },
      { label: "Healing", href: "/we-deal-with" },
      { label: "Remote Healing", href: "/healing" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Library",
    links: [
      { label: "Blogs", href: "/blogs" },
      { label: "Wisdom of the Sutras", href: "/sutras" },
      { label: "The Art of Stillness", href: "/meditation" },
      { label: "Yogic Breathing White Paper", href: "/whitepaper" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Start Here",
    links: [
      { label: "Book a Session", href: "/book" },
      { label: "Book a Consultation", href: "/consultation" },
      { label: "Access to Stillness", href: "/access-to-stillness" },
      { label: "General Enquiry", href: "/enquiry/general" },
      { label: "Contact Us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

export const marqueeItems = [
  "Breathing",
  "Postures",
  "Rejuvenation",
  "Pranayama",
  "Stillness",
  "Mindful Movement",
];
