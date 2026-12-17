/**
 * Single source of truth for all site copy and contact details.
 * Edit here — every page and component reads from this object.
 */

export const site = {
  name: "Back Pain MD",
  tagline: "Personal Injury & Car Accidents",
  /** Canonical address of the live site, no trailing slash. */
  url: "https://www.backpainmd.org",

  /** Short selling points — shown on the location page. */
  highlights: [
    "Same-Day Appointments Available",
    "Open 7 days a week",
    "Multilingual Support Available On-Site",
  ],

  /** Condensed service list used on the home page. */
  services: [
    "Medication Management",
    "Epidural Steroid Injection",
    "SI Joint Injections",
    "Facet Joint Injection",
    "Peripheral Joint Injections",
    "Radio Frequency Ablation (RFA)",
    "Nerve Blocks",
    "Platelet-Rich Plasma (PRP)",
    "Spinal Cord Stimulation",
  ],

  address: {
    line: "4500 Satellite Blvd, Suite 1140, Duluth, GA 30096",
    streetAddress: "4500 Satellite Blvd, Suite 1140",
    locality: "Duluth",
    region: "GA",
    postalCode: "30096",
    mapsUrl:
      "https://maps.google.com/?q=4500+Satellite+Blvd+Suite+1140+Duluth+GA+30096",
    /** Keyless Google Maps embed, used for the map on the location page. */
    embedUrl:
      "https://maps.google.com/maps?q=4500+Satellite+Blvd+Suite+1140+Duluth+GA+30096&output=embed",
  },
  phone: { display: "678-404-7643", href: "tel:+16784047643" },
  fax: { display: "678-348-7331" },
  email: {
    display: "admin@backpainmd.org",
    href: "mailto:admin@backpainmd.org",
  },
  hours: "9:00 AM – 5:00 PM",
} as const;

/** Primary navigation. */
export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/location", label: "Location" },
] as const;

/** About page. */
export const about = {
  mission:
    "Back Pain MD, a privately owned clinic, provides complete spine care and pain management. Our double board-certified Anesthesiology and Interventional Pain Management physicians can assist you to a pain-free lifestyle.",
  prioritiesIntro:
    "As you receive care and treatment, we prioritize your ability to:",
  priorities: ["Enhance functionality", "Minimize your pain"],
  approach:
    "Back Pain MD takes a comprehensive approach to diagnosing and treating all pain and spine conditions. Our primary goal is to enhance your quality of life and help you function better without significant pain.",
  partnersIntro: "Our expert team works collaboratively with:",
  partners: [
    "Chiropractors",
    "Neurosurgeons",
    "Orthopedists",
    "Physical Therapists",
    "Family Doctors",
  ],
} as const;

/** Services page — procedures with descriptions. */
export const procedures = [
  {
    name: "Epidural Steroid Injections (ESI)",
    description:
      "A common procedure using steroids to treat spinal nerve irritation caused by tissues pressing against spinal nerves.",
  },
  {
    name: "Joint Injections & Ablations",
    subtitle: "Hip, shoulder, and knee joints",
    description:
      "Joint injections and nerve ablations are procedures to relieve painful joints using X-ray guidance to treat osteoarthritis and joint pain.",
  },
  {
    name: "Radio Frequency Ablation (RFA)",
    description:
      "RFA is a procedure that uses a specialized machine to interrupt nerve conduction. A small needle safely delivers an electrical current to the nerves, providing pain relief to the lower back that lasts from several months to years.",
  },
  {
    name: "Sacroiliac & Facet Joint Injection",
    description:
      "SI joints and facet joints are a common cause of lower and upper back pain, and can be treated with X-ray-guided steroid injections of the spine.",
  },
  {
    name: "Trigger Point Injection (TPI)",
    description:
      "TPI is a procedure that uses an injected local anesthetic or steroid to treat painful areas of muscle or knots.",
  },
  {
    name: "Kyphoplasty / Vertebroplasty",
    description:
      "For patients with vertebral compression fractures due to osteoporosis or a tumor.",
  },
  {
    name: "Spinal Cord Stimulation (SCS)",
    description:
      "A small device implanted in the back blocks the transmission of pain through the spinal cord, for patients who have exhausted all other therapies including medications, injections, and surgery.",
  },
  {
    name: "Platelet-Rich Plasma (PRP)",
    description:
      "A regenerative medicine technique that uses a patient's own blood concentrated with platelets to accelerate healing in injured tendons, ligaments, muscles, and joints. Commonly used for sports injuries and arthritis, offering a non-surgical option to reduce pain and inflammation.",
  },
] as const;

