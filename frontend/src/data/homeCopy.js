export const navLabels = {
  home: "Inicio",
  rooms: "Habitaciones",
  gallery: "Espacios del hotel",
};

// Reemplazar con el número real de WhatsApp (código de país + número, sin '+' ni espacios)
export const whatsappPhone = "573115446764";

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;

export const socialLinks = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: buildWhatsAppUrl(
      "Hola, me gustaría recibir información sobre disponibilidad y tarifas en Hotel San Agucho Village."
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/hotelsanaguchovillage?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==",
  },
];

export const heroCopy = {
  title: "Hotel",
  subtitle: "SAN AGUCHO VILLAGE",
};

export const roomsCopy = {
  title: "Habitaciones",
  description: "Diseñadas para el descanso, pensadas para cada tipo de huésped.",
  actions: {
    details: "Ver detalles",
    book: "Reservar",
    bookWhatsApp: "Reservar por WhatsApp",
  },
};

export const roomsItems = [
  {
    id: 1,
    title: "Habitación Deluxe",
    description: "Amplia, luminosa y con silla colgante para el descanso.",
    capacity: "2 huéspedes · Cama doble",
    priceLabel: "Consultar tarifa",
    fullDescription:
      "Espacio amplio con acabados en madera y piedra natural, ventanales con cortinas blackout, silla colgante interior y acceso directo a las zonas sociales del hotel.",
    amenities: [
      "Cama doble confortable",
      "Silla colgante interior",
      "Baño privado con agua caliente",
      "Wi-Fi de alta velocidad",
      "Acceso a zona húmeda y jacuzzis",
      "Parqueadero privado",
    ],
    whatsappMessage:
      "Hola, me interesa reservar la Habitación Deluxe en Hotel San Agucho Village. ¿Me confirmas disponibilidad y tarifa?",
  },
  {
    id: 2,
    title: "Cabaña Loft Familiar",
    description: "Dos niveles con mezzanine, comedor privado y cocina equipada.",
    capacity: "Hasta 5 huéspedes · 2 niveles",
    priceLabel: "Consultar tarifa",
    fullDescription:
      "Cabaña independiente de doble altura con dormitorio en mezzanine, sala-comedor en el primer nivel y cocina equipada para disfrutar estadías familiares o en grupo.",
    amenities: [
      "Dormitorio en mezzanine",
      "Comedor privado para 4 personas",
      "Cocina equipada y nevera",
      "Baño privado con agua caliente",
      "Wi-Fi y vista campestre",
      "Acceso a zona húmeda y juegos",
    ],
    whatsappMessage:
      "Hola, me interesa reservar la Cabaña Loft Familiar en Hotel San Agucho Village. ¿Me confirmas disponibilidad y tarifa?",
  },
];

export const galleryCopy = {
  title: "Espacios del hotel",
  description: "Haz clic en cada imagen para verla en grande como fondo.",
};

export const galleryItemsCopy = [
  {
    id: 1,
    title: "Entrada & Cabalgatas",
    description: "Bienvenida campestre al atardecer con paseos a caballo.",
  },
  {
    id: 2,
    title: "Zona Húmeda & Jacuzzis",
    description: "Dos jacuzzis al aire libre rodeados de iluminación cálida.",
  },
  {
    id: 3,
    title: "Comedor Interior",
    description: "Ambiente acogedor con detalles artesanales y mesa familiar.",
  },
  {
    id: 4,
    title: "Salón Campestre",
    description: "Amplio comedor techado en madera abierto a la naturaleza.",
  },
  {
    id: 5,
    title: "Zona Social & Juegos",
    description: "Mesa de ping-pong, juegos y espacio para compartir.",
  },
  {
    id: 6,
    title: "Mirador & Paisaje",
    description: "Balcón panorámico en madera con vista a las montañas.",
  },
];
