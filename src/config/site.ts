export const site = {
  pageTitle: "California QDRO Preparation | Patrick J. Malloy",
  title: "California QDRO Preparation",
  firmName: "Law Office of Patrick J. Malloy",
  attorneyName: "Patrick J. Malloy, Esq.",
  metaDescription:
    "California QDRO preparation and related retirement division document services by Attorney Patrick J. Malloy. Call or email for assistance with QDROs, IRA division documents, and joinders.",
  tagline: "Flat-fee QDRO and retirement division document preparation for California family law matters.",
  heroSubtext:
    "Discuss your plans, confirm pricing, and learn the next steps before moving forward.",
  canonicalUrl: "https://qdromalloy.com/",
  phone: {
    display: "(626) 584-5780",
    href: "tel:+16265845780",
  },
  primaryPhoneCta: "Call to Discuss Your QDRO",
  emailCta: "Email the Office",
  remoteServiceLine:
    "Services are available for California family law matters by phone, email, and mail. No office visit required.",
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
  { title: "Licensed California attorney", detail: "Preparing QDROs since 1998; QDRO-focused practice since 2006." },
  { title: "QDRO-focused practice", detail: "Retirement division documents have been the sole focus of this office since 2006." },
] as const;

export const whoContent = {
  eyebrow: "Who",
  heading: "Patrick J. Malloy, Esq.",
  intro:
    "Licensed California attorney since December 1994. Preparing Qualified Domestic Relations Orders since 1998. Closed general divorce practice in October 2006 to concentrate entirely on QDRO and joinder preparation.",
  body:
    "Parties, attorneys, and family law professionals contact this office when a judgment calls for dividing qualified retirement plans, IRAs, or related accounts and the court documents must be prepared with care.",
  stats: [
    { value: "1994", label: "Licensed in California" },
    { value: "1998", label: "Preparing QDROs" },
    { value: "2006", label: "QDRO-only focus" },
  ],
} as const;

export const whatWePrepareContent = {
  eyebrow: "Services",
  heading: "Retirement division documents for California family law",
  intro:
    "Flat-fee preparation of QDROs, IRA division documents, and joinders when required by your judgment or plan administrator.",
} as const;

export const whatWePrepare = [
  {
    title: "QDROs for defined benefit pension plans",
    description:
      "Court orders to divide traditional pension plans and assign an alternate payee's share.",
    icon: "/images/placeholder-pension.svg",
  },
  {
    title: "QDROs for defined contribution plans",
    description:
      "401(k), 403(b), 457, and similar accounts. Court orders to divide these retirement plans under your judgment.",
    icon: "/images/placeholder-401k.svg",
  },
  {
    title: "IRA letters / IRA DROs",
    description:
      "Letters of instruction or IRA domestic relations orders when the custodian requires them.",
    icon: "/images/placeholder-ira.svg",
  },
  {
    title: "Joinder documents when required",
    description:
      "Prepared only when the plan administrator or your matter requires them.",
    icon: "/images/placeholder-joinder.svg",
  },
] as const;

export const steps = [
  {
    title: "Call or email",
    description: "Discuss your matter, plans involved, and what documents are needed before moving forward.",
  },
  {
    title: "Send judgment and plan information",
    description: "Provide the judgment, plan details, and any materials the office requests.",
  },
  {
    title: "Draft order prepared",
    description: "A draft QDRO or related document is prepared for your review.",
  },
  {
    title: "Review, approval, and signature process",
    description: "Complete the review and signature steps required for your case.",
  },
] as const;

export const fees = {
  promoHeadline: "Pay on time, save $100",
  promoSubtext:
    "Pay within 10 days of your bill and opening email and the discounted rate below applies—not the higher standard rate.",
  regularExplainer:
    "The standard rate is $1,100 per QDRO or IRA Letter of Instruction. Those amounts apply only if payment arrives after the 10-day discount window.",
  items: [
    {
      name: "QDRO or IRA Letter of Instruction",
      price: "$1,000",
      regularPrice: "$1,100",
      unit: "per order",
      savingsLabel: "Save $100",
    },
    {
      name: "Joinder documents when required",
      price: "$450",
      unit: "per set of joinder documents",
      regularNote:
        "Multiple joinders are billed at $425 per set when two or more sets are required on one case.",
    },
  ],
  multiDiscount: {
    headline: "Further discounts on one case",
    qdroLine:
      "An additional $50 discount applies for each QDRO when multiple orders are prepared on the same case.",
  },
  calculationsNote:
    "If calculations are required, a third-party actuarial service will have to be used.",
} as const;

export const whyTrustContent = {
  audienceLine:
    "Assisting self-represented parties and attorneys with California QDRO preparation.",
  intro:
    "Retirement division orders affect your financial future. This office focuses on clear fees, careful drafting, and responsive service.",
} as const;

export const whyTrust = [
  {
    title: "Affordability without compromise",
    description:
      "Flat fees matter—and careful drafting of the order matters just as much.",
  },
  {
    title: "Prompt draft preparation",
    description:
      "Drafts are prepared promptly after requested documents are received.",
  },
  {
    title: "Clear communication",
    description:
      "Consultations by phone, email, or mail. Voicemail messages are returned as promptly as possible—often the same or next business day.",
  },
  {
    title: "Focused QDRO experience",
    description:
      "Mr. Malloy knows how to draft a QDRO that fits the plan, follows the judgment, and meets what courts and administrators require.",
  },
] as const;

export const contactContent = {
  heading: "Ready to discuss your QDRO?",
  subtext: "Call or email to confirm plans, pricing, and next steps for your matter.",
  voicemailNote:
    "If you reach voicemail, leave your name, phone number, and a brief description of the retirement plans to be divided.",
} as const;
