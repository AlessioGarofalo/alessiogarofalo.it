export const socialLinks = {
  instagram: "https://www.instagram.com/the_dreams_weaver/",
  capsule: "https://www.instagram.com/capsulecapital/",
  linkedin: "https://www.linkedin.com/in/alessiogarofalo1985/",
  facebook: "https://www.facebook.com/Alessiogarofalo1985",
  email: "mailto:alessio.garofalo@icloud.com",
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  quote: string;
  role: string;
  summary: string;
  heroImage: string;
  logo?: string;
  accent: string;
  scope: string[];
  body: { title: string; paragraphs: string[] }[];
  gallery: string[];
  external?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "le-cinque-vele",
    title: "Le Cinque Vele",
    kicker: "Hospitality · Strategy",
    quote: "Dove il vento si innamorò del mare.",
    role: "Strategic advisor",
    summary:
      "A boutique hospitality project on the Italian coast, repositioned through clearer operations, stronger digital communication and a more deliberate guest experience.",
    heroImage: "/images/legacy/cinque-01.jpg",
    logo: "/images/legacy/cinque-logo.png",
    accent: "#0c7f96",
    scope: [
      "Digital strategy development",
      "Internal and external process redesign",
      "Cost review and budgeting",
      "Customer service management",
      "Business development strategy",
      "Content monitoring and selection",
    ],
    body: [
      {
        title: "The assignment",
        paragraphs: [
          "Le Cinque Vele is a place built around sea, wind and a distinct sense of Italian hospitality. My work focused on translating that character into an operating model and a digital presence that felt just as personal.",
          "The engagement connected strategy with day-to-day execution: from customer service and content to budgeting, management development and long-term commercial positioning.",
        ],
      },
    ],
    gallery: [
      "/images/legacy/cinque-02.jpg",
      "/images/legacy/cinque-03.jpg",
      "/images/legacy/cinque-04.jpg",
      "/images/legacy/cinque-05.jpg",
      "/images/legacy/cinque-06.jpg",
    ],
    external: {
      label: "Visit Le Cinque Vele",
      href: "https://www.lecinquevele.com",
    },
  },
  {
    slug: "bankube",
    title: "Bankube",
    kicker: "Fintech · Venture building",
    quote: "Save. Invest. Donate.",
    role: "Creator, Founder & COO",
    summary:
      "A product-service ecosystem designed to help a new generation save and invest, starting from a single coin.",
    heroImage: "/images/legacy/bankube-team.jpg",
    logo: "/images/legacy/bankube-logo.png",
    accent: "#7d58ff",
    scope: [
      "Idea, copyright and product definition",
      "Market and competitor analysis",
      "Value proposition validation",
      "Go-to-market strategy",
      "Business model and pricing",
      "IT roadmap and feature definition",
      "Partnership development",
      "Policy and regulation analysis",
    ],
    body: [
      {
        title: "What is Bankube?",
        paragraphs: [
          "Bankube is a financial gym for millennials: a digital-wallet ecosystem funded through a digital piggy bank, cashback and debit or credit card rounding.",
          "The mobile product opened the door to financial, social and community services, turning small everyday actions into a practical route toward saving, investing and giving.",
        ],
      },
      {
        title: "Building the venture",
        paragraphs: [
          "I developed the idea from first principles, connecting market analysis, regulation, economics, technology and brand. The result was more than an interface: it was a complete operating and partnership model.",
        ],
      },
    ],
    gallery: [
      "/images/legacy/bankube-visual-01.jpg",
      "/images/legacy/bankube-visual-02.jpg",
      "/images/legacy/bankube-app-01.png",
      "/images/legacy/bankube-app-02.png",
      "/images/legacy/bankube-app-03.png",
    ],
  },
  {
    slug: "esercito",
    title: "Italian Army",
    kicker: "Leadership · Defence technology",
    quote:
      "Divorare le lacrime in silenzio, donare sangue e vita. Questa è la nostra legge.",
    role: "Commander · IT leader · CISO",
    summary:
      "Leadership under pressure, secure technology and multinational operations across Italy, Europe, Kosovo and Afghanistan.",
    heroImage: "/images/legacy/army-01.jpg",
    logo: "/images/legacy/army-logo.png",
    accent: "#586749",
    scope: [
      "Command of a 100-person Signal Company",
      "Satellite, radio and secure IT systems",
      "National secure-network certification",
      "Cybersecurity and information protection",
      "Multinational mission support",
      "Technical training and operational planning",
    ],
    body: [
      {
        title: "Command and technology",
        paragraphs: [
          "I commanded a Signal Company of around 100 people across satellite, radio, IT, radio-bridge and logistics teams, deploying mission-critical infrastructure for operations and high-visibility national events.",
          "As a senior IT manager and CISO, I directed secure and non-secure networks supporting more than 1,500 computers and 2,000 telephones, while coordinating cross-functional teams across Kosovo.",
        ],
      },
      {
        title: "International operations",
        paragraphs: [
          "In Afghanistan I evaluated and advised thousands of Afghan National Security Forces personnel, mentored staff on communications and information systems, and protected multinational people and systems in a high-risk environment.",
          "Across these assignments, technology was never separate from leadership: resilience, clarity and trust were the operating system.",
        ],
      },
    ],
    gallery: ["/images/legacy/army-02.png"],
  },
  {
    slug: "giuseppe-porisini",
    title: "Giuseppe Porisini",
    kicker: "Brand · Photography",
    quote: "Arte Fotografica.",
    role: "Brand & business strategist",
    summary:
      "A new identity and commercial direction for an architectural photographer with an exceptional eye for space, geometry and atmosphere.",
    heroImage: "/images/legacy/porisini-01.jpg",
    logo: "/images/legacy/porisini-logo.png",
    accent: "#a66342",
    scope: [
      "Brand identity definition",
      "Digital strategy",
      "Marketing campaign",
      "Audience definition",
      "Social media presence",
      "Content curation",
      "New business concept",
      "Copyright and project development",
    ],
    body: [
      {
        title: "Giving the work a frame",
        paragraphs: [
          "Giuseppe’s photography turns architecture into rhythm. My role was to build the strategic frame around that work: a recognisable identity, a defined audience and a digital system capable of presenting the portfolio with confidence.",
          "The project combined brand, marketing, content selection and a new business idea, moving from visual language through to market analysis and implementation.",
        ],
      },
    ],
    gallery: [
      "/images/legacy/porisini-02.jpg",
      "/images/legacy/porisini-03.jpg",
      "/images/legacy/porisini-04.jpg",
      "/images/legacy/porisini-05.jpg",
      "/images/legacy/porisini-06.jpg",
    ],
  },
  {
    slug: "amazon",
    title: "Amazon",
    kicker: "Operations · Technology",
    quote: "Work hard. Have fun. Make history.",
    role: "Senior operations & technology leader",
    summary:
      "Four years across UK and Japan, shaping last-mile technology, supply-chain optimisation, launches and large-scale operations.",
    heroImage: "/images/legacy/amazon-01.jpg",
    logo: "/images/legacy/amazon-logo.png",
    accent: "#ff9900",
    scope: [
      "Last-mile technology and execution",
      "Supply-chain optimisation",
      "Fulfilment-centre operations",
      "Launch and contingency planning",
      "Business intelligence",
      "Team building from 2 to 100+ people",
    ],
    body: [
      {
        title: "Building against time",
        paragraphs: [
          "I led technology programmes for Amazon Logistics in Japan, pioneering new delivery models, fleet electrification and central operations while supporting the field with configuration, business intelligence and analytics.",
          "Earlier, I led supply-chain optimisation in Tokyo and senior operations in the United Kingdom, working across inventory placement, fulfilment planning, engineering launches, vendors and workforce strategy.",
        ],
      },
      {
        title: "Selected achievements",
        paragraphs: [
          "I built a technology and execution organisation in Japan from 2 to more than 100 people managing over 400 programmes, launched an unattended-delivery model that helped reshape regulation, and delivered multi-million-dollar supply-chain savings.",
          "I was twice a worldwide Think Big finalist and created new approaches to contingency planning and launch analytics across Europe.",
        ],
      },
    ],
    gallery: [
      "/images/legacy/amazon-02.jpg",
      "/images/legacy/amazon-03.jpg",
    ],
    external: { label: "Explore Amazon careers", href: "https://amazon.jobs" },
  },
  {
    slug: "neom",
    title: "NEOM",
    kicker: "Future cities · Technology",
    quote: "Land of dreamers and doers.",
    role: "Director of Technology · CIO · CTO",
    summary:
      "Designing the technology services, architectures and science behind a fully integrated industrial city and supply chain.",
    heroImage: "/images/legacy/neom-hero.jpeg",
    accent: "#00a69c",
    scope: [
      "Technology strategy",
      "Enterprise architecture",
      "Digital supply chain",
      "Logistics and manufacturing",
      "AI and machine learning",
      "Predictive analytics",
      "Cognitive automation",
    ],
    body: [
      {
        title: "Creating the city of the future",
        paragraphs: [
          "As CTO and CIO of NEOM Industrial City, I led the design of technology services, architectures, solutions and science for a fully integrated and digitalised supply chain, logistics, manufacturing and industrial ecosystem.",
          "We re-conceptualised services and products for future operational challenges, building an ultra-fast and sustainable network for citizens, industries and sectors of many kinds. AI, machine learning, predictive analytics and cognitive automation formed the foundation.",
        ],
      },
    ],
    gallery: [],
  },
];

