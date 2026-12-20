import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { projects } from "@/data/projects";
import { services, serviceMessage } from "@/data/services";
import { whatsapp } from "@/data/site-config";
import styles from "../../detail.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(s => ({ slug: s.id }));
}

function findService(slug: string) {
  return services.find(s => s.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  const title = service.title + " en Chachapoyas";
  const url = "/servicios/" + service.id;
  const meta = { title, description: service.intro, images: [{ url: service.image, alt: service.alt }] };
  return { title, description: service.intro, alternates: { canonical: url, languages: { "es-PE": url } },
    openGraph: { ...meta, url }, twitter: { ...meta, card: "summary_large_image" as const } };
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  return (
    <>
      <Navbar homePath="/" />
      <main id="main-content" className={`wrap ${styles.page}`}>
        <Link className={styles.back} href="/#servicios"><ArrowLeft size={17}/> Volver a servicios</Link>
        <article className={styles.grid}>
          <div className={styles.photo}>
            <Image src={service.image} alt={service.alt} width={1200} height={1000} sizes="(max-width:820px) 90vw, 52vw" preload />
          </div>
          <div>
            <p className="eyebrow">Chachapoyas · Amazonas</p>
            <h1 className="section-title">{service.title}</h1>
            <p>{service.intro}</p>
            <h2>Alcance del trabajo</h2>
            <ul>{service.scope.map(item => <li key={item}>{item}</li>)}</ul>
            <h2>Para empezar</h2>
            <p>{service.preparation}</p>
            <a href={whatsapp(serviceMessage(service.title))} target="_blank" rel="noopener noreferrer" className="main-action">Cotizar por WhatsApp <ArrowUpRight size={18}/></a>
          </div>
        </article>
        <nav aria-label="Obras relacionadas" className={styles.links}>
          {projects.filter(p => service.projects.includes(p.id)).map(p => (
            <Link key={p.id} href={`/obras/${p.id}`} className="text-action">{p.title} <ArrowUpRight size={17}/></Link>
          ))}
        </nav>
      </main>
      <Footer homePath="/" />
    </>
  );
}