/** Shorter procedures listed without individual descriptions. */
export const otherProcedures = [
  "Occipital & Sphenopalatine Ganglion Blocks",
  "Sympathetic Nerve Blocks — Stellate ganglion, Celiac plexus, Hypogastric, Ganglion impar",
  "Peripheral nerve and joint blocks",
  "Ketamine Infusion",
] as const;

/** Conditions treated, grouped. */
export const conditionGroups = [
  {
    title: "Chronic Low Back Pain",
    items: [
      "Herniated Disc",
      "Spinal Stenosis",
      "Degenerative Disc Disease",
      "Sacroiliac & Facet Joint Arthritis",
      "Failed Back Surgery Syndrome",
    ],
  },
  {
    title: "Chronic Head & Neck Pain",
    items: [
      "Herniated Discs",
      "Spinal Stenosis",
      "Degenerative Disc Disease",
      "Cervical Facet Joint Arthritis",
      "Trigeminal Neuralgia / Chronic Headache",
      "Facial Pain",
      "Peripheral Diabetic Neuropathy",
      "Carpal Tunnel Syndrome",
    ],
  },
  {
    title: "Other Conditions",
    items: [
      "Shingles / Post-Herpetic Neuralgia",
      "Myofascial Pain Syndrome",
      "Complex Regional Pain Syndrome (CRPS)",
      "Osteoarthritis of the shoulders, hips, and knees",
      "Failed Knee Surgery Syndrome",
      "Cancer-related pain",
    ],
  },
] as const;

/** The clinic's physician, shown on the home and about pages. */
export const physician = {
  name: "Emily Kurokawa, MD",
  /** `name` split into parts for search-engine structured data. */
  personName: "Emily Kurokawa",
  credential: "MD",

  /**
   * Bio supplied by the clinic, one string per paragraph. The first paragraph
   * doubles as the summary on the home page card.
   */
  bio: [
    "Dr. Emily Kurokawa is a double board-certified physician specializing in Anesthesiology and Perioperative Medicine, and Interventional and Chronic Pain Management.",
    "A Georgia native, she graduated from Milton High School in Alpharetta and earned her Bachelor of Science degree from Georgia State University. She received her Doctor of Medicine (M.D.) degree from the Medical University of the Americas. She completed her anesthesiology residency at the Medical College of Georgia in Augusta, where she was voted by her peers to receive the Resident Educator Award. During residency, she served on multiple committees dedicated to physician education and the development of advanced perioperative ultrasound skills. She then completed a fellowship in Chronic and Interventional Pain Management at the University at Buffalo Jacobs School of Medicine and Biomedical Sciences. There, she gained specialized expertise in cancer pain management at the world-renowned Roswell Park Comprehensive Cancer Center.",
    "While serving as Medical Director at Wellstar North Fulton Pain Center, Dr. Kurokawa was voted among Atlanta’s Top Doctors and received the Provider Award in recognition of her clinical excellence and patient care.",
    "Dr. Kurokawa is an active member of the American Society of Regional Anesthesia and Pain Medicine, the American Society of Anesthesiologists, the American Medical Association, and the Georgia Society of Anesthesiologists.",
    "She uses her extensive training to treat a wide range of pain conditions affecting the spine, head, neck, chest, abdomen, and extremities. Her procedural expertise includes epidural injections, sympathetic nerve blocks, joint injections, peripheral nerve blocks, platelet-rich plasma, radiofrequency denervation, spinal cord stimulator trials and implants, intrathecal pump trials and implants, and kyphoplasty for vertebral compression fractures. She has a particular interest in acute regional pain, post-surgical pain syndromes, and cancer-related pain.",
    "In addition to her pain management practice, Dr. Kurokawa continues to provide anesthesiology services on her days off. She is a dedicated physician whose passion is rooted in the relationships she builds with her patients and in helping them improve their quality of life.",
  ],

  /** From the bio, for search-engine structured data. */
  education: [
    "Georgia State University",
    "Medical University of the Americas",
    "Medical College of Georgia",
    "University at Buffalo Jacobs School of Medicine and Biomedical Sciences",
  ],
  memberships: [
    "American Society of Regional Anesthesia and Pain Medicine",
    "American Society of Anesthesiologists",
    "American Medical Association",
    "Georgia Society of Anesthesiologists",
  ],
} as const;
