const phone = "51953144286";

export function whatsapp(message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const siteConfig = {
  businessName: "Maestro Constructor",
  ownerName: "Dilber Tuesta",
  foundingYear: 2011,
  city: "Chachapoyas",
  region: "Amazonas",
  country: "Perú",
  geoRegion: "PE-AMA",
  phoneDisplay: "+51 953 144 286",
  phoneHref: `tel:+${phone}`,
  whatsappHref: whatsapp("Hola, Dilber. Quisiera conversar contigo sobre mi proyecto en Chachapoyas."),
  privacyEmail: null as string | null,

  siteName: "Dilber Tuesta | Construcción de viviendas en Chachapoyas",
  metaDescription: "Construcción de viviendas, remodelaciones, acabados y supervisión de obra en Chachapoyas, Amazonas. Conoce los proyectos de Dilber Tuesta y solicita una cotización.",
  ogImage: "/images/hero/residencia-oficial.png",
  navItems: [
    { label: "Servicios", href: "#servicios" },
    { label: "Obras", href: "#proyectos" },
    { label: "Sobre mí", href: "#el-maestro" },
    { label: "Proceso", href: "#proceso" },
    { label: "Contacto", href: "#contacto" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
