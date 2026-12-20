import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Comparison } from "@/components/sections/Gallery/Comparison";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { whatsapp } from "@/data/site-config";
import styles from "../../detail.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.id }));
}

function findProject(slug: string) {
  return projects.find(p => p.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = findProject((await params).slug);
  const title = project.title + " en Chachapoyas";
  const url = "/obras/" + project.id;
  const meta = { title, description: project.description, images: [{ url: project.image.src, alt: project.image.alt }] };
  return { title, description: project.description, alternates: { canonical: url, languages: { "es-PE": url } },
    openGraph: { ...meta, url }, twitter: { ...meta, card: "summary_large_image" as const } };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  const current = projects.indexOf(project);
  const next = projects[(current + 1) % projects.length];
  const previous = projects[(current + projects.length - 1) % projects.length];
  const service = services.find(s => s.projects.includes(project.id));
  const image = project.image;
  const contact = whatsapp(`Hola, Dilber. Vi la obra «${project.title}» de ${project.year} en Chachapoyas. Quisiera cotizar un trabajo similar.`);

  return (
    <>
      <Navbar homePath="/" />
      <main id="main-content" className={`wrap ${styles.page}`}>
        <Link className={styles.back} href="/#proyectos"><ArrowLeft size={17}/> Volver a las obras</Link>
        <article className={styles.grid}>
          {project.before ? <div>
            <div className={styles.compare}><Comparison before={project.before} after={image} /></div>
            <a className="text-action" href={image.src} target="_blank" rel="noopener noreferrer">Ampliar resultado <Expand size={16} /></a>
          </div> : <a href={image.src} target="_blank" rel="noopener noreferrer" className={styles.photo} aria-label="Ampliar fotografía en otra pestaña">
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width:820px) 90vw, 52vw" preload />
            <span><Expand size={18} /></span>
          </a>}
          <div>
            <p className="eyebrow">{project.category} · {project.year}</p>
            <h1 className="section-title">{project.title}</h1>
            <p>{project.location}</p>
            <h2>{project.highlight}</h2>
            <p>{project.description}</p>
            <a href={contact} target="_blank" rel="noopener noreferrer" className="main-action">Cotizar una obra similar <ArrowUpRight size={18}/></a>
          </div>
        </article>
        <nav aria-label="Explorar obras y servicios" className={styles.links}>
          <Link className="text-action" href={`/obras/${previous.id}`}><ArrowLeft size={18}/> Obra anterior</Link>
          {service && <Link className="text-action" href={`/servicios/${service.id}`}>{service.title}<ArrowUpRight size={18}/></Link>}
          <Link className="text-action" href={`/obras/${next.id}`}>Obra siguiente <ArrowRight size={18}/></Link>
        </nav>
      </main>
      <Footer homePath="/" />
    </>
  );
}
