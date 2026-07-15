export default function HomePage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <section className="mb-12">
        <p className="text-sm text-primary uppercase tracking-wide mb-4 font-semibold">Ecosistema Molino Costero</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6 leading-tight">
          Cannabis y Glaucoma
        </h1>
        <p className="text-lg text-text-primary/80 leading-relaxed">
          Glaucoma es una condicion en la que el uso de cannabinoides (CBD, THC en dosis controladas) se estudia como coadyuvante para modular sintomas via el sistema endocannabinoide. La evidencia es emergente y varia por sindrome; se usa siempre bajo supervision medica especializada, no como reemplazo de tratamientos aprobados. Este portal reune la ciencia disponible, guias de dosificacion y consideraciones de seguridad para pacientes chilenos.
        </p>
      </section>

      <section className="mb-12">
        <div className="bg-primary/5 border-l-4 border-primary rounded-r-xl p-6">
          <p className="text-sm font-semibold text-text-primary mb-3">En resumen:</p>
          <ul className="text-sm text-text-primary/80 space-y-2 list-disc pl-5">
            <li>Sistema endocannabinoide participa en la modulacion de la condicion (NASEM 2017).</li>
            <li>CBD tipicamente 5-25 mg/dia; THC en microdosis 2.5-5 mg si aplica.</li>
            <li>Evidencia clinica: revision NASEM 2017 y estudios especificos por sindrome.</li>
            <li>Efectos adversos frecuentes: somnolencia, boca seca, cambios de apetito.</li>
            <li>Interacciones: CBD inhibe CYP3A4 y CYP2C9; vigilar warfarina, clobazam.</li>
            <li>Uso siempre bajo supervision del especialista tratante.</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-4">
          &iquest;Que encontraras en este portal?
        </h2>
        <p className="text-base text-text-primary/80 leading-relaxed mb-4">
          Guias basadas en evidencia, respuestas concretas a preguntas frecuentes y consideraciones practicas
          adaptadas al contexto chileno y latinoamericano. Actualizamos el contenido regularmente con la mejor
          informacion disponible.
        </p>
        <p className="text-base text-text-primary/80 leading-relaxed">
          Este portal es parte del ecosistema de <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">Molino Costero</a>, asociacion de cultivo colectivo con estandares GPP y trazabilidad seed-to-patient.
        </p>
      </section>

      <footer className="border-t border-primary/10 pt-8 mt-16 text-sm text-text-primary/60">
        <p>Contenido revisado por el Comite Editorial Molino Costero &middot; Ultima actualizacion: 2026-07-14</p>
        <p className="mt-2">
          <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">molinocostero.cl</a>
           &middot; 
          <a href="/faq" className="underline hover:text-primary">FAQ</a>
           &middot; 
          <a href="/sobre-nosotros" className="underline hover:text-primary">Sobre nosotros</a>
        </p>
      </footer>
    </main>
  );
}
