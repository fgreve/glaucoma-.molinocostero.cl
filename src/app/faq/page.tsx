import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Preguntas frecuentes sobre Cannabis y Glaucoma.",
  alternates: { canonical: "https://glaucoma.molinocostero.cl/faq" },
};

const faqs = [
  { q: "Es legal el cannabis medicinal en Chile?", a: "Si, con receta magistral o retenida emitida por un medico. Los pacientes acceden a traves de asociaciones bajo Ley 20.500 (como Molino Costero), farmacias magistrales o autocultivo con autorizacion." },
  { q: "Necesito receta medica?", a: "Si, para acceder a cannabis medicinal en Chile se requiere receta magistral o retenida de un medico con conocimiento en la materia." },
  { q: "El contenido de este portal reemplaza el consejo medico?", a: "No. Todo el contenido es informativo y no reemplaza la evaluacion, diagnostico ni tratamiento por un profesional de la salud." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a },
  })),
};

export default function FAQPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <h1 className="font-heading text-4xl font-bold text-text-primary mb-8">Preguntas frecuentes</h1>
      <div className="space-y-6">
        {faqs.map((f) => (
          <div key={f.q}>
            <h2 className="font-heading text-lg font-semibold text-primary mb-2">{f.q}</h2>
            <p className="text-text-primary/80 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
