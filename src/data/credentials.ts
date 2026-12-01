export type CredentialCategory = "Certifications" | "Learning";
export type Credential = {
  title: string;
  category: CredentialCategory;
  issuer: string;
  date: string;
  status: string;
  description: string;
  image: string | null;
  url: string | null;
};

/** Self-reported entries from the owner; none has a supplied public verifier yet. */
export const credentials: Credential[] = [
  {
    title: "Certified Cybersecurity Educator Professional (CCEP)",
    category: "Certifications",
    issuer: "Red Team Leaders",
    date: "2026",
    status: "Reported completion",
    description:
      "Certification completion reported in my LinkedIn post. A public verification link has not been supplied.",
    image: null,
    url: null,
  },
  {
    title: "Berinovasi dengan AI — Training Completion",
    category: "Certifications",
    issuer: "Yayasan Plan International Indonesia",
    date: "Apr 2026",
    status: "Training certificate",
    description:
      "Training in AI innovation. Listed validity: April 2026–April 2027; this is a training completion certificate.",
    image: null,
    url: null,
  },
  {
    title: "TOEFL Simulation Test",
    category: "Certifications",
    issuer: "Brighten English",
    date: "Feb 2026",
    status: "Simulation test",
    description:
      "English-language simulation test listed in my credential history; no score is published. Listed validity: February 2026–February 2027.",
    image: null,
    url: null,
  },
  {
    title: "AI Class ASEAN",
    category: "Learning",
    issuer: "ASEAN Foundation & Google.org",
    date: "2026",
    status: "Completed coursework",
    description:
      "Learning in generative AI, prompt engineering, and AI ethics.",
    image: null,
    url: null,
  },
  {
    title: "Set Up an App Dev Environment on Google Cloud",
    category: "Learning",
    issuer: "Google Cloud Skills Boost",
    date: "2026",
    status: "Completed lab",
    description:
      "Hands-on practice setting up a cloud application-development environment.",
    image: null,
    url: null,
  },
  {
    title: "Implement Load Balancing on Compute Engine",
    category: "Learning",
    issuer: "Google Cloud Skills Boost",
    date: "2026",
    status: "Completed lab",
    description: "Guided practice with Compute Engine and load balancing.",
    image: null,
    url: null,
  },
  {
    title:
      "Google Cloud Computing Foundations: Data, ML, and AI in Google Cloud",
    category: "Learning",
    issuer: "Google Cloud Skills Boost",
    date: "2026",
    status: "Completed coursework",
    description:
      "Foundational learning in cloud data, machine learning, and AI services.",
    image: null,
    url: null,
  },
  {
    title: "Build a Secure Google Cloud Network",
    category: "Learning",
    issuer: "Google Cloud Skills Boost",
    date: "2026",
    status: "Completed lab",
    description: "Guided cloud-networking and security-configuration practice.",
    image: null,
    url: null,
  },
  {
    title: "Prepare Data for ML APIs on Google Cloud",
    category: "Learning",
    issuer: "Google Cloud Skills Boost",
    date: "2026",
    status: "Completed lab",
    description:
      "Hands-on learning in data preparation for cloud machine-learning APIs.",
    image: null,
    url: null,
  },
  {
    title:
      "Google Cloud Computing Foundations: Networking & Security in Google Cloud",
    category: "Learning",
    issuer: "Google Cloud Skills Boost",
    date: "2026",
    status: "Completed coursework",
    description: "Foundational cloud networking and security concepts.",
    image: null,
    url: null,
  },
];
export const credentialCategories: CredentialCategory[] = [
  "Certifications",
  "Learning",
];