export const artworks = [
  ["Non ci sono decisioni sbagliate", "40 × 60 cm · Acrylic · 2018", "£200"],
  ["Creation", "60 × 40 cm · Acrylic · 2018", "£250"],
  ["We are all mad here", "60 × 40 cm · Acrylic · 2018", "£250"],
  ["Fox", "30 × 30 cm · Acrylic · 2018", "£150"],
  ["Shades of personality", "75 × 100 cm · Acrylic & masks · 2018", "£400"],
  ["Tornado", "60 × 40 cm · Acrylic · 2018", "£200"],
  ["Toxic", "30 × 30 cm · Acrylic · 2018", "£100"],
  ["Space", "60 × 40 cm · Acrylic · 2018", "£150"],
  ["Finestra sul passato", "30 × 30 cm · Acrylic · 2018", "£120"],
  ["Tsunami", "40 × 60 cm · Acrylic · 2018", "£250"],
  ["LSD experience", "30 × 30 cm · Acrylic · 2018", "£150"],
  ["From far away", "30 × 30 cm · Acrylic · 2018", "£150"],
  ["Earth bleeding", "100 × 75 cm · Acrylic · 2018", "£500"],
  ["China upside down", "40 × 60 cm · Acrylic · 2018", "£200"],
  ["Never stop grow", "40 × 60 cm · Acrylic · 2018", "£250"],
  ["Look beyond", "30 × 30 cm · Acrylic · 2018", "£180"],
  ["Bad thoughts", "40 × 60 cm · Acrylic · 2018", "£250"],
  ["Rage", "100 × 75 cm · Acrylic · 2018", "£400"],
  ["Always change", "Three double-faced canvases · 2018", "£400"],
  ["Mist face", "40 × 60 cm · Acrylic · 2018", "£200"],
  ["Fly, a moment of happiness", "30 × 30 cm · Acrylic · 2018", "£150"],
  ["Ghosts’ valzer in my head", "100 × 75 cm · Acrylic · 2018", "£400"],
  ["Giocoliere", "40 × 60 cm · Acrylic · 2018", "£250"],
  ["Owl", "40 × 60 cm · Acrylic · 2018", "£250"],
  ["Nobody", "100 × 75 cm · Acrylic · 2018", "£500"],
  ["Splash", "30 × 30 cm · Acrylic · 2018", "£150"],
  ["Crossed", "60 × 40 cm · Acrylic & palette · 2018", "£250"],
  ["Battlefield", "30 × 30 cm · Acrylic · 2018", "£200"],
  ["Paradoxctopus", "30 × 30 cm · Acrylic & clay · 2018", "£400"],
  ["Every desire is an order", "100 × 75 cm · Acrylic · 2018", "£400"],
  ["Virgola", "50 × 75 cm · Acrylic · 2019", "£250"],
  ["Trace of humanity", "30 × 30 cm · Acrylic · 2019", "£150"],
  ["Spirit of Apache", "100 × 75 cm · Acrylic · 2019", "£400"],
  ["Samurai", "40 × 50 cm · Acrylic · 2019", "£200"],
  ["Koi", "30 × 30 cm · Acrylic · 2019", "£150"],
].map(([title, details, price], index) => ({
  title,
  details,
  price,
  image: `/images/art/art-${String(index + 1).padStart(2, "0")}.jpeg`,
}));

export const cardSelection = [
  {
    name: "Son Goku : DA",
    code: "FB07-010",
    color: "Red",
    image: "/images/cards/FB07-010.webp",
  },
  {
    name: "Vegeta : DA",
    code: "FB07-021",
    color: "Red",
    image: "/images/cards/FB07-021.webp",
  },
  {
    name: "Gotenks",
    code: "SB02-022",
    color: "Blue",
    image: "/images/cards/SB02-022.webp",
  },
  {
    name: "Son Gohan : Childhood",
    code: "SB02-008",
    color: "Red",
    image: "/images/cards/SB02-008.webp",
  },
  {
    name: "Cell",
    code: "SB01-012",
    color: "Green",
    image: "/images/cards/SB01-012.webp",
  },
  {
    name: "Fusion Android 13",
    code: "FB06-002",
    color: "Red",
    image: "/images/cards/FB06-002.webp",
  },
];
