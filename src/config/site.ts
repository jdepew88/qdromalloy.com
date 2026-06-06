export const site = {
  pageTitle: "California QDRO Preparation | Patrick J. Malloy",
  title: "California QDRO Preparation",
  firmName: "Law Office of Patrick J. Malloy",
  attorneyName: "Patrick J. Malloy, Esq.",
  metaDescription:
    "California QDRO preparation and related retirement division document services by Attorney Patrick J. Malloy. Call or email for assistance with QDROs, IRA division documents, and joinders.",
  tagline: "Flat-fee QDRO and retirement division document preparation for California family law matters.",
  heroSubtext:
    "Talk with the office before you commit. Discuss your plans, confirm pricing, and get clear next steps by phone or email.",
  canonicalUrl: "https://qdromalloy.com/",
  phone: {
    display: "(626) 584-5780",
    href: "tel:+16265845780",
  },
  phoneHours: "Monday–Friday, 9:00 a.m. to 5:00 p.m.",
  email: {
    display: "pjmalloy@qdromalloy.com",
    href: "mailto:pjmalloy@qdromalloy.com",
  },
  heroImage: {
    avif: "/images/hero-bokeh.avif",
    webp: "/images/hero-bokeh.webp",
    width: 1024,
    height: 682,
    alt: "Soft-focus city lights at dusk",
  },
  attorneyPhoto: {
    src: "/images/placeholder-attorney.svg",
    width: 400,
    height: 480,
    alt: "Photo placeholder — Patrick J. Malloy, Esq.",
  },
  disclaimer:
    "Information on this website is general information only and does not create an attorney-client relationship. Contact the office to discuss your specific matter.",
} as const;

export const heroHighlights = [
  { title: "Flat fee schedule", detail: "Clear per-order pricing—no hourly billing surprises." },
  { title: "Drafts prepared promptly", detail: "Orders mailed as soon as possible after documents are received." },
  { title: "QDRO-focused practice", detail: "100% retirement division work since 2006." },
] as const;

export const whoContent = {
  eyebrow: "Who",
  heading: "Patrick J. Malloy, Esq.",
  intro:
    "Licensed California attorney since December 1994. Preparing Qualified Domestic Relations Orders since 1998. Closed general divorce practice in October 2006 to concentrate entirely on QDRO and joinder preparation.",
  body:
    "Parties, attorneys, and family law professionals contact this office when a judgment calls for dividing qualified retirement plans, IRAs, or related accounts and the right court documents must be prepared correctly the first time.",
  stats: [
    { value: "1994", label: "Licensed in California" },
    { value: "1998", label: "Preparing QDROs" },
    { value: "2006", label: "QDRO-only focus" },
  ],
} as const;

export const planTypes = [
  {
    title: "Defined benefit pensions",
    description: "Traditional pension plans requiring a QDRO to assign an alternate payee's share.",
    icon: "/images/placeholder-pension.svg",
  },
  {
    title: "Defined contribution plans",
    description: "401(k), 403(b), 457, and similar accounts divided by QDRO.",
    icon: "/images/placeholder-401k.svg",
  },
  {
    title: "IRA division",
    description: "IRA letters of instruction or IRA domestic relations orders when required.",
    icon: "/images/placeholder-ira.svg",
  },
] as const;

export const services = [
  {
    title: "Qualified Domestic Relations Orders",
    description: "Court orders to divide qualified retirement plans in divorce and family law cases.",
  },
  {
    title: "IRA letters & division documents",
    description: "Transfer paperwork when the account custodian requires a separate instrument.",
  },
  {
    title: "Joinder documents",
    description: "Prepared only when the plan administrator or your matter requires them.",
  },
] as const;

export const steps = [
  {
    title: "Call or email the office",
    description: "Discuss your matter, plans involved, and what documents are needed before moving forward.",
  },
  {
    title: "Send judgment & plan information",
    description: "Provide the judgment, plan details, and any materials the office requests.",
  },
  {
    title: "Draft order prepared",
    description: "A draft QDRO or related document is prepared for your review.",
  },
  {
    title: "Review, approval & signatures",
    description: "Complete the review and signature steps required for your case.",
  },
] as const;

export const fees = {
  promoHeadline: "Pay on time, save $100",
  promoSubtext:
    "Nearly every client pays the discounted rate. Pay within 10 days of your bill and opening email and the fee below applies—not the higher standard rate.",
  regularExplainer:
    "The standard rate is $1,100 per QDRO or IRA letter and $425 per joinder set. Those amounts apply only if payment arrives after the 10-day discount window.",
  items: [
    {
      name: "QDRO or IRA letter / IRA DRO",
      price: "$1,000",
      regularPrice: "$1,100",
      unit: "per order",
      savingsLabel: "Save $100",
    },
    {
      name: "Joinder documents when required",
      price: "$400",
      regularPrice: "$425",
      unit: "per set",
      savingsLabel: "Save $25",
    },
  ],
  note:
    "An additional $50 discount per QDRO may apply when multiple orders are prepared on one case. Joinder discounts apply when two or more sets are required. Extra fees may apply for certain calculations—call or email to confirm what your matter requires.",
} as const;

export const whyTrust = [
  {
    title: "Affordability without compromise",
    description:
      "Flat fees matter—but having the order prepared correctly the first time matters more.",
  },
  {
    title: "Prompt draft preparation",
    description:
      "Draft QDROs are prepared and mailed as soon as possible, generally within days after receipt of requested documents.",
  },
  {
    title: "Clear communication",
    description:
      "Consultations by phone, email, or mail. Voicemail messages are returned promptly—usually the same or next business day.",
  },
  {
    title: "Focused QDRO experience",
    description:
      "Mr. Malloy knows how to draft a QDRO that fits the plan, follows the judgment, and meets what courts and administrators require.",
  },
] as const;

export const contactContent = {
  heading: "Ready to discuss your QDRO?",
  subtext:
    "Call or email to confirm plans, pricing, and next steps. Remote service—no in-person office visit required.",
  voicemailNote:
    "If you reach voicemail, leave your name, phone number, and a brief description of the retirement plans to be divided.",
} as const;
