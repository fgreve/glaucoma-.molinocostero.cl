import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description: "Sobre Cannabis y Glaucoma, portal educativo del ecosistema Molino Costero.",
  alternates: { canonical: "https://glaucoma.molinocostero.cl/sobre-nosotros" },
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "Sobre Cannabis y Glaucoma",
  "url": "https://glaucoma.molinocostero.cl/sobre-nosotros",
  "description": "Sobre Cannabis y Glaucoma, parte del ecosistema Molino Costero.",
  "inLanguage": "es-CL",
  "isPartOf": { "@type": "WebSite", "name": "Cannabis y Glaucoma", "url": "https://glaucoma.molinocostero.cl" },
  "publisher": { "@type": "Organization", "name": "Molino Costero", "url": "https://molinocostero.cl" }
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }} />
      <h1 className="font-heading text-4xl font-bold text-text-primary mb-6">Sobre Cannabis y Glaucoma</h1>
      <p className="text-lg text-text-primary/80 leading-relaxed mb-4">
        Este sitio es parte del ecosistema de <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline text-primary">Molino Costero</a>,
        una asociacion de cultivo colectivo de cannabis medicinal sin fines de lucro constituida bajo la Ley 20.500
        en Santiago de Chile.
      </p>
      <p className="text-text-primary/80 leading-relaxed mb-4">
        Nuestro contenido es revisado editorialmente por el Comite Editorial de Molino Costero, un equipo
        interdisciplinario (medico, cientifico, farmaceutico y legal).
      </p>
      <p className="text-text-primary/80 leading-relaxed">
        Este portal es informativo y no reemplaza el consejo medico profesional. Consulta siempre a un especialista
        antes de iniciar cualquier tratamiento.
      </p>
    </main>
  );
}
