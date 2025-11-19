"use client";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";

export default function FormationsPage() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    adresse: "",
    email: "",
    telephone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Minimal front validation for required fields
    if (!form.nom || !form.adresse || !form.email) {
      alert("Merci de compléter les champs obligatoires (Nom, Adresse, E-mail).");
      return;
    }
    setSubmitted(true);
  }

  return (
    <>
    <main>
      <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <Reveal>
          <h1 style={{ color: "var(--color-primary)", marginTop: 0 }}>Formations</h1>
        </Reveal>

        {/* Formation grand public */}
        <section>
          <Reveal>
            <h2>Formation grand public</h2>
            <h3 style={{ marginTop: 8, marginBottom: 8 }}>Public concerné</h3>
            <ul>
              <li>à tout collaborateur de sociétés ou mutuelles d’assurance, généralistes ou spécialistes,</li>
              <li>aux collaborateurs d’agences générales d’assurance et/ou de cabinets de courtage ou de conseil ou de la banque,</li>
              <li>à toute personne souhaitant s’initier à la culture de l’assurance</li>
            </ul>

            <h3 style={{ marginTop: 16, marginBottom: 8 }}>Nos modalités pédagogiques</h3>
            <p>
              Afin de répondre au mieux à votre besoin, nous nous appuyons sur des modalités pédagogiques innovantes : présentiel,
              MOOC, classes virtuelles, e-learning.
            </p>
            <p>
              Nous proposons des formations pertinentes, adaptées et pragmatiques pour répondre aux besoins des compagnies d’assurance.
              Les programmes des formations répondent à des thématiques spécifiques et à destination d’un public varié. La formation
              grand public s’adresse à toute personne intéressée et remplissant les critères de participation fixés par l’équipe
              pédagogique.
            </p>
            <p>
              Pour répondre à vos problématiques de transformation des compétences, nous proposons des dispositions innovantes et
              performantes.
            </p>
          </Reveal>
        </section>

        {/* Raisons de nous faire confiance */}
        <section>
          <Reveal>
            <h2>Raisons de nous faire confiance</h2>
            <div className="grid">
              <div className="card">
                <h4 style={{ marginTop: 0 }}>Développement des compétences</h4>
                <p>
                  Grâce à des contenus pédagogiques innovants et des cas pratiques, nous vous accompagnons dans le développement de vos
                  compétences et vos connaissances.
                </p>
              </div>
              <div className="card">
                <h4 style={{ marginTop: 0 }}>Accompagnement pédagogique</h4>
                <p>
                  Profiter d’un soutien pédagogique de haute qualité tout au long de la formation.
                </p>
              </div>
              <div className="card">
                <h4 style={{ marginTop: 0 }}>Flexibilité</h4>
                <p>
                  Se former en étant en poste grâce aux différentes modalités de formation.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Dossier de candidature */}
        <section>
          <Reveal>
            <h2>Dossier de candidature</h2>
            <p>
              Nous vous remercions de l’intérêt que vous portez à CIRMI. Merci de compléter le formulaire suivant pour recevoir la
              brochure et le dossier de candidature par mail.
            </p>
          </Reveal>

          <Reveal>
            <form className="form" onSubmit={handleSubmit} noValidate>
              <fieldset className="form-grid">
                <legend className="sr-only">Informations personnelles</legend>
                <div className="field">
                  <label htmlFor="nom">Nom (obligatoire)</label>
                  <input id="nom" name="nom" value={form.nom} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="prenom">Prénom</label>
                  <input id="prenom" name="prenom" value={form.prenom} onChange={handleChange} />
                </div>
                <div className="field">
                  <label htmlFor="adresse">Adresse (obligatoire)</label>
                  <input id="adresse" name="adresse" value={form.adresse} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="email">E-mail (obligatoire)</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="telephone">Téléphone</label>
                  <input id="telephone" name="telephone" value={form.telephone} onChange={handleChange} />
                </div>
              </fieldset>
              <div style={{ display: "flex", gap: 12, marginTop: 12, alignItems: "center", flexWrap: "wrap" }}>
                <button type="submit" className="btn">Envoyer</button>
                {submitted && (
                  <span role="status" aria-live="polite" style={{ color: "#16a34a", fontWeight: 600 }}>
                    Merci, votre demande a été prise en compte.
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </section>

        {/* Separator before sur-mesure */}
        <hr style={{ margin: "56px 0", border: 0, borderTop: "2px solid var(--color-primary)" }} aria-hidden />

        {/* Formation sur mesure */}
        <section id="formation-sur-mesure">
          <Reveal>
            <h2>Formation sur mesure</h2>
            <div className="grid" style={{ alignItems: "start" }}>
              <div className="card">
                <p>
                  Pour répondre aux défis majeurs des entreprises, CIRMI propose des dispositifs d’accompagnement au développement des
                  compétences et à la transformation des pratiques professionnelles.
                </p>
                <p>
                  La formation sur mesure est réalisée à la demande des compagnies d’assurance, précédée par un travail de
                  co-construction des modules spécifiques. Ces formations peuvent être déclinées, en session privée dans les locaux mis à
                  disposition par CIRMI ou une session en intra dans vos locaux ou à distance.
                </p>
                <p>
                  Nous mettons à votre disposition des experts disposant d’un savoir‑faire et une expérience développée principalement en
                  France, Belgique et Canada.
                </p>
                <h4 style={{ margin: "8px 0 0 0" }}>Formation modulable et adaptable</h4>
                <p>Ensemble avec vos équipes, nous pouvons bâtir des formations sur mesure en 5 étapes :</p>
                <ul>
                  <li>Recueillir et analyser les besoins</li>
                  <li>Coconstruire la formation sur mesure et élaborer le programme pédagogique</li>
                  <li>Adapter les outils pédagogiques selon le besoin</li>
                  <li>Accompagner vos salariés durant la formation</li>
                  <li>Adapter les mécanismes d’évaluation à l’issue de la formation</li>
                </ul>
                <h4 style={{ margin: "8px 0 0 0" }}>Des formateurs experts dans leur métier</h4>
                <p>
                  Les formations organisées par CIRMI sont dispensées principalement par des professionnels. Ils occupent actuellement des
                  postes au sein des structures de grande envergure en France, Belgique et Canada et viennent partager leurs expériences,
                  leurs connaissances et leurs compétences.
                </p>
              </div>
              <div className="card">
                <img
                  src="https://images.squarespace-cdn.com/content/v1/66d587187ae7403926f62bc5/1725717226308-F10T5J1ZVVOOSXHME8KS/unsplash-image-4V1dC_eoCwg.jpg?format=2500w"
                  alt="Apprenants en formation sur mesure"
                  style={{ width: "100%", height: "auto", border: "1px solid #e5e7eb" }}
                />
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
    <Footer />
    </>
  );
}
