/**
 * Single site configuration.
 * Rename the business, set the real domain, and fill in contact,
 * booking and price values here. Page copy reads these fields
 * rather than hard-coding them.
 */

export type BookingProvider = "cal.com" | "calendly" | "google-calendar";

export type BookingEvent = {
  id: string;
  name: string;
  duration: string;
  summary: string;
  /** Iframe URL. Empty string shows the request-a-time form. */
  embedUrl: string;
  needsLocation: boolean;
};

export type CarePlan = {
  id: string;
  name: string;
  monthly: number;
  summary: string;
  includes: string[];
};

export const site = {
  name: "Legacy Tech Rescue",
  tagline: "We keep your old systems running and safe.",
  description:
    "Legacy Tech Rescue keeps old, broken and out-of-support systems running and safe for UK businesses, remotely or on site, at fixed prices.",
  /**
   * Public origin, with no trailing slash.
   * Used for canonical URLs, Open Graph and the sitemap.
   */
  url: "https://example.com",
  locale: "en-GB",
  email: "hello@example.com",
  /**
   * PLACEHOLDERS. Replace before launch. Do not leave these live.
   * phoneTel is used in tel: links and must include the leading +.
   * whatsappNumber is digits only, country code included, no plus.
   */
  phoneDisplay: "+44 0000 000000",
  phoneTel: "+440000000000",
  whatsappDisplay: "+44 0000 000000",
  whatsappNumber: "440000000000",
  hours: {
    summary: "Monday to Friday, 8:30am to 6:00pm, UK time",
    opens: "08:30",
    closes: "18:00",
  },
  response: {
    urgent: "We aim to phone you within one hour during working hours.",
    standard: "Every other enquiry gets a reply the same working day.",
    outOfHours:
      "Messages sent outside working hours are picked up the next working morning. Mark the note urgent if the business has stopped.",
  },
  form: {
    /**
     * Where enquiry forms POST. Leave "" until you have an endpoint:
     * the forms then fall back to email.
     * Example: "https://forms.example.com/legacy-tech-rescue"
     */
    endpoint: "",
    /**
     * Cloudflare Turnstile public site key. Leave "" to hide the widget.
     * The secret key belongs on the server that receives the form, not here.
     */
    turnstileSiteKey: "",
  },
  booking: {
    /**
     * Swap the provider when you change tools. The iframe URL on each
     * event is what is actually embedded.
     * Cal.com: https://cal.com/your-name/event
     * Calendly: https://calendly.com/your-name/event
     * Google Calendar: the appointment schedule URL.
     */
    provider: "cal.com" as BookingProvider,
    events: [
      {
        id: "triage",
        name: "Free 15-minute triage call",
        duration: "15 minutes",
        summary:
          "A short call to hear what has broken, say whether we can help, and tell you the next step. No charge and no obligation.",
        embedUrl: "",
        needsLocation: false,
      },
      {
        id: "health-check",
        name: "Remote health check session",
        duration: "Booked session",
        summary:
          "A remote session to inspect one system, test the backup and leave you with written findings. Priced from the health check figure on the pricing page.",
        embedUrl: "",
        needsLocation: false,
      },
      {
        id: "on-site",
        name: "On-site visit or survey",
        duration: "Half day or full day",
        summary:
          "We come to your premises, look at the system in place, and agree what should be secured before we leave. Tell us the postcode so we can plan the visit.",
        embedUrl: "",
        needsLocation: true,
      },
      {
        id: "emergency",
        name: "Emergency callback",
        duration: "We phone you",
        summary:
          "Use this when something the business depends on is down or about to stop. We aim to call within one hour in working hours.",
        embedUrl: "",
        needsLocation: false,
      },
    ] as BookingEvent[],
  },
  prices: {
    healthCheckFrom: 395,
    dayRate: 650,
    currency: "GBP",
    vatNote: "Prices exclude VAT.",
    carePlans: [
      {
        id: "watch",
        name: "Watch",
        monthly: 149,
        summary: "For one stable system that must keep running.",
        includes: [
          "A monthly check of the backup we agreed, including a restore test where that is practical",
          "Email support on working days",
          "Up to one hour of remote help each month",
          "Anything beyond that quoted as a fixed price, or charged at the day rate if you ask us to carry on",
        ],
      },
      {
        id: "maintain",
        name: "Maintain",
        monthly: 295,
        summary: "For a system that still changes, or more than one machine.",
        includes: [
          "Everything in Watch",
          "Up to three hours of remote help each month",
          "A short written note when we change something",
          "Monitoring checks for anything we fitted during the on-site setup",
        ],
      },
      {
        id: "priority",
        name: "Priority",
        monthly: 495,
        summary: "For a system the working day depends on.",
        includes: [
          "Everything in Maintain",
          "A same-day remote response target in working hours",
          "Up to six hours of remote help each month",
          "One planned on-site visit a year in our listed towns, booked ahead",
        ],
      },
    ] as CarePlan[],
  },
  /** Leave blank until you have them. They are omitted from the site when empty. */
  companyNumber: "",
  vatNumber: "",
  travelNote:
    "Travel is included in the day rate for on-site work in the towns on our locations pages. Visits farther away are quoted before we book the day.",
};

export const telHref = `tel:${site.phoneTel}`;

export const mailHref = `mailto:${site.email}`;

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  `Hello ${site.name}, I need help with an old system.`,
)}`;

export const gbp = (amount: number): string =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: site.prices.currency,
    maximumFractionDigits: 0,
  }).format(amount);

export const bookingEvent = (id: string): BookingEvent => {
  const event = site.booking.events.find((item) => item.id === id);
  if (!event) {
    throw new Error(`Unknown booking event: ${id}`);
  }
  return event;
};

/** Iframe address for a booking event. Cal.com links gain embed mode. */
export const bookingFrameSrc = (event: BookingEvent): string => {
  const url = event.embedUrl.trim();
  if (!url) return "";
  if (site.booking.provider === "cal.com" && !/[?&]embed=/.test(url)) {
    const join = url.includes("?") ? "&" : "?";
    return `${url}${join}embed=true&theme=light`;
  }
  return url;
};

export const formAction = (): string => site.form.endpoint.trim() || mailHref;

export const formUsesMailto = (): boolean => formAction().startsWith("mailto:");
