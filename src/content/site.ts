/**
 * All clinic details live here. Edit this file to update the whole site.
 * Items marked TO CONFIRM have not been supplied by the clinic yet.
 */
const phoneE164 = "+919480449279";
const mapsQuery =
  "HappyDent Family Dental Care, Surya Complex, Harlimara Circle, Laggere Main Road, Bengaluru, Karnataka 560058";

export const site = {
  name: "HappyDent Family Dental Care",
  legalName: "HAPPYDENT FAMILY DENTAL CARE",
  kannadaName: "ಹ್ಯಾಪಿ ಡೆಂಟ್ ಕ್ಲಿನಿಕ್",
  /** Set NEXT_PUBLIC_SITE_URL once a domain exists. */
  url: process.env.NEXT_PUBLIC_SITE_URL || null,

  phone: { display: "+91 94804 49279", e164: phoneE164, href: `tel:${phoneE164}` },
  whatsappNumber: phoneE164.replace("+", ""),

  address: {
    lines: [
      "1st Floor, Surya Complex, Harlimara Circle",
      "43, Laggere Main Road, Rajeshwari Nagar",
      "Bengaluru, Karnataka 560058",
    ],
    landmark: "Beside Laggere Arch",
    street: "1st Floor, Surya Complex, Harlimara Circle, 43, Laggere Main Road, Rajeshwari Nagar",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560058",
  },

  maps: {
    embed: `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&z=16&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`,
    listing: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
  },

  /** As supplied by the clinic. Update when the Google listing changes. */
  rating: { score: 5.0, count: 34 },

  hours: {
    /** TO CONFIRM: e.g. "10:00 AM". While null, the site shows "To be confirmed". */
    opens: null as string | null,
    closes: "8:30 PM",
    /** TO CONFIRM: e.g. "Monday to Sunday". While null, the row reads "To be confirmed". */
    days: null as string | null,
  },

  doctor: {
    name: "Dr. Vinutha",
    /** Add a photo to /public/images and put its path here, e.g. "/images/dr-vinutha.jpg". */
    portrait: null as string | null,
  },
};

export const navigation = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Our Dentist", href: "/#dentist" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

/** Excerpts from Google reviews, as supplied. Do not add quotes that are not real reviews. */
export const testimonials = [
  "The lady doctor was very friendly and explained the procedure very well. Opened on Sundays also, made my follow-ups easy and it's affordable.",
  "I had a great experience at your clinic. Thank you for treating me so well with so much patience and care. The treatment was smooth and painless.",
  "Highly recommend! Dr Vinutha is friendly, experienced, and genuinely cares about her patients. Excellent service.",
];
