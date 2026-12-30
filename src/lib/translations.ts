import type { Locale, ProjectKey, TranslationContent } from "../types";

export const LOCALES: readonly Locale[] = ["ENG", "FRA", "ARA"];

export const PROJECT_IMAGES: Record<ProjectKey, string> = {
  hiven: "/assets/hiven.webp",
  northline: "/assets/northline.webp",
  sinners: "/assets/sinners.webp",
  sahara: "/assets/sahara.webp",
  blendy: "/assets/blendy.webp",
};

export interface ProjectMediaMeta {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export const PROJECT_MEDIA: Record<ProjectKey, ProjectMediaMeta> = {
  hiven: {
    src: "/assets/hiven.webp",
    srcSet: "/assets/hiven-sm.webp 900w, /assets/hiven.webp 1600w",
    width: 1600,
    height: 812,
  },
  northline: {
    src: "/assets/northline.webp",
    srcSet: "/assets/northline-sm.webp 900w, /assets/northline.webp 1600w",
    width: 1600,
    height: 812,
  },
  sinners: {
    src: "/assets/sinners.webp",
    srcSet: "/assets/sinners-sm.webp 900w, /assets/sinners.webp 1600w",
    width: 1600,
    height: 814,
  },
  sahara: {
    src: "/assets/sahara.webp",
    srcSet: "/assets/sahara-sm.webp 900w, /assets/sahara.webp 1600w",
    width: 1600,
    height: 789,
  },
  blendy: {
    src: "/assets/blendy.webp",
    srcSet: "/assets/blendy-sm.webp 900w, /assets/blendy.webp 1600w",
    width: 1600,
    height: 814,
  },
};

export const PROJECT_ORDER: readonly ProjectKey[] = [
  "hiven",
  "northline",
  "sinners",
  "sahara",
  "blendy",
];

export const TRANSLATIONS: Record<Locale, TranslationContent> = {
  ENG: {
    leftPitchLine1: "Your company has evolved,",
    leftPitchLine2: "but your brand hasn't?",
    leftCta: "We should talk.",
    heroHeadline: [
      "We make brands",
      "and websites for",
      "companies ready to",
      "be taken seriously.",
    ],
    strategyParagraph:
      "Strategy, design, and code. No middleman, no handoffs, no gap between what's designed and what goes live.",
    awardsLine1: "Red Dot Award 2026",
    awardsLine2Prefix: "4× ",
    awardsLine2Italic: "Awwwards",
    awardsLine2Suffix: " Honorable Mention",
    pragueLine1: "PRAGUE",
    pragueLine2: "BASED",
    selectedWorkTitle: "Selected work",
    projects: {
      hiven: {
        label: "HIVEN",
        summary:
          "A raw honey brand and editorial storefront built around purity, water reflections, and calm product presence.",
        alt: "Hiven raw honey jar centered on a volcanic stone above calm reflective water with cream minimalist typography",
        disciplines: ["logo", "brand", "web", "packaging"],
      },
      northline: {
        label: "NORTHLINE",
        summary:
          "An interactive streetwear lookbook where shoppers style complete outfits and add individual pieces straight to the bag.",
        alt: "Northline Try the Look interactive fashion storefront displaying styled models alongside a piece-by-piece shopping sidebar",
        disciplines: ["logo", "brand", "web", "motion"],
      },
      sinners: {
        label: "SINNERS",
        summary:
          "A bold outerwear e-commerce storefront and seasonal campaign designed for stark visual focus and fast discovery.",
        alt: "Sinners outerwear campaign website hero featuring a close-up portrait of a model in a gray knit beanie and puffer jacket",
        disciplines: ["logo", "brand", "web"],
      },
      sahara: {
        label: "SAHARA STITCH",
        summary:
          "Desert-born streetwear stitched from heavyweight fleece, launched with a trilingual English, French, and Arabic storefront.",
        alt: "Sahara Stitch streetwear editorial hero showing a seated model in embroidered black fleece on a warm textured sand backdrop",
        disciplines: ["logo", "brand", "web", "motion"],
      },
      blendy: {
        label: "BLENDY",
        summary:
          "A vibrant smoothie brand and flavor-switching web showcase bursting with floating fruit photography and motion.",
        alt: "Blendy Kiwi smoothie bottle floating between sliced kiwis and fresh green leaves on a bright lime backdrop",
        disciplines: ["logo", "brand", "web", "packaging"],
      },
    },
    whatWeDo: {
      eyebrow: "What we do",
      headlineLine1: "We design brands",
      headlineLine2: "& build websites",
      services: [
        {
          key: "strategy",
          title: "Strategy",
          body: "Every project starts here. We define who you are, who you're for, and how your brand should show up. Positioning, messaging, visual direction – the decisions that make everything else make sense. Without this, design is guesswork.",
        },
        {
          key: "identity",
          title: "Brand identity",
          body: "Logo, typography, colour system, visual language, brand book. We build identities that hold up across touchpoints, markets, and languages – systems, not just logos. Everything your brand needs to show up consistently, wherever it shows up.",
        },
        {
          key: "webDesign",
          title: "Web design",
          body: "Websites designed for clarity and conversion. We structure the experience, design every screen, and make sure it works across devices and contexts. Whether it's a full corporate site, a product page, or a campaign landing – designed to perform, not just to look good.",
        },
        {
          key: "development",
          title: "Development",
          body: "We build what we design. Framer, Webflow, custom solutions – responsive, fast, and easy to manage without a developer. Because we handle both design and code, what you approve is exactly what goes live. No handoff. No reinterpretation. No surprises.",
        },
      ],
    },
    howWeWork: {
      eyebrow: "How we work",
      headlineLines: [
        "Every project follows the same",
        "four steps. We call them the 4 D's",
        "– not the most original name, but",
        "the process itself makes up for it.",
      ],
      steps: [
        {
          key: "discovery",
          title: "Discovery",
          body: "We start with a conversation. We want to understand your company, your market, and what isn't working about your current brand or website. If we're the right fit, we follow up with a proposal tailored to your situation. No templates, no generic decks.",
        },
        {
          key: "direction",
          title: "Direction",
          body: "Before any design work begins, we define the foundation: positioning, audience, visual direction. You'll see our thinking, our references, and our rationale before we move forward. Nothing is designed without a reason.",
        },
        {
          key: "design",
          title: "Design",
          body: "This is where the work becomes visible. Brand identity, website layouts, visual systems – developed through a structured process with clear rounds of revision. You work directly with us throughout. No handoffs to juniors, no surprises.",
        },
        {
          key: "delivery",
          title: "Delivery",
          body: "Websites go live in Framer or Webflow – built by the same team that designed them. Brand assets arrive in a comprehensive brand book with guidelines for consistent use. We don't disappear after launch – if you need us, we're here.",
        },
      ],
    },
    about: {
      eyebrow: "About us",
      headlineLines: [
        "One tight team,",
        "zero handoffs —",
        "built to ship work",
        "that actually lasts.",
      ],
      paragraph1:
        "Y&A — Youssef & Anas — is an independent brand and web studio built for founders and companies that have outgrown generic templates. You speak directly with the two people shaping the architecture, crafting the interface, and writing every line of production code.",
      paragraph2:
        "By keeping backend engineering and frontend craftsmanship inside the same room, nothing gets watered down between the idea and the live website. Every detail is deliberate, fast, and engineered to earn trust on first impression.",
      team: [
        {
          name: "Youssef",
          role: "Backend",
          stack:
            "Docker · Redis · Node.js · TypeScript · Nginx · PostgreSQL · Prisma ORM · AI APIs",
          summary:
            "Architects resilient APIs, clean relational schemas, and type-safe server infrastructure built to scale reliably.",
        },
        {
          name: "Anas",
          role: "Frontend",
          stack: "React · CSS · Lenis · GSAP",
          summary:
            "Crafts crisp, responsive interfaces, expressive editorial typography, and fluid interactions tuned for speed.",
        },
      ],
      facts: [
        {
          label: "Focus",
          value:
            "Brand identity, editorial websites, and high-converting e-commerce.",
        },
        {
          label: "Languages",
          value:
            "English, French, and Arabic — including native RTL craftsmanship.",
        },
        {
          label: "Standard",
          value:
            "Direct senior collaboration from Discovery through post-launch support.",
        },
      ],
      cta: "Start a conversation.",
    },
    faq: {
      eyebrow: "FAQ",
      headlineLine1: "Questions before",
      headlineLine2: "we start.",
      lead: "Everything most clients want to clarify before commissioning a website or rebrand with us.",
      cta: "Still unsure? We should talk.",
      items: [
        {
          id: "cost",
          question: "How much does a website cost?",
          answer:
            "Every project is scoped to your goals rather than a fixed menu. Focused landing pages and brand refreshes start lower than full multi-page websites or custom e-commerce storefronts. After our initial Discovery call, you receive a transparent written proposal with exact deliverables, timeline, and fixed pricing — no surprise invoices.",
        },
        {
          id: "timeline",
          question: "How long does a project take from kickoff to launch?",
          answer:
            "A focused marketing site or landing page typically ships in 2–4 weeks. Full brand identity plus a custom multi-page website or e-commerce store generally takes 5–10 weeks, depending on scope, content readiness, and feedback speed.",
        },
        {
          id: "needed",
          question: "What do you need from us to get started?",
          answer:
            "Just clarity on your business goals, target audience, any existing brand assets, and examples of sites you admire or dislike. You do not need finished wireframes or polished copy — we help structure the narrative and guide every step.",
        },
        {
          id: "branding-copy",
          question: "Do you also handle branding, copywriting, and visuals?",
          answer:
            "Yes. Because strategy, identity, design, and development live under one roof, we can handle logo systems, art direction, product visuals, and conversion-focused messaging so the brand and website feel unmistakably cohesive.",
        },
        {
          id: "platform",
          question:
            "What platform do you build on — and can we edit it ourselves?",
          answer:
            "We build in React, Framer, or Webflow depending on what fits your team best. Every handoff includes clean editable sections or a structured CMS so your team can update text, projects, and products without needing a developer.",
        },
        {
          id: "seo-perf",
          question: "Will the website be fast, mobile-ready, and SEO-friendly?",
          answer:
            "Yes, from day one. We optimize images into lightweight WebP assets, build responsive layouts across phone, tablet, and widescreen desktop, write semantic HTML, configure metadata and OpenGraph tags, and keep animations GPU-accelerated and accessible.",
        },
        {
          id: "revisions",
          question: "How many rounds of revisions are included?",
          answer:
            "We work in clear milestone reviews — Direction, Design, and Pre-launch — with structured revision rounds built into each phase. Because you approve direction before visual production begins, changes stay focused and launches stay on schedule.",
        },
        {
          id: "languages",
          question:
            "Can you build multilingual websites (English, French, Arabic / RTL)?",
          answer:
            "Yes. We build native multilingual experiences including proper right-to-left (RTL) layout mirroring and tuned Arabic typography so every language feels intentional rather than machine-flipped.",
        },
        {
          id: "payment-ownership",
          question: "How do payments and full ownership work?",
          answer:
            "Projects are typically split into simple milestones (deposit to book the slot, mid-project milestone, and final balance on launch). Once the final invoice is settled, you own 100% of the design files, code, domain setup, and brand assets.",
        },
        {
          id: "after-launch",
          question: "What happens after launch — do you offer support?",
          answer:
            "Every launch includes a post-launch check-in window to catch small tweaks and make sure everything runs smoothly. Beyond that, we stay available for new pages, campaigns, performance tuning, or ongoing retainers whenever you need us.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      headlineLine1: "Ready when",
      headlineLine2: "you are.",
      lead: "Tell us about your company, what you are building, and where you want it to go. Youssef and Anas read every message directly.",
      emailLabel: "Direct email",
      email: "hello.yadevstudio@gmail.com",
      foundersLabel: "Founders",
      founders: "Youssef & Anas",
      languagesLabel: "Languages",
      languages: "English · French · Arabic",
      nameLabel: "Your name",
      namePlaceholder: "Jane Doe",
      emailFieldLabel: "Email address",
      emailPlaceholder: "jane@company.com",
      scopeLabel: "What do you need?",
      scopeOptions: ["Brand identity", "Website", "E-commerce", "Full package"],
      messageLabel: "Project details",
      messagePlaceholder:
        "Share a bit about your goals, timeline, and anything already live.",
      submitLabel: "Send message",
      errorRequired: "Please complete your name, email, and project details.",
      errorEmail: "Please enter a valid email address.",
      successTitle: "Message sent.",
      successBody:
        "Thanks for reaching out. We will review your note and reply shortly.",
      resetLabel: "Send another message",
      footerCopyright: "© 2026 Y&A — Youssef & Anas",
    },
    footer: {
      eyebrow: "Your move",
      headlineLine1: "Let’s talk about",
      headlineLine2: "your brand",
      body: "If your company has outgrown the way it looks, we'd like to hear about it. Tell us what you're working on.",
      primaryCta: "Start a conversation",
      secondaryCta: "Book a video call",
      wordmark: "Y&A devstudio",
      studioTagline: "Brand Identity & Web Design Studio",
      mailLabel: "Mail",
      email: "hello.yadevstudio@gmail.com",
      copyright: "© 2026 Y&A devstudio",
    },
    menuLabels: {
      work: "WORK",
      about: "ABOUT",
      services: "SERVICES",
      contact: "CONTACT",
    },
    disciplineTooltips: {
      logo: "Logo & Identity",
      brand: "Brand Strategy",
      web: "Web Design & Code",
      motion: "Motion System",
      packaging: "Packaging Design",
    },
    overlayContent: {
      hiven: {
        title: "HIVEN",
        lead: "A raw honey brand and editorial storefront built around purity, water reflections, and calm product presence.",
        previewImage: PROJECT_IMAGES.hiven,
        previewAlt: "Hiven raw honey storefront preview",
        items: [
          {
            label: "Packaging & Mark",
            detail:
              "Clean serif wordmark, minimal bee emblem, and natural wood-and-glass jar presentation.",
          },
          {
            label: "Web Experience",
            detail:
              "Editorial single-column storytelling with calm transitions and clear product navigation.",
          },
          {
            label: "Art Direction",
            detail:
              "Warm cream canvas, still water reflection staging, and restrained natural lighting.",
          },
        ],
        actionLabel: "Close",
      },
      northline: {
        title: "NORTHLINE",
        lead: "An interactive streetwear lookbook where shoppers style complete outfits and add individual pieces straight to the bag.",
        previewImage: PROJECT_IMAGES.northline,
        previewAlt: "Northline interactive lookbook preview",
        items: [
          {
            label: "Interactive Lookbook",
            detail:
              "Six head-to-toe looks paired with a synchronized sidebar listing every garment, price, and bundle discount.",
          },
          {
            label: "Commerce UX",
            detail:
              "Instant piece selection and one-click full-look bundle actions with clean typographic hierarchy.",
          },
          {
            label: "Visual System",
            detail:
              "Gallery-white studio framing keeping focus entirely on garment silhouettes and proportions.",
          },
        ],
        actionLabel: "Close",
      },
      sinners: {
        title: "SINNERS",
        lead: "A bold outerwear e-commerce storefront and seasonal campaign designed for stark visual focus and fast discovery.",
        previewImage: PROJECT_IMAGES.sinners,
        previewAlt: "Sinners outerwear storefront preview",
        items: [
          {
            label: "Campaign Hero",
            detail:
              "Full-bleed winter portrait paired with crisp condensed branding and oversized promotional typography.",
          },
          {
            label: "Storefront Architecture",
            detail:
              "Minimal top navigation with integrated search, slide-out menu, and live cart state.",
          },
          {
            label: "Art Direction",
            detail:
              "Cool slate-blue alpine atmosphere contrasting against neutral taupe technical outerwear.",
          },
        ],
        actionLabel: "Close",
      },
      sahara: {
        title: "SAHARA STITCH",
        lead: "Desert-born streetwear stitched from heavyweight fleece, launched with a trilingual English, French, and Arabic storefront.",
        previewImage: PROJECT_IMAGES.sahara,
        previewAlt: "Sahara Stitch storefront preview",
        items: [
          {
            label: "Editorial Identity",
            detail:
              "Expressive high-contrast display serif mixed with modern grotesque typography and fine-grain mineral texture.",
          },
          {
            label: "Trilingual Storefront",
            detail:
              "Native English, French, and Arabic switching built into the minimal corner navigation.",
          },
          {
            label: "Product Showcase",
            detail:
              "Full-bleed look photography highlighting intricate silver embroidery against heavyweight black fleece.",
          },
        ],
        actionLabel: "Close",
      },
      blendy: {
        title: "BLENDY",
        lead: "A vibrant smoothie brand and flavor-switching web showcase bursting with floating fruit photography and motion.",
        previewImage: PROJECT_IMAGES.blendy,
        previewAlt: "Blendy Kiwi smoothie showcase preview",
        items: [
          {
            label: "Flavor Carousel",
            detail:
              "Seamless transitions across Berry, Kiwi, Banana, and Strawberry flavors with matching color worlds.",
          },
          {
            label: "Packaging & Visuals",
            detail:
              "Custom bottle label design paired with layered depth-of-field kiwi slices and fresh foliage.",
          },
          {
            label: "Motion Design",
            detail:
              "Floating parallax fruit elements layered in front of bold display typography.",
          },
        ],
        actionLabel: "Close",
      },
      about: {
        title: "About Y&A",
        lead: "Strategy, design, and code. No middleman, no handoffs, no gap between what's designed and what goes live.",
        items: [
          {
            label: "Languages",
            detail:
              "English, French, Arabic — collaborating seamlessly with international teams.",
          },
          {
            label: "Craft",
            detail:
              "Brand systems, art direction, and high-performance engineering under one roof.",
          },
          {
            label: "Approach",
            detail:
              "Small senior team owning every step from positioning through shipped production code.",
          },
        ],
        actionLabel: "Close",
      },
      services: {
        title: "Services",
        lead: "Built end-to-end for companies ready to be taken seriously.",
        items: [
          {
            label: "Brand Strategy",
            detail:
              "Positioning, narrative architecture, verbal identity, and competitive differentiation.",
          },
          {
            label: "Visual Identity",
            detail:
              "Logo systems, bespoke typography, color architecture, art direction, and motion guidelines.",
          },
          {
            label: "Websites & Engineering",
            detail:
              "Interactive flagship sites, design systems, CMS integrations, and performance-tuned frontends.",
          },
        ],
        actionLabel: "Close",
      },
      contact: {
        title: "We should talk.",
        lead: "Your company has evolved, but your brand hasn’t? Reach out directly to Y&A.",
        items: [
          { label: "Studio", detail: "Y&A" },
          { label: "Languages", detail: "English, French, Arabic" },
          { label: "Direct Email", detail: "hello@yanda.studio" },
        ],
        actionLabel: "Close",
      },
    },
  },
  FRA: {
    leftPitchLine1: "Votre entreprise a évolué,",
    leftPitchLine2: "pas votre image de marque ?",
    leftCta: "Parlons-en.",
    heroHeadline: [
      "Nous créons des",
      "marques et des sites",
      "pour les entreprises",
      "à prendre au sérieux.",
    ],
    strategyParagraph:
      "Stratégie, design et code. Sans intermédiaire, sans perte d’information, sans écart entre le design et la mise en ligne.",
    awardsLine1: "Red Dot Award 2026",
    awardsLine2Prefix: "4× ",
    awardsLine2Italic: "Awwwards",
    awardsLine2Suffix: " Honorable Mention",
    pragueLine1: "PRAGUE",
    pragueLine2: "BASED",
    selectedWorkTitle: "Projets choisis",
    projects: {
      hiven: {
        label: "HIVEN",
        summary:
          "Une marque de miel brut et une boutique éditoriale construites autour de la pureté et de la lumière.",
        alt: "Pot de miel brut Hiven posé sur une pierre volcanique au-dessus d’une eau calme aux reflets crème",
        disciplines: ["logo", "brand", "web", "packaging"],
      },
      northline: {
        label: "NORTHLINE",
        summary:
          "Un lookbook streetwear interactif permettant de composer une tenue complète pièce par pièce.",
        alt: "Boutique interactive Northline Try the Look présentant des silhouettes habillées et un panier latéral détaillé",
        disciplines: ["logo", "brand", "web", "motion"],
      },
      sinners: {
        label: "SINNERS",
        summary:
          "Une boutique de vêtements d’extérieur et une campagne saisonnière à fort impact visuel.",
        alt: "Page d’accueil Sinners mettant en scène un portrait en doudoune taupe et bonnet gris",
        disciplines: ["logo", "brand", "web"],
      },
      sahara: {
        label: "SAHARA STITCH",
        summary:
          "Streetwear né du désert en molleton épais, lancé avec une boutique trilingue français, anglais et arabe.",
        alt: "Page d’accueil Sahara Stitch avec un mannequin assis en ensemble noir brodé sur fond minéral sable",
        disciplines: ["logo", "brand", "web", "motion"],
      },
      blendy: {
        label: "BLENDY",
        summary:
          "Une marque de smoothies vitaminés et une vitrine interactive rythmée par des fruits en lévitation.",
        alt: "Bouteille de smoothie Kiwi Blendy entourée de tranches de kiwi et de feuilles sur fond vert citron",
        disciplines: ["logo", "brand", "web", "packaging"],
      },
    },
    whatWeDo: {
      eyebrow: "Ce que nous faisons",
      headlineLine1: "Nous créons des marques",
      headlineLine2: "& bâtissons des sites",
      services: [
        {
          key: "strategy",
          title: "Stratégie",
          body: "Tout projet commence ici. Nous définissons qui vous êtes, à qui vous parlez et comment votre marque doit se présenter. Positionnement, discours, direction visuelle – les décisions qui donnent sens à la suite.",
        },
        {
          key: "identity",
          title: "Identité visuelle",
          body: "Logo, typographie, système chromatique, langage visuel, charte. Nous construisons des identités durables sur chaque point de contact, marché et langue – de vrais systèmes, pas seulement des logos.",
        },
        {
          key: "webDesign",
          title: "Web design",
          body: "Des sites pensés pour la clarté et la conversion. Nous structurons l’expérience, concevons chaque écran et veillons à sa justesse sur tous les appareils – pour performer autant que séduire.",
        },
        {
          key: "development",
          title: "Développement",
          body: "Nous développons ce que nous dessinons. Framer, Webflow ou sur mesure – rapide, réactif et simple à administrer. Ce que vous validez est exactement ce qui est mis en ligne. Sans perte. Sans surprise.",
        },
      ],
    },
    howWeWork: {
      eyebrow: "Notre méthode",
      headlineLines: [
        "Chaque projet suit les mêmes",
        "quatre étapes. Les 4 D – un nom",
        "simple, mais un processus qui",
        "fait toute la différence.",
      ],
      steps: [
        {
          key: "discovery",
          title: "Découverte",
          body: "Tout commence par un échange. Nous analysons votre entreprise, votre marché et ce qui freine votre image actuelle. Si nous sommes faits pour collaborer, vous recevez une proposition sur mesure, sans modèle générique.",
        },
        {
          key: "direction",
          title: "Direction",
          body: "Avant de dessiner, nous posons les bases : positionnement, cible, direction visuelle. Vous voyez nos références et notre raisonnement avant d’avancer. Rien n’est conçu sans intention.",
        },
        {
          key: "design",
          title: "Design",
          body: "C’est ici que le projet prend forme. Identité visuelle, maquettes, systèmes graphiques – structurés avec des phases de révision claires. Vous échangez directement avec nous, sans intermédiaire.",
        },
        {
          key: "delivery",
          title: "Livraison",
          body: "Les sites sont mis en ligne sur Framer ou Webflow par l’équipe qui les a conçus. Tous les fichiers sont livrés avec une charte complète. Nous restons présents après le lancement.",
        },
      ],
    },
    about: {
      eyebrow: "À propos",
      headlineLines: [
        "Une équipe soudée,",
        "sans intermédiaire —",
        "pensée pour créer",
        "ce qui dure vraiment.",
      ],
      paragraph1:
        "Y&A — Youssef & Anas — est un studio indépendant de marque et de web conçu pour les fondateurs et les entreprises qui ont dépassé les modèles génériques. Vous échangez directement avec les deux personnes qui conçoivent l’architecture, dessinent l’interface et écrivent chaque ligne de code.",
      paragraph2:
        "En réunissant ingénierie backend et exécution frontend au même endroit, rien ne se perd entre l’idée validée et le site en ligne. Chaque détail est rapide, précis et taillé pour convaincre dès la première seconde.",
      team: [
        {
          name: "Youssef",
          role: "Backend",
          stack:
            "Docker · Redis · Node.js · TypeScript · Nginx · PostgreSQL · Prisma ORM · AI APIs",
          summary:
            "Conçoit des API solides, des schémas relationnels propres et une infrastructure serveur typée prête à évoluer.",
        },
        {
          name: "Anas",
          role: "Frontend",
          stack: "React · CSS · Lenis · GSAP",
          summary:
            "Façonne des interfaces réactives, une typographie éditoriale soignée et des interactions fluides et rapides.",
        },
      ],
      facts: [
        {
          label: "Expertise",
          value:
            "Identité de marque, sites éditoriaux et e-commerce à forte conversion.",
        },
        {
          label: "Langues",
          value:
            "Anglais, français et arabe — avec une mise en page RTL native.",
        },
        {
          label: "Exigence",
          value:
            "Collaboration directe senior de la Découverte au suivi post-lancement.",
        },
      ],
      cta: "Lancer un échange.",
    },
    faq: {
      eyebrow: "FAQ",
      headlineLine1: "Questions avant",
      headlineLine2: "de démarrer.",
      lead: "Tout ce que nos clients souhaitent clarifier avant de lancer un site ou une refonte avec nous.",
      cta: "Encore une question ? Parlons-en.",
      items: [
        {
          id: "cost",
          question: "Combien coûte un site web ?",
          answer:
            "Chaque projet est chiffré selon vos objectifs et sa portée exacte. Après un premier échange de découverte, vous recevez une proposition claire avec les livrables, le calendrier et un tarif fixe — sans mauvaise surprise.",
        },
        {
          id: "timeline",
          question: "Quels sont les délais de réalisation ?",
          answer:
            "Une page de lancement ciblée prend généralement 2 à 4 semaines. Une identité complète associée à un site multipage ou e-commerce demande plutôt 5 à 10 semaines selon la portée et la rapidité des validations.",
        },
        {
          id: "needed",
          question: "Que vous faut-il pour démarrer ?",
          answer:
            "Vos objectifs commerciaux, votre cible, vos éventuels éléments de marque existants et quelques références. Inutile d’avoir des maquettes ou des textes définitifs : nous vous guidons à chaque étape.",
        },
        {
          id: "branding-copy",
          question: "Gérez-vous aussi le branding, les textes et les visuels ?",
          answer:
            "Oui. Stratégie, identité, design et développement étant réunis dans la même équipe, nous assurons une cohérence totale du message jusqu’à l’interface finale.",
        },
        {
          id: "platform",
          question:
            "Sur quelle plateforme construisez-vous — et pouvons-nous tout modifier ?",
          answer:
            "Nous travaillons sur React, Framer ou Webflow selon votre besoin. Chaque projet est structuré pour que votre équipe mette à jour textes, projets et produits en toute autonomie.",
        },
        {
          id: "seo-perf",
          question:
            "Le site sera-t-il rapide, mobile et optimisé pour le SEO ?",
          answer:
            "Oui dès le premier jour : images WebP compressées, design responsive, HTML sémantique, balises OpenGraph/SEO et animations fluides accélérées par le GPU.",
        },
        {
          id: "revisions",
          question: "Combien de cycles de révisions sont inclus ?",
          answer:
            "Nous validons par étapes clés (Direction, Design, Pré-lancement) avec des retours structurés à chaque phase afin de garder le cap et respecter le planning.",
        },
        {
          id: "languages",
          question:
            "Faites-vous des sites multilingues (français, anglais, arabe / RTL) ?",
          answer:
            "Oui. Nous intégrons nativement la bascule multilingue ainsi que la mise en page RTL et la typographie arabe soignée.",
        },
        {
          id: "payment-ownership",
          question: "Comment fonctionnent le paiement et la propriété ?",
          answer:
            "Le règlement se fait par jalons simples (acompte de réservation, étape intermédiaire, solde au lancement). Une fois réglé, vous détenez 100 % des fichiers, du code et de l’identité.",
        },
        {
          id: "after-launch",
          question: "Que se passe-t-il après la mise en ligne ?",
          answer:
            "Une période de suivi suit chaque lancement pour les derniers ajustements. Ensuite, nous restons disponibles pour de nouvelles pages, campagnes ou optimisations.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      headlineLine1: "Prêts quand",
      headlineLine2: "vous l’êtes.",
      lead: "Parlez-nous de votre entreprise, de ce que vous construisez et de vos objectifs. Youssef et Anas lisent chaque message directement.",
      emailLabel: "Email direct",
      email: "anaszayaty036@gmail.com",
      foundersLabel: "Fondateurs",
      founders: "Youssef & Anas",
      languagesLabel: "Langues",
      languages: "Anglais · Français · Arabe",
      nameLabel: "Votre nom",
      namePlaceholder: "Camille Martin",
      emailFieldLabel: "Adresse email",
      emailPlaceholder: "camille@entreprise.com",
      scopeLabel: "De quoi avez-vous besoin ?",
      scopeOptions: [
        "Identité visuelle",
        "Site web",
        "E-commerce",
        "Projet complet",
      ],
      messageLabel: "Détails du projet",
      messagePlaceholder:
        "Parlez-nous de vos objectifs, de votre calendrier et de ce qui existe déjà.",
      submitLabel: "Envoyer le message",
      errorRequired:
        "Veuillez renseigner votre nom, votre email et les détails du projet.",
      errorEmail: "Veuillez saisir une adresse email valide.",
      successTitle: "Message envoyé.",
      successBody:
        "Merci pour votre message. Nous allons le lire et vous répondre rapidement.",
      resetLabel: "Envoyer un autre message",
      footerCopyright: "© 2026 Y&A — Youssef & Anas",
    },
    footer: {
      eyebrow: "À vous de jouer",
      headlineLine1: "Parlons de",
      headlineLine2: "votre marque",
      body: "Si votre entreprise a dépassé son image actuelle, nous serions ravis d’en discuter. Dites-nous ce que vous construisez.",
      primaryCta: "Lancer un échange",
      secondaryCta: "Réserver un appel",
      wordmark: "Y&A devstudio",
      studioTagline: "Studio d’identité & design web",
      mailLabel: "Email",
      email: "anaszayaty036@gmail.com",
      copyright: "© 2026 Y&A devstudio",
    },
    menuLabels: {
      work: "PROJETS",
      about: "À PROPOS",
      services: "SERVICES",
      contact: "CONTACT",
    },
    disciplineTooltips: {
      logo: "Logo et identité",
      brand: "Stratégie de marque",
      web: "Design web et code",
      motion: "Système de motion",
      packaging: "Design d’emballage",
    },
    overlayContent: {
      hiven: {
        title: "HIVEN",
        lead: "Une marque de miel brut et une boutique éditoriale construites autour de la pureté et de la lumière.",
        previewImage: PROJECT_IMAGES.hiven,
        previewAlt: "Aperçu de la boutique Hiven",
        items: [
          {
            label: "Packaging & Logo",
            detail:
              "Typographie serif épurée, icône abeille et bocal en verre à couvercle bois.",
          },
          {
            label: "Expérience web",
            detail:
              "Mise en page éditoriale apaisée et navigation directe vers la gamme.",
          },
          {
            label: "Direction artistique",
            detail: "Palette crème, reflets d’eau calmes et lumière naturelle.",
          },
        ],
        actionLabel: "Fermer",
      },
      northline: {
        title: "NORTHLINE",
        lead: "Un lookbook streetwear interactif permettant de composer une tenue complète pièce par pièce.",
        previewImage: PROJECT_IMAGES.northline,
        previewAlt: "Aperçu du lookbook Northline",
        items: [
          {
            label: "Lookbook interactif",
            detail:
              "Six silhouettes synchronisées avec la liste des articles, prix et remise lot.",
          },
          {
            label: "UX e-commerce",
            detail:
              "Sélection rapide par pièce et ajout de la tenue complète en un clic.",
          },
          {
            label: "Direction visuelle",
            detail: "Fond studio blanc pur valorisant les volumes et coupes.",
          },
        ],
        actionLabel: "Fermer",
      },
      sinners: {
        title: "SINNERS",
        lead: "Une boutique de vêtements d’extérieur et une campagne saisonnière à fort impact visuel.",
        previewImage: PROJECT_IMAGES.sinners,
        previewAlt: "Aperçu de la boutique Sinners",
        items: [
          {
            label: "Visuel campagne",
            detail:
              "Portrait plein écran et typographie monumentale centrée sur l’offre.",
          },
          {
            label: "Architecture boutique",
            detail:
              "En-tête minimal avec recherche, menu latéral et panier actif.",
          },
          {
            label: "Direction artistique",
            detail:
              "Atmosphère hivernale bleutée contrastant avec le textile taupe.",
          },
        ],
        actionLabel: "Fermer",
      },
      sahara: {
        title: "SAHARA STITCH",
        lead: "Streetwear né du désert en molleton épais, lancé avec une boutique trilingue français, anglais et arabe.",
        previewImage: PROJECT_IMAGES.sahara,
        previewAlt: "Aperçu de la boutique Sahara Stitch",
        items: [
          {
            label: "Identité éditoriale",
            detail:
              "Alliance d’une serif contrastée et d’une sans-serif moderne sur texture sable.",
          },
          {
            label: "Boutique trilingue",
            detail: "Bascule fluide entre anglais, français et arabe.",
          },
          {
            label: "Présentation produit",
            detail: "Mise en valeur des broderies argentées sur molleton noir.",
          },
        ],
        actionLabel: "Fermer",
      },
      blendy: {
        title: "BLENDY",
        lead: "Une marque de smoothies vitaminés et une vitrine interactive rythmée par des fruits en lévitation.",
        previewImage: PROJECT_IMAGES.blendy,
        previewAlt: "Aperçu de la vitrine Blendy",
        items: [
          {
            label: "Navigation saveurs",
            detail:
              "Transitions entre Berry, Kiwi, Banana et Strawberry avec univers dédié.",
          },
          {
            label: "Packaging & Visuels",
            detail:
              "Étiquette dédiée et composition photographique en profondeur de champ.",
          },
          {
            label: "Motion Design",
            detail:
              "Tranches de kiwi flottantes superposées à une typographie audacieuse.",
          },
        ],
        actionLabel: "Fermer",
      },
      about: {
        title: "À propos de Y&A",
        lead: "Stratégie, design et code. Sans intermédiaire, sans écart entre ce qui est conçu et ce qui est mis en ligne.",
        items: [
          {
            label: "Langues",
            detail:
              "Anglais, français et arabe — accompagnement d’équipes internationales.",
          },
          {
            label: "Expertise",
            detail:
              "Identité de marque, direction artistique et ingénierie web sous un même toit.",
          },
          {
            label: "Approche",
            detail:
              "Une équipe senior impliquée du positionnement jusqu’à la mise en production.",
          },
        ],
        actionLabel: "Fermer",
      },
      services: {
        title: "Services",
        lead: "Un accompagnement complet pour les entreprises prêtes à passer au niveau supérieur.",
        items: [
          {
            label: "Stratégie de marque",
            detail:
              "Positionnement, récit de marque et différenciation concurrentielle.",
          },
          {
            label: "Identité visuelle",
            detail:
              "Systèmes de logo, typographie, direction artistique et règles de motion.",
          },
          {
            label: "Sites et ingénierie",
            detail:
              "Sites vitrines interactifs, systèmes de design et frontend haute performance.",
          },
        ],
        actionLabel: "Fermer",
      },
      contact: {
        title: "Parlons-en.",
        lead: "Votre entreprise a évolué, pas votre image de marque ? Contactez directement Y&A.",
        items: [
          { label: "Studio", detail: "Y&A" },
          { label: "Langues", detail: "Anglais, Français, Arabe" },
          { label: "Email", detail: "hello@yanda.studio" },
        ],
        actionLabel: "Fermer",
      },
    },
  },
  ARA: {
    leftPitchLine1: "تطوّرت شركتك،",
    leftPitchLine2: "لكن هويتك لم تواكبها؟",
    leftCta: "لنتحدث.",
    heroHeadline: [
      "نصنع العلامات",
      "والمواقع الإلكترونية",
      "للشركات المستعدة",
      "لأن تُؤخذ بجدية.",
    ],
    strategyParagraph:
      "استراتيجية، تصميم، وبرمجة. بلا وسطاء، بلا تسليمات متقطعة، وبلا فجوة بين ما يُصمَّم وما يُطلَق.",
    awardsLine1: "Red Dot Award 2026",
    awardsLine2Prefix: "4× ",
    awardsLine2Italic: "Awwwards",
    awardsLine2Suffix: " Honorable Mention",
    pragueLine1: "PRAGUE",
    pragueLine2: "BASED",
    selectedWorkTitle: "أعمال مختارة",
    projects: {
      hiven: {
        label: "HIVEN",
        summary:
          "علامة عسل خام ومتجر تحريري صُمِّم حول النقاء وانعكاسات الماء الهادئة وحضور المنتج.",
        alt: "عبوة عسل Hiven على صخرة بركانية فوق ماء هادئ بخلفية كريمية أنيقة",
        disciplines: ["logo", "brand", "web", "packaging"],
      },
      northline: {
        label: "NORTHLINE",
        summary:
          "كتالوج أزياء تفاعلي يتيح استعراض الإطلالات الكاملة وإضافة كل قطعة مباشرة إلى السلة.",
        alt: "متجر Northline التفاعلي لعرض الإطلالات الكاملة مع قائمة القطع الجانبية",
        disciplines: ["logo", "brand", "web", "motion"],
      },
      sinners: {
        label: "SINNERS",
        summary:
          "متجر ملابس خارجية وحملة موسمية جريئة بتركيز بصري حاد وتجربة تصفح سريعة.",
        alt: "الواجهة الرئيسية لمتجر Sinners بصورة مقربة لمعطف شتوي وقبعة محبوكة",
        disciplines: ["logo", "brand", "web"],
      },
      sahara: {
        label: "SAHARA STITCH",
        summary:
          "ملابس شارع مستوحاة من الصحراء بقماش سميك ومطرزات دقيقة، مع متجر بثلاث لغات.",
        alt: "واجهة Sahara Stitch بعارض أزياء يرتدي طقمًا أسود مطرزًا على خلفية رملية هادئة",
        disciplines: ["logo", "brand", "web", "motion"],
      },
      blendy: {
        label: "BLENDY",
        summary:
          "علامة سموذي حيوية وتجربة ويب للتبديل بين النكهات مع تصوير فواكه عائم وحركة سلسة.",
        alt: "زجاجة سموذي كيوي Blendy محاطة بشرائح كيوي وأوراق خضراء على خلفية خضراء مشرقة",
        disciplines: ["logo", "brand", "web", "packaging"],
      },
    },
    whatWeDo: {
      eyebrow: "ماذا نفعل",
      headlineLine1: "نصمّم العلامات",
      headlineLine2: "ونبني المواقع",
      services: [
        {
          key: "strategy",
          title: "الاستراتيجية",
          body: "يبدأ كل مشروع من هنا. نحدّد هويتك وجمهورك وكيف يجب أن تظهر علامتك. التموضع والرسائل والتوجيه البصري — القرارات التي تجعل كل ما يلي منطقيًا ومؤثرًا.",
        },
        {
          key: "identity",
          title: "الهوية البصرية",
          body: "الشعار، الخطوط، نظام الألوان، اللغة البصرية، ودليل الهوية. نبني هويات متماسكة عبر جميع المنصات والأسواق واللغات — أنظمة متكاملة وليست مجرد شعارات.",
        },
        {
          key: "webDesign",
          title: "تصميم الويب",
          body: "مواقع مصممة للوضوح والتحويل. ننظّم التجربة ونصمّم كل شاشة لتعمل بسلاسة على جميع الأجهزة — سواء كان موقع شركة أو صفحة منتج أو حملة إطلاق.",
        },
        {
          key: "development",
          title: "التطوير",
          body: "نبني ما نصمّمه بدقة. Framer وWebflow وحلول مخصصة سريعة وسهلة الإدارة. لأننا نتولى التصميم والبرمجة معًا، فإن ما تعتمده هو بالضبط ما يُطلَق. بلا تسليمات متقطعة وبلا مفاجآت.",
        },
      ],
    },
    howWeWork: {
      eyebrow: "كيف نعمل",
      headlineLines: [
        "كل مشروع يتبع نفس الخطوات",
        "الأربع. نسمّيها الـ 4 D — اسم",
        "بسيط، لكن دقّة المنهجية",
        "تتحدث عن نفسها.",
      ],
      steps: [
        {
          key: "discovery",
          title: "الاستكشاف",
          body: "نبدأ بحوار واضح لنفهم شركتك وسوقك وما لا يعمل حاليًا في هويتك أو موقعك. إذا كان هناك توافق، نقدّم لك عرضًا مخصصًا بالكامل دون قوالب جاهزة.",
        },
        {
          key: "direction",
          title: "التوجيه",
          body: "قبل بدء أي تصميم، نرسم الأساس: التموضع، الجمهور، والتوجه البصري. تطلع على أفكارنا ومراجعنا ومنطقنا قبل الانتقال للخطوة التالية. لا شيء يُصمَّم بدون سبب.",
        },
        {
          key: "design",
          title: "التصميم",
          body: "هنا يصبح العمل مرئيًا. الهوية البصرية، تصاميم الصفحات، والأنظمة المتكاملة — عبر جولات مراجعة منظّمة وتواصل مباشر معنا دون وسطاء.",
        },
        {
          key: "delivery",
          title: "التسليم",
          body: "تُطلَق المواقع على Framer أو Webflow بواسطة نفس الفريق الذي صمّمها، مع دليل هوية متكامل لضمان الاتساق. ونبقى معك بعد الإطلاق متى احتجت إلينا.",
        },
      ],
    },
    about: {
      eyebrow: "من نحن",
      headlineLines: [
        "فريق واحد متكامل،",
        "بلا وسطاء —",
        "نبني أعمالًا",
        "تبقى وتدوم.",
      ],
      paragraph1:
        "Y&A — يوسف وأنس — استوديو مستقل للهوية والويب أُنشئ للشركات وروّاد الأعمال الذين تجاوزوا مرحلة القوالب الجاهزة. تتواصل مباشرة مع الشخصين اللذين يبنيان البنية البرمجية ويصمّمان الواجهة ويكتبان كل سطر كود.",
      paragraph2:
        "عندما يجتمع تطوير الواجهة الخلفية وإتقان الواجهة الأمامية في مكان واحد، لا يضيع أي تفصيل بين الفكرة المعتمدة والموقع المُطلَق. كل عنصر مدروس وسريع ومصمّم لكسب الثقة من النظرة الأولى.",
      team: [
        {
          name: "يوسف",
          role: "الواجهة الخلفية (Backend)",
          stack:
            "Docker · Redis · Node.js · TypeScript · Nginx · PostgreSQL · Prisma ORM · AI APIs",
          summary:
            "يبني واجهات برمجية موثوقة وقواعد بيانات منظّمة وبنية خوادم آمنة وقابلة للتوسّع.",
        },
        {
          name: "أنس",
          role: "الواجهة الأمامية (Frontend)",
          stack: "React · CSS · Lenis · GSAP",
          summary:
            "يصمّم واجهات متجاوبة ودقيقة مع عناية بالتفاصيل البصرية والطباعة والحركات السلسة.",
        },
      ],
      facts: [
        {
          label: "التركيز",
          value:
            "الهوية البصرية، المواقع التحريرية، والمتاجر الإلكترونية عالية التحويل.",
        },
        {
          label: "اللغات",
          value:
            "الإنجليزية، الفرنسية، والعربية — مع دعم أصيل ومتقن لاتجاه RTL.",
        },
        {
          label: "المعيار",
          value: "تعاون مباشر مع فريق خبير من الاستكشاف وحتى ما بعد الإطلاق.",
        },
      ],
      cta: "ابدأ المحادثة.",
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      headlineLine1: "أسئلة قبل",
      headlineLine2: "أن نبدأ.",
      lead: "كل ما يرغب معظم العملاء في معرفته قبل تصميم موقع إلكتروني أو إعادة بناء هويتهم معنا.",
      cta: "هل لديك سؤال آخر؟ لنتحدث.",
      items: [
        {
          id: "cost",
          question: "كم تبلغ تكلفة تصميم وتطوير الموقع؟",
          answer:
            "تُحدَّد التكلفة حسب نطاق المشروع وأهدافك لا عبر باقات جامدة. بعد جلسة الاستكشاف الأولى، تحصل على عرض واضح يتضمن المخرجات والجدول الزمني وسعرًا ثابتًا دون أي رسوم مفاجئة.",
        },
        {
          id: "timeline",
          question: "كم تستغرق مدة التنفيذ من البداية حتى الإطلاق؟",
          answer:
            "عادةً ما تُنجَز صفحة الهبوط أو الموقع التعريفي المركّز خلال 2 إلى 4 أسابيع. أما الهوية الكاملة مع موقع متعدد الصفحات أو متجر إلكتروني فتستغرق غالبًا من 5 إلى 10 أسابيع.",
        },
        {
          id: "needed",
          question: "ماذا تحتاجون منّا لبدء المشروع؟",
          answer:
            "فقط وضوح حول أهداف شركتك، والجمهور المستهدف، وأي مواد هوية حالية أو أمثلة تعجبك. لا تحتاج لتجهيز مخططات أو نصوص نهائية — نساعدك في بناء كل ذلك خطوة بخطوة.",
        },
        {
          id: "branding-copy",
          question: "هل تتولّون أيضًا الهوية البصرية وكتابة المحتوى والصور؟",
          answer:
            "نعم. لأن الاستراتيجية والهوية والتصميم والتطوير تحت سقف واحد، نقدّم الشعار والتوجيه الفني وتصوير المنتجات وصياغة الرسائل بشكل متكامل.",
        },
        {
          id: "platform",
          question: "على أي منصة يُبنى الموقع — وهل يمكننا تعديله بأنفسنا؟",
          answer:
            "نبني المواقع باستخدام React أو Framer أو Webflow حسب ما يناسب فريقك. ونسلّم لوحة تحكم أو أقسامًا قابلة للتعديل بسهولة لتحديث النصوص والمشاريع دون الحاجة لمبرمج.",
        },
        {
          id: "seo-perf",
          question: "هل سيكون الموقع سريعًا ومتوافقًا مع الجوال ومحركات البحث؟",
          answer:
            "نعم منذ اليوم الأول: ضغط الصور بصيغة WebP، تصميم متجاوب لكل الشاشات، كود HTML دلالي، تهيئة SEO ووسوم OpenGraph، وحركات سلسة بأداء عالٍ.",
        },
        {
          id: "revisions",
          question: "كم عدد جولات التعديلات المشمولة؟",
          answer:
            "نعمل عبر مراحل مراجعة واضحة — التوجيه، التصميم، وما قبل الإطلاق — مع جولات تعديل منظّمة في كل مرحلة لضمان الجودة والالتزام بالموعد.",
        },
        {
          id: "languages",
          question:
            "هل تبنون مواقع متعددة اللغات (العربية، الإنجليزية، الفرنسية)؟",
          answer:
            "نعم. نصمّم مواقع متعددة اللغات مع دعم أصيل لاتجاه RTL وخطوط عربية متقنة بحيث تبدو كل لغة طبيعية ومتناسقة.",
        },
        {
          id: "payment-ownership",
          question: "كيف تتم الدفعات وما هي حقوق الملكية؟",
          answer:
            "تُقسَّم الدفعات على مراحل بسيطة (دفعة أولى لحجز الموعد، دفعة منتصف المشروع، ورصيد نهائي عند الإطلاق). وبعد السداد النهائي تمتلك 100% من الملفات والكود والهوية.",
        },
        {
          id: "after-launch",
          question: "ماذا يحدث بعد الإطلاق — هل توفّرون دعمًا مستمرًا؟",
          answer:
            "يتضمن كل مشروع فترة متابعة بعد الإطلاق لأي تعديلات دقيقة. وبعد ذلك نبقى متاحين لإضافة صفحات جديدة أو حملات أو دعم شهري مستمر متى احتجت إلينا.",
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معنا",
      headlineLine1: "جاهزون متى",
      headlineLine2: "كنت جاهزًا.",
      lead: "أخبرنا عن شركتك، وما الذي تبنيه، وأين تريد الوصول به. يقرأ يوسف وأنس كل رسالة بشكل مباشر.",
      emailLabel: "البريد المباشر",
      email: "anaszayaty036@gmail.com",
      foundersLabel: "المؤسسون",
      founders: "يوسف وأنس",
      languagesLabel: "اللغات",
      languages: "الإنجليزية · الفرنسية · العربية",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "أحمد العلي",
      emailFieldLabel: "البريد الإلكتروني",
      emailPlaceholder: "ahmed@company.com",
      scopeLabel: "ما الذي تحتاجه؟",
      scopeOptions: [
        "هوية بصرية",
        "موقع إلكتروني",
        "متجر إلكتروني",
        "باقة متكاملة",
      ],
      messageLabel: "تفاصيل المشروع",
      messagePlaceholder:
        "شاركنا نبذة عن أهدافك، والجدول الزمني، وأي موقع حالي.",
      submitLabel: "إرسال الرسالة",
      errorRequired: "يرجى إدخال الاسم والبريد الإلكتروني وتفاصيل المشروع.",
      errorEmail: "يرجى إدخال عنوان بريد إلكتروني صالح.",
      successTitle: "تم إرسال رسالتك.",
      successBody: "شكرًا لتواصلك معنا. سنراجع رسالتك ونرد عليك قريبًا.",
      resetLabel: "إرسال رسالة أخرى",
      footerCopyright: "© 2026 Y&A — يوسف وأنس",
    },
    footer: {
      eyebrow: "خطوتك التالية",
      headlineLine1: "لنتحدث عن",
      headlineLine2: "علامتك التجارية",
      body: "إذا تجاوزت شركتك شكلها الحالي، يسعدنا سماع قصتك. أخبرنا بما تعمل عليه.",
      primaryCta: "ابدأ المحادثة",
      secondaryCta: "احجز مكالمة فيديو",
      wordmark: "Y&A devstudio",
      studioTagline: "استوديو هوية وتطوير مواقع",
      mailLabel: "البريد",
      email: "anaszayaty036@gmail.com",
      copyright: "© 2026 Y&A devstudio",
    },
    menuLabels: {
      work: "الأعمال",
      about: "من نحن",
      services: "الخدمات",
      contact: "تواصل",
    },
    disciplineTooltips: {
      logo: "الشعار والهوية",
      brand: "استراتيجية العلامة",
      web: "تصميم وتطوير الويب",
      motion: "نظام الحركة",
      packaging: "تصميم التغليف",
    },
    overlayContent: {
      hiven: {
        title: "HIVEN",
        lead: "علامة عسل خام ومتجر تحريري صُمِّم حول النقاء وانعكاسات الماء الهادئة وحضور المنتج.",
        previewImage: PROJECT_IMAGES.hiven,
        previewAlt: "معاينة موقع Hiven",
        items: [
          {
            label: "التغليف والشعار",
            detail:
              "كتابة كلاسيكية نظيفة ورمز نحلة بسيط مع عبوة زجاجية بغطاء خشبي.",
          },
          {
            label: "تجربة الويب",
            detail: "سرد بصري هادئ وتنقل واضح بين المنتجات.",
          },
          {
            label: "التوجيه الفني",
            detail: "لوحة ألوان كريمية وانعكاسات مياه وإضاءة طبيعية.",
          },
        ],
        actionLabel: "إغلاق",
      },
      northline: {
        title: "NORTHLINE",
        lead: "كتالوج أزياء تفاعلي يتيح استعراض الإطلالات الكاملة وإضافة كل قطعة مباشرة إلى السلة.",
        previewImage: PROJECT_IMAGES.northline,
        previewAlt: "معاينة موقع Northline",
        items: [
          {
            label: "إطلالات تفاعلية",
            detail:
              "ست إطلالات كاملة متزامنة مع قائمة القطع والأسعار وخصم الباقة.",
          },
          {
            label: "تجربة التسوق",
            detail: "تحديد فوري لكل قطعة وإضافة الإطلالة الكاملة بنقرة واحدة.",
          },
          {
            label: "النظام البصري",
            detail: "خلفية بيضاء نظيفة تبرز تفاصيل القصّات والأقمشة.",
          },
        ],
        actionLabel: "إغلاق",
      },
      sinners: {
        title: "SINNERS",
        lead: "متجر ملابس خارجية وحملة موسمية جريئة بتركيز بصري حاد وتجربة تصفح سريعة.",
        previewImage: PROJECT_IMAGES.sinners,
        previewAlt: "معاينة موقع Sinners",
        items: [
          {
            label: "واجهة الحملة",
            detail: "صورة كاملة الشاشة مع طباعة عريضة وواضحة للعنوان.",
          },
          {
            label: "هيكلة المتجر",
            detail: "شريط علوي بسيط مع بحث وقائمة جانبية وسلة تسوق نشطة.",
          },
          {
            label: "التوجيه الفني",
            detail: "أجواء شتوية باردة تبرز تباين الأقمشة الدافئة.",
          },
        ],
        actionLabel: "إغلاق",
      },
      sahara: {
        title: "SAHARA STITCH",
        lead: "ملابس شارع مستوحاة من الصحراء بقماش سميك ومطرزات دقيقة، مع متجر بثلاث لغات.",
        previewImage: PROJECT_IMAGES.sahara,
        previewAlt: "معاينة موقع Sahara Stitch",
        items: [
          {
            label: "الهوية التحريرية",
            detail: "توازن بين خط كلاسيكي جريء وخط عصري على خامة رملية.",
          },
          {
            label: "متجر بثلاث لغات",
            detail: "تبديل سلس بين الإنجليزية والفرنسية والعربية.",
          },
          {
            label: "عرض المنتج",
            detail: "إبراز تفاصيل التطريز الفضي على القماش الأسود الثقيل.",
          },
        ],
        actionLabel: "إغلاق",
      },
      blendy: {
        title: "BLENDY",
        lead: "علامة سموذي حيوية وتجربة ويب للتبديل بين النكهات مع تصوير فواكه عائم وحركة سلسة.",
        previewImage: PROJECT_IMAGES.blendy,
        previewAlt: "معاينة موقع Blendy",
        items: [
          {
            label: "مبدّل النكهات",
            detail:
              "انتقال سلس بين التوت والكيوي والموز والفراولة مع ألوان مخصصة.",
          },
          {
            label: "التغليف والصور",
            detail: "تصميم ملصق مخصص مع شرائح كيوي بعمق بصري ثلاثي الأبعاد.",
          },
          {
            label: "تصميم الحركة",
            detail: "عناصر فواكه عائمة أمام طباعة بارزة.",
          },
        ],
        actionLabel: "إغلاق",
      },
      about: {
        title: "عن Y&A",
        lead: "استراتيجية، تصميم، وبرمجة. بلا وسطاء وبلا فجوة بين ما يُصمَّم وما يُطلَق.",
        items: [
          {
            label: "اللغات",
            detail:
              "الإنجليزية، الفرنسية، والعربية — نعمل بسلاسة مع الفرق الدولية.",
          },
          {
            label: "التخصص",
            detail:
              "بناء الهويات، التوجيه الفني، والهندسة الرقمية تحت سقف واحد.",
          },
          {
            label: "المنهجية",
            detail: "فريق متكامل ذو خبرة يتولى المشروع من الفكرة وحتى الإطلاق.",
          },
        ],
        actionLabel: "إغلاق",
      },
      services: {
        title: "الخدمات",
        lead: "حلول متكاملة للشركات المستعدة للانتقال إلى المستوى التالي.",
        items: [
          {
            label: "استراتيجية العلامة",
            detail: "تحديد التموضع وبناء السردية والهوية اللفظية.",
          },
          {
            label: "الهوية البصرية",
            detail: "الشعارات، الخطوط، الألوان، التوجيه الفني، وأدلة الحركة.",
          },
          {
            label: "المواقع والبرمجة",
            detail: "مواقع تفاعلية رائدة وأنظمة تصميم عالية الأداء.",
          },
        ],
        actionLabel: "إغلاق",
      },
      contact: {
        title: "لنتحدث.",
        lead: "تطوّرت شركتك، لكن هويتك لم تواكبها؟ تواصل مباشرة مع Y&A.",
        items: [
          { label: "الاستوديو", detail: "Y&A" },
          { label: "اللغات", detail: "الإنجليزية، الفرنسية، العربية" },
          { label: "البريد الإلكتروني", detail: "hello@yanda.studio" },
        ],
        actionLabel: "إغلاق",
      },
    },
  },
};
