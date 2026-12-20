"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { siteConfig, whatsapp } from "@/data/site-config";
import { services } from "@/data/services";
import styles from "./CTAFinal.module.css";

export function CTAFinal() {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const validArea = !area || (/^\d{1,7}([.,]\d{1,2})?$/.test(area) && Number(area.replace(",", ".")) > 0);
  const message = [
    "Hola, Dilber. Quisiera una cotización para " + (service ? service.toLowerCase() : "mi proyecto") + ".",
    location.trim() && `La obra está en ${location.trim()}.`,
    validArea && area && `El área aproximada es de ${area} m².`,
    "¿Podemos conversar?",
  ].filter(Boolean).join(" ");

  return (
    <section id="contacto" aria-labelledby="contact-title" className={`wrap ${styles.contact}`}>
      <div>
        <p className="eyebrow">Contacto directo</p>
        <h2 className="section-title" id="contact-title">Hablemos de tu proyecto.</h2>
        <p>Prepara tu consulta con los datos que tengas. Todos los campos son opcionales. Puedes adjuntar fotos o planos en WhatsApp.</p>
        <a href={siteConfig.phoneHref} className="text-action"><Phone size={16}/> {siteConfig.phoneDisplay}</a>
      </div>
      <div className={styles.fields}>
        <label>Tipo de trabajo
          <select value={service} onChange={e => setService(e.target.value)}>
            <option value="">Aún por definir</option>
            {services.map(item => <option key={item.id}>{item.title}</option>)}
          </select>
        </label>
        <label>Ciudad o distrito
          <input placeholder={siteConfig.city} value={location} maxLength={80} onChange={e => setLocation(e.target.value)}/>
        </label>
        <label>Área aproximada (m²)
          <input inputMode="decimal" placeholder="Ej. 120" maxLength={10} value={area} aria-invalid={!validArea}
            aria-describedby={validArea ? undefined : "area-error"} onChange={e => setArea(e.target.value.trim())}/>
        </label>
        {!validArea && <p role="alert" id="area-error">Usa un número mayor que cero con hasta dos decimales o deja el área en blanco.</p>}
        <div className={styles.preview}>
          <strong>Tu mensaje</strong>
          <p>{message}</p>
        </div>
        <a className="main-action" href={validArea ? whatsapp(message) : undefined} aria-disabled={!validArea}
          target="_blank" rel="noopener noreferrer">Abrir WhatsApp <ArrowUpRight size={17}/></a>
        <small>Tú decides si envías el mensaje. <Link href="/privacidad">Privacidad</Link></small>
      </div>
    </section>
  );
}
