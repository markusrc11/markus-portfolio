// src/data/cv.ts

export const cvData = {
  personalInfo: {
    name: "Marc Ruiz",
    nickname: "@markusrc11",
    role: "Backend & AI Software Engineer",
    contact: {
      email: "markusrc11@gmail.com",
      phone: "+34 661 755 451",
      linkedin: "https://linkedin.com/in/marcruiz11",
      github: "https://github.com/markusrc11"
    }
  },
  professionalSummary: {
    en: "I build software that has to work in the real world: AI agents answering WhatsApp conversations in several languages, an Android app reading electricity meters in the field, a route engine for 50+ trucks on AWS. 6+ years across backend, mobile and applied AI — Python, Django/FastAPI, Celery and Redis underneath, LLMs where they earn their place. I like owning a feature end to end and leaving it tested, observable and boring to operate.",
    es: "Construyo software que tiene que funcionar en el mundo real: agentes de IA respondiendo conversaciones de WhatsApp en varios idiomas, una app Android leyendo contadores eléctricos en campo, un motor de rutas para más de 50 camiones en AWS. Más de 6 años entre backend, móvil e IA aplicada — Python, Django/FastAPI, Celery y Redis por debajo, LLM donde aportan de verdad. Me gusta llevar una funcionalidad de principio a fin y dejarla testeada, observable y aburrida de operar.",
    fr: "Je construis des logiciels qui doivent fonctionner dans le monde réel : des agents IA répondant à des conversations WhatsApp en plusieurs langues, une app Android relevant des compteurs électriques sur le terrain, un moteur d'itinéraires pour plus de 50 camions sur AWS. Plus de 6 ans entre backend, mobile et IA appliquée — Python, Django/FastAPI, Celery et Redis en dessous, les LLM là où ils apportent vraiment. J'aime porter une fonctionnalité de bout en bout et la laisser testée, observable et ennuyeuse à exploiter."
  },
  skills: {
    // Skill items are kept language-invariant on purpose (industry terms).
    architecture: ["DDD", "Clean Architecture", "Microservices", "Distributed Systems", "REST APIs"],
    backend: ["Python", "Django", "FastAPI", "Celery", "Asynchronous processing", "Java", "Kotlin", "OpenERP/Odoo"],
    ai: ["LLM agents", "LangGraph", "RAG", "Structured outputs", "OpenAI LLM integration", "Multilingual generation", "AI image generation"],
    frontend: ["React.js", "TailwindCSS", "Alpine.js", "TypeScript"],
    infrastructure: ["AWS (EC2, S3)", "Docker", "Jenkins", "GitHub Actions", "Linux Admin"],
    databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase"]
  },
  experience: [
    {
      company: "Spoki",
      start: { year: 2026, month: 1 },
      end: null as { year: number; month: number } | null,
      location: {
        en: "Remote — Italy",
        es: "Remoto — Italia",
        fr: "À distance — Italie"
      },
      tech: ["Python", "OpenAI", "FastAPI", "Django"],
      role: {
        en: "AI Software Engineer",
        es: "Ingeniero de Software IA",
        fr: "Ingénieur Logiciel IA"
      },
      highlights: {
        en: [
          "Integrated OpenAI LLMs with strict output constraints and multilingual support into the core product, with asynchronous Redis/Celery flows behind the WhatsApp automation platform.",
          "Built a cross-repository data auto-fill feature (AI, backend, frontend) to cut onboarding friction.",
          "Added AI image-generation to the user workflow, from technical definition to production."
        ],
        es: [
          "Integré LLMs de OpenAI con restricciones estrictas de salida y soporte multilingüe en el producto principal, con flujos asíncronos Redis/Celery detrás de la plataforma de automatización de WhatsApp.",
          "Desarrollé una funcionalidad de autocompletado de datos entre repositorios (IA, backend, frontend) para reducir la fricción de onboarding.",
          "Añadí generación de imágenes con IA al flujo del usuario, desde la definición técnica hasta producción."
        ],
        fr: [
          "Intégré des LLM d'OpenAI avec des contraintes de sortie strictes et un support multilingue dans le produit principal, avec des flux asynchrones Redis/Celery derrière la plateforme d'automatisation WhatsApp.",
          "Développé une fonctionnalité d'auto-remplissage de données inter-dépôts (IA, backend, frontend) pour réduire la friction d'onboarding.",
          "Ajouté la génération d'images par IA au parcours utilisateur, de la définition technique à la production."
        ]
      }
    },
    {
      company: "Studentan",
      start: { year: 2025, month: 4 },
      end: null as { year: number; month: number } | null,
      location: {
        en: "Remote — Geneva, Switzerland",
        es: "Remoto — Ginebra, Suiza",
        fr: "À distance — Genève, Suisse"
      },
      tech: ["PHP", "Alpine.js", "TailwindCSS"],
      role: {
        en: "Full Stack Developer (Freelance)",
        es: "Desarrollador Full Stack (Freelance)",
        fr: "Développeur Full Stack (Freelance)"
      },
      highlights: {
        en: [
          "Full ownership of a production web platform: PHP/DDD refactoring, not just UX improvements.",
          "Improved UX with Alpine.js and TailwindCSS."
        ],
        es: [
          "Responsabilidad total de una plataforma web en producción: refactor PHP/DDD, no solo mejoras de UX.",
          "Mejoré la UX con Alpine.js y TailwindCSS."
        ],
        fr: [
          "Responsabilité totale d'une plateforme web en production : refactoring PHP/DDD, pas seulement des améliorations UX.",
          "Amélioré l'UX avec Alpine.js et TailwindCSS."
        ]
      }
    },
    {
      company: "Gisce-TI",
      start: { year: 2021, month: 12 },
      end: { year: 2026, month: 1 } as { year: number; month: number } | null,
      location: {
        en: "Girona, Spain",
        es: "Girona, España",
        fr: "Gérone, Espagne"
      },
      tech: ["Kotlin", "Java", "Python", "MongoDB"],
      role: {
        en: "Software Engineer",
        es: "Ingeniero de Software",
        fr: "Ingénieur Logiciel"
      },
      highlights: {
        en: [
          "Led development of MeterApp, the native Android app (Kotlin/Java) for electricity-meter reading over Bluetooth and USB probes; used by 70% of clients when I left, with a 60% cut in reading time.",
          "Integrated MongoDB and Redis for real-time electricity meter data.",
          "Automated internal processes using Python for OpenERP."
        ],
        es: [
          "Lideré el desarrollo de MeterApp, la app nativa Android (Kotlin/Java) de lectura de contadores eléctricos por Bluetooth y sondas USB; la usaba el 70 % de los clientes cuando me fui, con una mejora del 60 % en tiempo de lectura.",
          "Integré MongoDB y Redis para datos de contadores eléctricos en tiempo real.",
          "Automaticé procesos internos con Python para OpenERP."
        ],
        fr: [
          "Dirigé le développement de MeterApp, l'app Android native (Kotlin/Java) de relevé de compteurs électriques en Bluetooth et sondes USB ; utilisée par 70 % des clients à mon départ, avec 60 % de temps de relevé en moins.",
          "Intégré MongoDB et Redis pour les données de compteurs électriques en temps réel.",
          "Automatisé des processus internes avec Python pour OpenERP."
        ]
      }
    },
    {
      company: "Newronia",
      start: { year: 2016, month: 11 },
      end: { year: 2019, month: 12 } as { year: number; month: number } | null,
      location: {
        en: "Girona, Spain",
        es: "Girona, España",
        fr: "Gérone, Espagne"
      },
      tech: ["Java", "Python", "AWS"],
      role: {
        en: "Software Developer",
        es: "Desarrollador de Software",
        fr: "Développeur Logiciel"
      },
      highlights: {
        en: [
          "Developed Android (Java) app for indoor geolocation.",
          "Deployed AI-driven route calculation engine on AWS for a fleet of 50+ trucks."
        ],
        es: [
          "Desarrollé una app Android (Java) para geolocalización en interiores.",
          "Desplegué un motor de cálculo de rutas basado en IA en AWS para una flota de más de 50 camiones."
        ],
        fr: [
          "Développé une app Android (Java) pour la géolocalisation en intérieur.",
          "Déployé un moteur de calcul d'itinéraires basé sur l'IA sur AWS pour une flotte de plus de 50 camions."
        ]
      }
    }
  ],
  education: [
    {
      institution: "Universitat de Girona",
      grade: "8.75/10",
      year: "2017 – 2021",
      degree: {
        en: "Bachelor's Degree in Computer Engineering",
        es: "Grado en Ingeniería Informática",
        fr: "Licence en Génie Informatique"
      }
    },
    {
      institution: "IES Rafael Campalans",
      grade: "9.25/10",
      year: "2015 – 2017",
      degree: {
        en: "HNC in Multiplatform App Development",
        es: "CFGS en Desarrollo de Aplicaciones Multiplataforma",
        fr: "BTS en Développement d'Applications Multiplateformes"
      }
    },
    {
      institution: "IES Rafael Campalans",
      grade: "9.75/10",
      year: "2013 – 2015",
      degree: {
        en: "VET in Microcomputer Systems and Networks",
        es: "CFGM en Sistemas Microinformáticos y Redes",
        fr: "Bac Pro Systèmes Micro-informatiques et Réseaux"
      }
    }
  ],
  languages: [
    {
      language: { en: "Catalan", es: "Catalán", fr: "Catalan" },
      level: { en: "Native", es: "Nativo", fr: "Natif" }
    },
    {
      language: { en: "Spanish", es: "Español", fr: "Espagnol" },
      level: { en: "Native", es: "Nativo", fr: "Natif" }
    },
    {
      language: { en: "English", es: "Inglés", fr: "Anglais" },
      level: { en: "C1 (Professional)", es: "C1 (Profesional)", fr: "C1 (Professionnel)" }
    },
    {
      language: { en: "French", es: "Francés", fr: "Français" },
      level: { en: "B1 (Intermediate)", es: "B1 (Intermedio)", fr: "B1 (Intermédiaire)" }
    }
  ],
  projects: [
    {
      name: "Job Match AI",
      description: {
        en: "AI job-search assistant that scores a CV against each job offer, extracts the details, detects the language and drafts tailored cover letters — running locally with Ollama, no CV leaves the machine.",
        es: "Asistente de búsqueda de empleo con IA que puntúa un CV contra cada oferta, extrae los datos, detecta el idioma y redacta cartas adaptadas — en local con Ollama, el CV no sale de la máquina.",
        fr: "Assistant de recherche d'emploi par IA qui note un CV face à chaque offre, extrait les informations, détecte la langue et rédige des lettres adaptées — en local avec Ollama, le CV ne quitte pas la machine."
      },
      tech: ["Python", "Django", "Celery", "React", "Ollama"],
      url: "https://github.com/markusrc11/job-match-ai"
    },
    {
      name: "FlowPilates",
      description: {
        en: "Pilates class booking and payments platform: Stripe checkout with verified webhooks, deduplication and reconciliation, concurrency-safe reservations and a production-readiness test suite. The engineering showcase is public; the product code stays private ahead of its real launch.",
        es: "Plataforma de reservas y pagos de clases de Pilates: checkout de Stripe con webhooks verificados, deduplicación y reconciliación, reservas seguras ante concurrencia y suite de tests orientada a producción. El showcase de ingeniería es público; el código del producto se mantiene privado de cara a su lanzamiento real.",
        fr: "Plateforme de réservation et de paiement de cours de Pilates : checkout Stripe avec webhooks vérifiés, déduplication et réconciliation, réservations sûres en concurrence et suite de tests orientée production. Le showcase d'ingénierie est public ; le code produit reste privé en vue de son lancement réel."
      },
      tech: ["FastAPI", "React", "PostgreSQL", "Redis", "Celery", "Stripe"],
      url: "https://github.com/markusrc11/lainePilates-showcase"
    },
    {
      name: "MeterApp (case study)",
      description: {
        en: "Android app field technicians use to read electricity meters through probes, over Bluetooth or USB cable. I led its development: when Bluetooth transfers slowed down as readings grew, we adapted a basic USB library and kept both options — 60% faster readings, and 70% of clients were using it when I left.",
        es: "App Android que usan los técnicos de campo para leer contadores eléctricos con sondas, por Bluetooth o cable USB. Lideré su desarrollo: cuando las transferencias Bluetooth se volvieron lentas al crecer las lecturas, adaptamos una librería USB básica y mantuvimos ambas opciones — 60 % menos tiempo de lectura, y la usaba el 70 % de los clientes cuando me fui.",
        fr: "App Android utilisée par les techniciens de terrain pour relever les compteurs électriques via des sondes, en Bluetooth ou par câble USB. J'ai dirigé son développement : quand les transferts Bluetooth sont devenus lents avec la taille des relevés, nous avons adapté une bibliothèque USB basique en gardant les deux options — 60 % de temps de relevé en moins, et 70 % des clients l'utilisaient à mon départ."
      },
      tech: ["Kotlin", "Java", "Android", "Bluetooth", "USB"]
    }
  ]
};
