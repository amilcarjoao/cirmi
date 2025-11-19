"use client";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import Modal from "@/components/Modal";
import Footer from "@/components/Footer";

export default function LeCabinetPage() {
  const [openActuariat, setOpenActuariat] = useState(false);
  const [openData, setOpenData] = useState(false);
  const [openDistribution, setOpenDistribution] = useState(false);
  const [openFormation, setOpenFormation] = useState(false);
  const [openReglementation, setOpenReglementation] = useState(false);
  return (
    <>
    <main className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <Reveal>
        <h1 style={{ color: "var(--color-primary)", marginTop: 0 }}>Qui sommes nous?</h1>
      </Reveal>

      <section>
        <Reveal>
          <h2>NOTRE HISTOIRE & NOTRE AMBITION</h2>
          <p>
            Depuis octobre 2023, CIRMI s’est implantée en République démocratique du Congo avec l’ambition de proposer des solutions
            sur mesure au secteur des assurances. Portée par une collaboration entre experts de la diaspora congolaise en France,
            Belgique et Canada, l’entreprise met à profit des compétences locales et internationales pour répondre aux défis d’un
            marché en pleine croissance. Ses domaines clés sont l’actuariat et le risk management, la conformité réglementaire, la
            data et l’innovation, ainsi que la performance commerciale et l’expérience client.
          </p>
          <p>
            Grâce à une approche pragmatique alliant expertise métier, réglementaire et transformation, CIRMI propose des solutions
            innovantes et durables. Elle ambitionne également de créer la CIRMI Community, un réseau d’experts congolais et
            africains dédié à l’échange autour des enjeux du secteur de l’assurance.
          </p>
        </Reveal>
      </section>

      <section>
        <Reveal>
          <h2>NOTRE ANALYSE DE L’EVOLUTION DU MARCHE CONGOLAIS DES ASSURANCES</h2>
          <p><strong>Un marché en croissance, un marché en quête d’expertise et de formation</strong></p>
          <p>
            L’objectif de la libéralisation du secteur des assurances en République démocratique du Congo était de moderniser et de
            renforcer la réglementation afin d’assurer la solvabilité des compagnies d’assurance, de protéger les assurés et de
            favoriser la concurrence.
          </p>
          <p>
            Aujourd’hui, nous observons, en République démocratique du Congo, une croissance de plus de 32 % en 2022 du secteur des
            assurances. Toutefois, cette croissance du marché congolais des assurances ne met pas en évidence les nombreux défis
            auxquels font face les différents acteurs du secteur.
          </p>
          <p>
            Selon le rapport 2022 de l’état du marché des assurances en RDC, les enjeux suivants ont été identifiés :
          </p>
          <ul>
            <li>développer un cadre réglementaire solide et favoriser la croissance du secteur de l’assurance au niveau national ;</li>
            <li>vulgariser, sensibiliser et promouvoir l’éducation des assurances pour que les populations en comprennent l’importance et puissent accéder à des produits adaptés à leurs besoins ;</li>
            <li>faire respecter la mise en place des assurances obligatoires prescrites par le code des assurances ;</li>
            <li>pousser les sociétés d’assurances opérant sur le marché à investir dans le développement de produits d’assurance innovants et adaptés aux spécificités et besoins de la population congolaise.</li>
          </ul>
          <p>
            En plus des facteurs mentionnés précédemment, le domaine des assurances en RDC est confronté au défi de la formation
            professionnelle.
          </p>
          <p>
            Au regard de la complexité du métier de l’assurance et techniques en pleine évolution, les acteurs du secteur de l’assurance
            doivent veiller à l’actualisation des connaissances et des compétences de leurs salariés afin de maintenir un niveau de
            compétence adéquat correspondant à la fonction occupée et au marché concerné.
          </p>
        </Reveal>
      </section>

      <section>
        <Reveal>
          <h2>Nos solutions d’accompagnement</h2>
          <p>
            Spécialiste du conseil en assurance et de la formation des professionnels du secteur, notre cabinet vous accompagne dans la
            transformation de vos ambitions stratégiques en plans d’actions concrets.
          </p>
        </Reveal>
        <Reveal>
          <div className="btn-grid">
            {[ 
              "Actuariat - Risk Management +",
              "Data, innovation et transformation IT +",
              "Distribution, performance commerciale et expérience client +",
              "Réglementation et conformité +",
            ].map((label) => (
              label.startsWith("Actuariat") ? (
                <button key={label} type="button" className="btn" onClick={() => setOpenActuariat(true)}>
                  {label}
                </button>
              ) : label.startsWith("Data") ? (
                <button key={label} type="button" className="btn" onClick={() => setOpenData(true)}>
                  {label}
                </button>
              ) : label.startsWith("Distribution") ? (
                <button key={label} type="button" className="btn" onClick={() => setOpenDistribution(true)}>
                  {label}
                </button>
              ) : label.startsWith("Réglementation") ? (
                <button key={label} type="button" className="btn" onClick={() => setOpenReglementation(true)}>
                  {label}
                </button>
              ) : (
                <a key={label} href="#expertises" className="btn">{label}</a>
              )
            ))}
          </div>
        </Reveal>

        <Modal
          open={openDistribution}
          onClose={() => setOpenDistribution(false)}
          title="Distribution, performance commerciale et expérience client"
        >
          <div style={{ display: 'grid', gap: 12 }}>
            <p>
              La question de la pénétration du marché congolais reste, d’après le rapport 2022 de l’état du marché des assurances en RDC,
              un sujet au cœur des préoccupations de l’ARCA et des différents acteurs. Malgré un potentiel théorique énorme, nous
              constatons une pénétration lente des compagnies d’assurance en RDC.
            </p>
            <p><strong>Notre approche se résume aux points suivants :</strong></p>
            <ul>
              <li>Concevoir et tester de nouveaux modèles de distribution pour identifier les meilleures approches</li>
              <li>Optimiser le maillage des réseaux de vente</li>
              <li>Développer de nouveaux concepts de distribution</li>
              <li>Répartir les objectifs globaux par cible, service, offre, zone géographique</li>
              <li>Affecter des moyens utiles pour l’atteinte des objectifs commerciaux : communication, promotion, formation, gestion des temps forts</li>
              <li>Détecter les potentiels en acquisition et en développement de la valeur du parc</li>
            </ul>
          </div>
        </Modal>

        <Modal open={openActuariat} onClose={() => setOpenActuariat(false)} title="Actuariat – Risk Management">
          <div style={{ display: 'grid', gap: 12 }}>
            <div>
              <p>
                Notre équipe d’actuaires vous apporte son expertise acquise depuis de nombreuses années en France, en Belgique et au Canada.
                Nos actuaires vous accompagnent pour vos besoins d’assistance sur des projets techniques ou des livrables actuariels.
              </p>
              <p>
                Notre expertise actuarielle couvre les sujets suivants : tarification et conception de produits, modélisation et gestion des risques,
                veille technologique et optimisation de la rentabilité.
              </p>
              <p>
                Elle est également là pour vous accompagner dans la mise en œuvre des exigences et des normes prudentielles en vigueur ou futures.
              </p>
              <p>
                Tous nos consultants actuels travaillent actuellement au sein des compagnies d’assurance.
              </p>
            </div>
          </div>
        </Modal>

        <Modal open={openData} onClose={() => setOpenData(false)} title="Data, innovation et transformation IT">
          <div style={{ display: 'grid', gap: 12 }}>
            <p>
              Nos consultants vous aident et vous accompagnent dans votre processus de transformation. Le marché congolais des assurances
              étant en plein développement, caractérisé par des mutations économiques, réglementaires et technologiques, les acteurs du
              secteur doivent amorcer des transformations dans le but de sécuriser leur stabilité et rentabilité.
            </p>
            <p>
              CIRMI dispose d’une expertise métier, une maîtrise des nouvelles technologies, de l’innovation afin d’aider les acteurs du
              marché congolais des assurances à mettre en valeur la donnée, à mener des transformations structurantes des processus et des
              systèmes d’information et les rendre plus efficaces.
            </p>
          </div>
        </Modal>

        <Modal open={openFormation} onClose={() => setOpenFormation(false)} title="Formation sur mesure">
          <div style={{ display: 'grid', gap: 12 }}>
            <p>
              Pour répondre aux défis majeurs des entreprises, CIRMI propose des dispositifs d’accompagnement au développement des
              compétences et à la transformation des pratiques professionnelles.
            </p>
            <p>
              La formation sur mesure est réalisée à la demande des compagnies d’assurance, précédée par un travail de co-construction des
              modules spécifiques. Ces formations peuvent être déclinées en session privée dans les locaux mis à disposition par CIRMI, ou
              en session intra dans vos locaux, ou encore à distance.
            </p>
            <p>
              Nous mettons à votre disposition des experts disposant d’un savoir‑faire et d’une expérience développée principalement en
              France, Belgique et Canada.
            </p>
            <p><strong>Formation sur mesure, modulable et adaptable au regard des besoins du client</strong></p>
            <p>Ensemble avec vos équipes, nous pouvons bâtir des formations sur mesure en 5 étapes :</p>
            <ul>
              <li>Recueillir et analyser les besoins</li>
              <li>Coconstruire la formation sur mesure et élaborer le programme pédagogique</li>
              <li>Adapter les outils pédagogiques selon le besoin</li>
              <li>Accompagner vos salariés durant la formation</li>
              <li>Adapter les mécanismes d’évaluation à l’issue de la formation</li>
            </ul>
            <h4 style={{ margin: '8px 0 0 0' }}>Des formateurs experts dans leur métier</h4>
            <p>
              Les formations organisées par CIRMI sont dispensées principalement par des professionnels. Ils occupent actuellement des
              postes au sein de structures de grande envergure en France, Belgique et Canada et viennent partager leurs expériences, leurs
              connaissances et leurs compétences.
            </p>
          </div>
        </Modal>

        <Modal open={openReglementation} onClose={() => setOpenReglementation(false)} title="Réglementation et conformité">
          <div style={{ display: 'grid', gap: 12 }}>
            <p>
              Nos consultants expérimentés en matière de conformité et de réglementation d’assurance vous soutiennent dans un contexte
              réglementaire en perpétuelle évolution.
            </p>
            <p>Notre équipe travaille également sur les thématiques suivantes :</p>
            <ul>
              <li>Lutte contre le blanchiment d’argent et le financement du terrorisme</li>
              <li>Gestion des données personnelles</li>
              <li>Émergence des cyber‑risques</li>
              <li>Détection et lutte contre la fraude</li>
            </ul>
            <p>
              Grâce à notre expertise en matière réglementaire et à notre connaissance pratique des métiers de la gestion des risques,
              nous sommes en mesure de vous apporter un soutien rigoureux et adapté à votre organisation dans ces domaines.
            </p>
          </div>
        </Modal>
      </section>
    </main>
    <Footer />
    </>
  );
}
