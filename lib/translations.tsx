export type Language = "en" | "es"

export const translations = {
  en: {
    nav: {
      services: "Services",
      projects: "Projects",
      about: "About",
      contact: "Contact",
    },
    hero: {
      title: "Juan José Gómez Sánchez",
      subtitle: "Frontend & Mobile Developer",
      description:
        "Passionate engineer focused on building scalable, functional interfaces and delivering excellent user experiences with modern technologies.",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
    },
    services: {
      title: "Services",
      subtitle: "Specialized expertise in modern web and mobile development",
      webDev: {
        title: "Web Development",
        description:
          "Building modern, responsive web applications with React, Next.js, and TailwindCSS. Focus on performance, accessibility, and clean code.",
      },
      mobileDev: {
        title: "Mobile App Development",
        description:
          "Creating cross-platform mobile applications using Flutter and Firebase. Native-like experiences with beautiful, intuitive interfaces.",
      },
      uiux: {
        title: "UI/UX Design",
        description:
          "Designing user-centered interfaces with attention to detail. From wireframes to pixel-perfect implementations and design systems.",
      },
      deployment: {
        title: "Deployment & Integration",
        description:
          "Seamless deployment and hosting solutions with Vercel and Firebase. CI/CD pipelines, environment configuration, and scalable infrastructure.",
      },
    },
    projects: {
      title: "Projects",
      subtitle: "A selection of recent work showcasing expertise across different technologies",
      jobPortal: {
        title: "Job Portal App (Yakka Labour)",
        description:
          "Mobile application developed with Flutter and Firebase for connecting employers and candidates in real-time. Features job posting, application management, direct chat, and push notifications. Built with clean architecture, Firebase authentication, real-time chat, and advanced filtering capabilities.",
      },
      foqqus: {
        title: "Foqqus (Administrative System)",
        description:
          "Digital platform focused on business administration, designed to optimize processes such as inventory control, finances, and report generation. My role consisted of frontend development with React and TailwindCSS, implementing reusable components, responsive design, and intuitive interaction flows. I also supported integration with Firebase for authentication and data persistence.",
      },
      macroPartes: {
        title: "MacroPartes – Web Platform",
        description:
          "Frontend development for a commercial management web application for bearings and industrial parts. Implementation of dynamic, responsive UI connected with APIs for orders and inventory.",
      },
      bvnaSearch: {
        title: "BVNA-Search – Corporate Web",
        description:
          "Frontend development for a corporate website, implementing dynamic UI and responsive design to improve user experience.",
      },
      oceanoScuba: {
        title: "Oceano Scuba – Corporate Website",
        description:
          "Frontend development for the official website of Oceano Scuba (diving center in Taganga, Colombia). Built a modern, responsive, and mobile-optimized interface reflecting the brand identity, featuring PADI-certified diving courses, professional training, bookings, and online store. Implemented contact/booking forms, map location, and dynamic components. Collaborated with backend/design teams for brand consistency, optimal loading times, and technical SEO.",
      },
    },
    about: {
      title: "About Me",
      role: "Systems Engineer",
      bio1: "Systems Engineer from <strong>Universidad del Magdalena</strong> with extensive experience in web and mobile development. My journey in software development has been driven by a passion for creating intuitive, high-performance applications.",
      bio2: "I specialize in modern web technologies including <strong>React</strong>, <strong>Next.js</strong>, and <strong>TailwindCSS</strong>, as well as mobile development with <strong>Flutter</strong> and <strong>Firebase</strong>.",
      bio3: "My approach focuses on <strong>clean architecture</strong>, <strong>reactive programming</strong>, and writing <strong>maintainable code</strong> that scales. I believe in continuous learning and staying current with industry best practices.",
      bio4: "I'm passionate about collaborating with teams to build products that make a real impact and provide exceptional user experiences.",
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Available for freelance projects and remote opportunities",
      cardTitle: "Let's Work Together",
      cardDescription: "Feel free to reach out for collaborations or just a friendly chat",
      email: "Email",
      github: "GitHub",
      githubDesc: "View my code and projects",
      linkedin: "LinkedIn",
      linkedinDesc: "Connect professionally",
      downloadCV: "Download CV",
      footer: "All rights reserved.",
    },
  },
  es: {
    nav: {
      services: "Servicios",
      projects: "Proyectos",
      about: "Acerca de",
      contact: "Contacto",
    },
    hero: {
      title: "Juan José Gómez Sánchez",
      subtitle: "Desarrollador Frontend & Mobile",
      description:
        "Ingeniero apasionado enfocado en construir interfaces escalables y funcionales, ofreciendo excelentes experiencias de usuario con tecnologías modernas.",
      viewProjects: "Ver Proyectos",
      contactMe: "Contáctame",
    },
    services: {
      title: "Servicios",
      subtitle: "Experiencia especializada en desarrollo web y móvil moderno",
      webDev: {
        title: "Desarrollo Web",
        description:
          "Construcción de aplicaciones web modernas y responsivas con React, Next.js y TailwindCSS. Enfoque en rendimiento, accesibilidad y código limpio.",
      },
      mobileDev: {
        title: "Desarrollo de Apps Móviles",
        description:
          "Creación de aplicaciones móviles multiplataforma usando Flutter y Firebase. Experiencias nativas con interfaces hermosas e intuitivas.",
      },
      uiux: {
        title: "Diseño UI/UX",
        description:
          "Diseño de interfaces centradas en el usuario con atención al detalle. Desde wireframes hasta implementaciones pixel-perfect y sistemas de diseño.",
      },
      deployment: {
        title: "Despliegue e Integración",
        description:
          "Soluciones de despliegue y hosting con Vercel y Firebase. Pipelines CI/CD, configuración de entornos e infraestructura escalable.",
      },
    },
    projects: {
      title: "Proyectos",
      subtitle: "Una selección de trabajos recientes que muestran experiencia en diferentes tecnologías",
      jobPortal: {
        title: "App Portal de Empleos (Yakka Labour)",
        description:
          "Aplicación móvil desarrollada con Flutter y Firebase para conectar empleadores y candidatos en tiempo real. Incluye publicación de ofertas, gestión de postulaciones, chat directo y notificaciones push. Desarrollada con arquitectura limpia, autenticación Firebase, chat en tiempo real y filtros avanzados.",
      },
      foqqus: {
        title: "Foqqus (Sistema Administrativo)",
        description:
          "Plataforma digital orientada a la administración de negocios, diseñada para optimizar procesos como control de inventarios, finanzas y generación de reportes. Mi rol consistió en el desarrollo frontend con React y TailwindCSS, implementando componentes reutilizables, diseño responsivo y flujos de interacción intuitivos. También apoyé en la integración con Firebase para autenticación y persistencia de datos.",
      },
      macroPartes: {
        title: "MacroPartes – Plataforma Web",
        description:
          "Desarrollo frontend para aplicación web de gestión comercial de rodamientos y partes industriales. Implementación de UI dinámica, responsiva y conectada con APIs para pedidos e inventario.",
      },
      bvnaSearch: {
        title: "BVNA-Search – Web Corporativa",
        description:
          "Desarrollo del frontend para sitio web corporativo, implementando UI dinámica y diseño responsivo para mejorar la experiencia de usuario.",
      },
      oceanoScuba: {
        title: "Oceano Scuba – Sitio Web Corporativo",
        description:
          "Participé en el desarrollo frontend de la página web oficial de Oceano Scuba (centro de buceo en Taganga, Colombia). Construcción de interfaz moderna, responsiva y optimizada para móvil, reflejando la identidad de marca del centro, sus servicios de buceo y cursos certificados por PADI. Implementación de formularios de contacto/reserva, map-location y componentes dinámicos. Colaboración con equipo backend/diseño para coherencia de marca, tiempos de carga óptimos y buen SEO técnico.",
      },
    },
    about: {
      title: "Acerca de Mí",
      role: "Ingeniero de Sistemas",
      bio1: "Ingeniero de Sistemas egresado de la <strong>Universidad del Magdalena</strong> con amplia experiencia en desarrollo web y móvil. Mi trayectoria en desarrollo de software ha sido impulsada por la pasión de crear aplicaciones intuitivas y de alto rendimiento.",
      bio2: "Me especializo en tecnologías web modernas incluyendo <strong>React</strong>, <strong>Next.js</strong> y <strong>TailwindCSS</strong>, así como desarrollo móvil con <strong>Flutter</strong> y <strong>Firebase</strong>.",
      bio3: "Mi enfoque se centra en <strong>arquitectura limpia</strong>, <strong>programación reactiva</strong> y escribir <strong>código mantenible</strong> que escala. Creo en el aprendizaje continuo y mantenerme actualizado con las mejores prácticas de la industria.",
      bio4: "Me apasiona colaborar con equipos para construir productos que generen un impacto real y proporcionen experiencias de usuario excepcionales.",
    },
    contact: {
      title: "Ponte en Contacto",
      subtitle: "Disponible para proyectos freelance y oportunidades remotas",
      cardTitle: "Trabajemos Juntos",
      cardDescription: "Contáctame para colaboraciones o simplemente una charla amistosa",
      email: "Correo",
      github: "GitHub",
      githubDesc: "Ve mi código y proyectos",
      linkedin: "LinkedIn",
      linkedinDesc: "Conecta profesionalmente",
      downloadCV: "Descargar CV",
      footer: "Todos los derechos reservados.",
    },
  },
} as const
