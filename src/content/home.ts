import type { HomeContent, HomeMetadata } from "@app-types/content";
import authorityPortrait from "../assets/images/authority.webp";
import heroImage from "../assets/images/editorial.webp";
import individualServicesImage from "../assets/images/services.webp";
import { individualInquiryWhatsAppHref } from "./contact";
import { services } from "./services";
import { pagePath } from "@lib/i18n";

export const homeMetadata = {
  title: "Asesoría de imagen en Santiago y online",
  description:
    "Asesoría de imagen y colorimetría con Fernanda Prieto, psicóloga y asesora de imagen. Atención en Las Condes, Santiago, y sesiones online.",
} satisfies HomeMetadata;

export const homeContent = {
  hero: {
    eyebrow: "Psicología · Asesoría de imagen",
    title: "Fernanda Prieto",
    description:
      "Asesoría de imagen personal desde la psicología para conectar tu estilo con tu identidad y sentirte segura al elegir qué vestir.",
    primaryCta: {
      label: "Hablemos de tu proceso",
      href: individualInquiryWhatsAppHref(
        "Hola, Fernanda. Me gustaría conversar sobre mi proceso de asesoría de imagen y conocer cómo podemos comenzar.",
      ),
    },
    image: {
      src: heroImage,
      alt: "Fernanda con blazer fucsia y blusa amarilla sostiene un lirio rosado.",
    },
  },
  methodology: {
    eyebrow: "Metodología",
    title: "Comprenderte es el primer paso para proyectarte.",
    description:
      "Un proceso que une identidad, percepción y expresión para que lo visible acompañe lo que ya eres y hacia dónde vas.",
    stagesLabel: "Etapas de la metodología",
    stages: [
      {
        title: "Psicología",
        description:
          "Comenzamos más allá de la apariencia: en las creencias, hábitos y formas de percibirte que influyen en cómo ocupas un espacio.",
      },
      {
        title: "Acompañamiento",
        description:
          "Convertimos esa comprensión en decisiones. Construimos la claridad y la confianza necesarias para elegir con intención y sostenerlo en el tiempo.",
      },
      {
        title: "Asesoría de imagen",
        description:
          "Traducimos esa coherencia en una expresión visible que acompañe tu presencia, tu trabajo y tu dirección, sin interpretar a alguien que no eres.",
      },
    ],
  },
  services: {
    eyebrow: "Servicios",
    title: "Asesoría de imagen personal y colorimetría.",
    description:
      "Explora los servicios de colorimetría, asesoría de imagen, personal shopper y clóset detox. Atención individual en estudio en Las Condes, Santiago, y sesiones online; conversemos sobre la modalidad adecuada para tu servicio.",
    groupEyebrow: "Acompañamiento uno a uno",
    groupTitle: "Para ti",
    groupDescription:
      "Un proceso personal para que tu estilo sea una expresión más útil, segura y coherente de la persona que estás construyendo.",
    action: {
      label: "Hablemos de tu proceso",
      href: individualInquiryWhatsAppHref(
        "Hola, Fernanda. Me gustaría conversar sobre mi proceso de asesoría de imagen y conocer cómo podemos comenzar.",
      ),
    },
    image: {
      src: individualServicesImage,
      alt: "Fernanda con traje rojo muestra abanicos de muestras de color para un análisis de colorimetría.",
    },
    services: services.map((service) => ({
      title: service.title,
      description: service.lead,
      href: pagePath(service.id, "es"),
      entryLabel: "Conocer el servicio",
    })),
  },
  testimonials: {
    eyebrow: "Experiencias de clientas",
    title: "Sentirse bien también cambia la manera de estar.",
    description:
      "Testimonios publicados por clientas de Dress the City, proyecto fundado por Fernanda Prieto, donde recibieron atención y asesoramiento de imagen.",
    featured: {
      quote:
        "Me encantó la atención y asesoramiento personalizado, quede feliz con mi look.",
      name: "Dani",
      context: "@danihm",
      relationship: "Clienta de Dress the City",
    },
    supportingLabel: "Más experiencias de clientas de Dress the City",
    supporting: [
      {
        quote:
          "Me llenaron de piropos, fui la sensación con mi vestido, me preguntaron mucho de donde era.",
        name: "Sofía",
        context: "@sofiafrancisca",
        relationship: "Clienta de Dress the City",
      },
      {
        quote:
          "Gracias por todo, me encantó la experiencia de arrendar con ustedes.",
        name: "Francisca",
        context: "@fran.decastro",
        relationship: "Clienta de Dress the City",
      },
    ],
  },
  authority: {
    eyebrow: "Sobre Fernanda",
    title: "Una mirada que empieza por la persona.",
    description:
      "Soy Fernanda Prieto, psicóloga, asesora de imagen y coach. Abordo la imagen desde una mirada psicológica: entender quién eres, qué quieres expresar y la relación que quieres construir con tu propia imagen.",
    perspective:
      "La imagen no comienza en el clóset: comienza en la forma en que te entiendes y eliges estar presente.",
    relationship: {
      eyebrow: "Trayectoria",
      title: "Todo empezó por las personas.",
      descriptions: [
        "Mi recorrido profesional ha pasado por distintos mundos, pero siempre ha tenido un punto en común: el interés por las personas, su identidad y la manera en que se expresan en cada contexto.",
        "Ese recorrido conecta con mi propósito: acompañarte a potenciar tu imagen, desde lo que eres hacia la forma en que eliges mostrarte al mundo.",
      ],
    },
    journey: {
      moments: [
        {
          text: "Mi formación en psicología es el punto de partida desde el que comprendo la identidad, la conducta y la relación que construimos con nosotras mismas y con los demás. La práctica clínica y el trabajo en procesos de selección me enseñaron que la confianza y la forma de presentarnos adquieren sentidos distintos según el contexto.",
        },
        {
          text: "Durante cinco años trabajé como tripulante de cabina en LATAM Airlines, en contacto permanente con personas, culturas y realidades diversas. Allí la presencia, la comunicación y la adaptación eran parte de lo cotidiano; también vi de cerca cómo la moda y las tendencias cambian alrededor del mundo.",
        },
        {
          text: "Más tarde, desde el emprendimiento, cofundé y desarrollé Twins Dresses durante cuatro años. Esa experiencia me acercó al vestir desde la vida real de mujeres que buscan sentirse cómodas, seguras y representadas por lo que llevan puesto. Con Dress the City profundicé ese vínculo con la imagen y con la experiencia personal de elegir cómo habitarla.",
        },
      ],
      conclusion:
        "Hoy integro estas experiencias desde una misma mirada: la imagen no es solo lo que mostramos. También es una forma de expresar quiénes somos, cómo queremos sentirnos y cómo elegimos relacionarnos con el mundo.",
    },
    portrait: {
      src: authorityPortrait,
      alt: "Retrato de Fernanda con chaleco y pantalón celestes sobre un fondo amarillo.",
    },
  },
} satisfies HomeContent;
