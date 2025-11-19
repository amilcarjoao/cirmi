import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";

export const metadata = { title: "Publications | CIRMI" };

export default function PublicationsPage() {
  return (
    <main className="container" style={{ paddingTop: 48, paddingBottom: 64 }}>
      <Reveal>
        <h1 style={{ marginTop: 0 }}>Publications</h1>
      </Reveal>
      <Reveal>
        <p style={{ maxWidth: 840 }}>
          Découvrez prochainement nos analyses, notes techniques et points de vue sur l'actuariat, la réglementation, la data et la
          performance commerciale du marché congolais des assurances. Cette page rassemblera également des synthèses d'événements et des cas pratiques.
        </p>
      </Reveal>

      <section style={{ marginTop: 40 }}>
        <Reveal>
          <h2>À venir</h2>
        </Reveal>
        <div className="grid" style={{ marginTop: 16 }}>
          {[1,2,3].map(i => (
            <Reveal key={i} className="card">
              <h3 style={{ marginTop: 0 }}>Titre publication #{i}</h3>
              <p style={{ margin: 0 }}>Résumé bref (place‑holder). Mise en ligne prochainement.</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
