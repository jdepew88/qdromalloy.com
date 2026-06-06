export const site = {
  /** Document title (browser tab / search results) */
  pageTitle: "California QDRO Preparation | Patrick J. Malloy",
  /** Single H1 on the page */
  title: "California QDRO Preparation by Attorney Patrick J. Malloy",
  metaDescription:
    "California QDRO preparation and related retirement division document services by Attorney Patrick J. Malloy. Call or email for assistance with QDROs, IRA division documents, and joinders.",
  description:
    "Flat-fee preparation of Qualified Domestic Relations Orders and related retirement division documents for California family law matters.",
  canonicalUrl: "https://qdromalloy.com/",
  heroExplanation:
    "This office prepares retirement division documents used in California family law matters — including QDROs and related paperwork needed to divide qualified retirement plans and IRAs. This is general information only; contact the office to discuss your specific situation.",
  phone: {
    display: "(626) 584-5780",
    href: "tel:+16265845780",
  },
  phoneHours: "Monday–Friday, 9:00 a.m. to 5:00 p.m.",
  email: {
    display: "pjmalloy@qdromalloy.com",
    href: "mailto:pjmalloy@qdromalloy.com",
  },
  fees: {
    qdroRegular: "$1,100",
    qdroDiscounted: "$1,000",
    joinderRegular: "$425",
    joinderDiscounted: "$400",
    note:
      "Discounted QDRO and IRA letter rates apply when the fee is paid within 10 days of the bill and opening email. An additional $50 discount per QDRO may apply when multiple orders are prepared on one case. Joinder discounts apply when two or more sets are required on a case. Extra fees may apply for certain calculations — call or email to confirm what is needed for your matter.",
  },
  heroImage: {
    avif: "/images/pasadena-area.avif",
    webp: "/images/pasadena-area.webp",
    width: 480,
    height: 360,
    alt: "Pasadena, California, where the office provides remote QDRO preparation services",
  },
  disclaimer:
    "Information on this website is general information only and does not create an attorney-client relationship. Contact the office to discuss your specific matter.",
  /**
   * TODO: Confirm whether to publish a mailing address on this site.
   * qdromalloy.com lists: 221 East Walnut Street, Suite 200, Pasadena, CA 91101
   * State Bar profile (Bar #174569) lists: 244 FM 306, Suite 120, PMB 408, New Braunfels, TX 78130
   * The current site states consultations are remote and in-person office visits are not required.
   * Do not display a street address until Patrick J. Malloy confirms which address to use.
   */
} as const;

export const trustItems = [
  "Licensed California Attorney Since 1994",
  "QDRO Preparation Since 1998",
  "Remote Service Available",
] as const;

export const services = [
  {
    title: "QDROs for retirement plan division",
    description:
      "Orders to divide 401(k), pension, and other qualified retirement plans in a divorce or family law case.",
  },
  {
    title: "IRA division letters and related documents",
    description:
      "Letters and paperwork to transfer or divide IRA accounts when a separate document is required.",
  },
  {
    title: "Joinder documents when required by the plan or matter",
    description:
      "Joinder papers when the plan administrator or your case requires a party or plan to be joined.",
  },
] as const;

export const steps = [
  "Call or email the office to discuss your matter",
  "Provide the judgment and retirement plan information",
  "A draft order is prepared for your review",
  "Complete the review, approval, and signature steps for your case",
] as const;

export const whyChooseUs = [
  "Longstanding QDRO preparation experience",
  "Flat-fee structure where available",
  "Clear communication by phone, email, and mail",
  "Focused retirement division document preparation",
] as const;
