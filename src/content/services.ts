export type Service = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  /** What a visit for this usually involves. */
  steps: { title: string; text: string }[];
  /** Situations in which it is worth asking about. */
  signs: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  /** Grid size on the home page. */
  size: "feature" | "wide" | "single";
};

/**
 * PROPOSED services, subject to clinic confirmation.
 * Delete an entry to remove its card and page; the grid, menu and form update themselves.
 */
export const services: Service[] = [
  {
    slug: "family-dental-consultation",
    title: "Family Dental Consultation",
    summary: "One conversation for the whole family, from a child's first questions to a grandparent's long-standing ones.",
    intro: "Every age brings different dental questions. A family consultation is time to raise all of them in one place, understand what each person needs, and plan visits that suit your household.",
    steps: [
      { title: "Tell us who is coming", text: "Mention ages, concerns and any worries about dental visits when you book." },
      { title: "Talk it through", text: "Each person's concern is heard and looked at individually." },
      { title: "Leave with a plan", text: "You'll know what can wait, what shouldn't, and what each next step involves." },
    ],
    signs: ["You want one clinic for the whole family", "A child is due for an early dental visit", "An older parent is having trouble chewing"],
    image: "/images/family.jpg",
    imageAlt: "Indian parents with their young son and newborn baby, smiling together",
    imagePosition: "50% 47%",
    size: "feature",
  },
  {
    slug: "general-dental-checkups",
    title: "General Dental Checkups",
    summary: "A careful look at teeth and gums, with findings explained.",
    intro: "A checkup is the simplest way to know where you stand. Small problems are usually easier to deal with than large ones, and many give no warning until they have grown.",
    steps: [
      { title: "Your history", text: "Share any discomfort, medication or past treatment." },
      { title: "The examination", text: "Teeth, gums and bite are looked at closely." },
      { title: "Clear findings", text: "You hear what was found, in plain language, before anything is decided." },
    ],
    signs: ["It has been a while since your last visit", "You notice something new or different", "You'd like peace of mind"],
    image: "/images/checkup.jpg",
    imageAlt: "Dental mirror and probe resting on a clean white surface",
    size: "single",
  },
  {
    slug: "teeth-cleaning-scaling",
    title: "Teeth Cleaning & Scaling",
    summary: "Clears the hardened build-up a toothbrush can't reach.",
    intro: "Plaque hardens into tartar that brushing alone won't remove. Professional cleaning and scaling lifts it away from the teeth and along the gumline.",
    steps: [
      { title: "A quick assessment", text: "Your gums and build-up are checked first." },
      { title: "Scaling", text: "Hardened deposits are gently removed from tooth surfaces." },
      { title: "Home care tips", text: "You get practical advice for keeping teeth clean between visits." },
    ],
    signs: ["Gums bleed when you brush", "Teeth feel rough or look stained", "Bad breath that keeps returning"],
    image: "/images/cleaning.jpg",
    imageAlt: "Close view of a patient's teeth being examined with a dental mirror",
    size: "single",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    summary: "Treats infection inside a tooth, with the aim of keeping the tooth rather than losing it.",
    intro: "When the soft tissue inside a tooth becomes infected or inflamed, a root canal cleans and seals that space. The goal is to relieve the problem while keeping your natural tooth.",
    steps: [
      { title: "Diagnosis first", text: "The tooth is examined, and an X-ray may be advised." },
      { title: "Cleaning and sealing", text: "The affected tissue is removed and the space is sealed. This may take more than one visit." },
      { title: "Protecting the tooth", text: "A filling or crown may be recommended afterwards." },
    ],
    signs: ["Lingering pain with hot or cold", "Pain when biting", "Swelling near a tooth"],
    image: "/images/root-canal.jpg",
    imageAlt: "Dentist using a dental microscope while treating a patient",
    size: "wide",
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    summary: "Lifts everyday staining from tea, coffee and time, after checking it suits your teeth.",
    intro: "Teeth pick up colour over the years. Whitening can lighten many kinds of staining, and a consultation helps you understand what result is realistic for your teeth.",
    steps: [
      { title: "Suitability check", text: "Teeth and gums are checked before any whitening." },
      { title: "Agree on a shade", text: "You discuss what is realistic and which options are available." },
      { title: "Aftercare", text: "Simple guidance on food, drink and sensitivity." },
    ],
    signs: ["Tea, coffee or tobacco stains", "An event you'd like to feel ready for", "Teeth that have dulled over time"],
    image: "/images/whitening.jpg",
    imageAlt: "Close-up of a bright, natural smile",
    size: "wide",
  },
  {
    slug: "tooth-fillings",
    title: "Tooth Fillings",
    summary: "Repairs a cavity and restores the tooth's shape.",
    intro: "A filling replaces the part of a tooth lost to decay, restoring its shape and helping to stop the cavity from growing.",
    steps: [
      { title: "Find the extent", text: "The cavity is examined to see how deep it goes." },
      { title: "Clean and fill", text: "Decay is removed and the space is filled and shaped." },
      { title: "Check the bite", text: "The filling is adjusted until it feels right." },
    ],
    signs: ["Sensitivity to sweet or cold", "A visible hole or dark spot", "Food catching in one place"],
    image: "/images/fillings.jpg",
    imageAlt: "Patient wearing protective glasses during a dental procedure",
    size: "single",
  },
  {
    slug: "dental-crowns-bridges",
    title: "Dental Crowns & Bridges",
    summary: "Covers a weak tooth or closes the gap left by a missing one.",
    intro: "A crown covers and protects a weakened tooth. A bridge uses neighbouring teeth to fill a gap. Both are matched to the look of the teeth around them.",
    steps: [
      { title: "Planning", text: "The tooth or gap is assessed and options are compared." },
      { title: "Shape and shade", text: "Measurements are taken and a colour is matched." },
      { title: "Fitting", text: "The crown or bridge is checked for comfort and bite, then fixed in place." },
    ],
    signs: ["A cracked or heavily filled tooth", "A missing tooth", "A tooth that has had a root canal"],
    image: "/images/crowns.jpg",
    imageAlt: "Dentist holding a tooth shade guide to match a crown",
    imagePosition: "50% 40%",
    size: "single",
  },
  {
    slug: "tooth-extraction",
    title: "Tooth Extraction",
    summary: "For teeth that can't be saved, with every step explained.",
    intro: "Removing a tooth is considered when it can't reasonably be saved or is causing problems for the teeth around it. You'll hear the reasons and the alternatives first.",
    steps: [
      { title: "Talk through options", text: "You learn why removal is suggested and what else is possible." },
      { title: "The extraction", text: "The area is numbed before the tooth is removed." },
      { title: "Healing", text: "You receive aftercare instructions and advice about replacing the tooth." },
    ],
    signs: ["A badly broken or loose tooth", "Painful wisdom teeth", "Repeated infection around one tooth"],
    image: "/images/extraction.jpg",
    imageAlt: "Dentist studying dental X-rays on a light panel",
    size: "single",
  },
  {
    slug: "gum-care",
    title: "Gum Care",
    summary: "Looks after the foundation that holds every tooth.",
    intro: "Healthy gums hold everything in place. Gum problems often begin quietly, so early attention makes a real difference.",
    steps: [
      { title: "Gum assessment", text: "Gums are checked for swelling, bleeding and recession." },
      { title: "Targeted cleaning", text: "Build-up around the gumline is addressed." },
      { title: "Follow-up", text: "Progress is reviewed and your daily routine adjusted." },
    ],
    signs: ["Bleeding or swollen gums", "Gums pulling back from teeth", "Teeth that feel loose"],
    image: "/images/gum-care.jpg",
    imageAlt: "Dentist examining a patient's gumline",
    size: "single",
  },
  {
    slug: "preventive-dental-care",
    title: "Preventive Dental Care",
    summary: "Better daily habits and timely visits, so there is less to treat later on.",
    intro: "The best treatment is the one you never need. Preventive care combines regular checkups with habits that fit your actual routine.",
    steps: [
      { title: "Look at your routine", text: "Brushing, diet and past problems are discussed." },
      { title: "Spot the risks", text: "Areas that need extra attention are pointed out." },
      { title: "Set a rhythm", text: "You agree on how often to come in." },
    ],
    signs: ["You want to avoid future treatment", "Cavities keep coming back", "Your children are learning to brush"],
    image: "/images/preventive.jpg",
    imageAlt: "Bamboo toothbrushes in a glass jar beside eucalyptus leaves",
    imagePosition: "50% 60%",
    size: "wide",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
