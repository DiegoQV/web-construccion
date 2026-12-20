import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Preview } from "../Preview";

const instrument = localFont({
  src: [
    { path: "../fonts/instrument-serif-latin-400-normal.woff2", style: "normal" },
    { path: "../fonts/instrument-serif-latin-400-italic.woff2", style: "italic" },
  ],
  variable: "--instrument",
  display: "swap",
});

export const metadata = { robots: { index: false, follow: false } };
export const dynamicParams = false;

export function generateStaticParams() {
  return ["horizonte", "materia", "oficio"].map(concepto => ({ concepto }));
}

export default async function Page({ params }: { params: Promise<{ concepto: string }> }) {
  const { concepto } = await params;
  if (concepto !== "horizonte" && concepto !== "materia" && concepto !== "oficio") notFound();
  return <div className={instrument.variable}><Preview key={concepto} variant={concepto} /></div>;
}
