import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
// Carousel removed per request; keeping a single Actualité item
import Popover from "@/components/Popover";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <header className="hero">
        <div className="container">
          <Reveal>
            <h1>Construire l’avenir du marché congolais des assurances, en toute confiance</h1>
            <p>
              CIRMI – Congo Institut of Risk Management and Insurance
            </p>
          </Reveal>
        </div>
      </header>

      {/* About */}
      <section id="le-cabinet" className="container">
        <Reveal>
          <h2>Notre cabinet, Notre vision</h2>
          <p>
            CIRMI, cabinet de conseil indépendant implanté en RDC depuis 2023, accompagne les acteurs de l’assurance avec des solutions
            sur mesure, pragmatiques et accessibles, dans un cadre réglementaire en évolution. Notre équipe mêlant talents locaux et
            experts de la diaspora (France, Belgique, Canada) intervient en actuariat & risk management, conformité, data & innovation,
            et performance commerciale/expérience client pour accélérer un développement durable du marché.
          </p>
        </Reveal>
      </section>

      {/* Actualités (événements récents) */}
      <section id="actualites" className="container">
        <Reveal>
          <h2>ACTUALITÉS</h2>
        </Reveal>
        <div className="actualites-grid">
          {/* DRC Insurance Summit 2026 */}
          <div className="actu-card" role="article" tabIndex={0} aria-label="DRC Insurance Summit 2026">
            <div className="hover-image" aria-hidden="true">
              <Image
                src="/images/actualites/summit.png"
                alt="DRC Insurance Summit visuel"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                priority={false}
              />
            </div>
            <div className="content">
              <h4 style={{ marginTop: 0 }}>DRC INSURANCE SUMMIT 2026</h4>
              <p style={{ margin: 0, color: 'var(--color-muted)' }}>19 FÉVRIER 2026</p>
              <p style={{ marginTop: 8, fontWeight: 600 }}>REDYNAMISER LE MARCHÉ CONGOLAIS DES ASSURANCES</p>
              <ul className="actu-points" aria-label="Objectifs du summit">
                <li>Évaluer dix ans de libéralisation : acquis, limites, leçons.</li>
                <li>Définir des réformes et innovations pour un marché compétitif et crédible.</li>
                <li>Structurer le dialogue public–privé et la coopération internationale.</li>
                <li>Partager des retours d’expérience sur gouvernance, régulation, innovation.</li>
                <li>Rassurer les investisseurs : visibilité, stabilité, ambition.</li>
                <li>Alimenter les travaux de réforme du Code des assurances et dispositifs connexes.</li>
              </ul>
              <a href="#" className="btn" aria-label="Plus d'informations sur le DRC Insurance Summit 2026">En savoir plus</a>
            </div>
          </div>

          {/* Autres actualités à venir */}
        </div>
      </section>

      {/* Services */}
      <section id="expertises" className="services">
        <div className="container">
          <Reveal>
            <h2>NOTRE OFFRE DE SERVICE</h2>
          </Reveal>
          <div className="service-grid">
            <Reveal className="service-card">
              <h3>CONSEIL STRATÉGIQUE & GESTION DE PROJETS</h3>
              <ul>
                <li>Veille et analyses réglementaires</li>
                <li>Audit, refonte ou optimisation de processus</li>
                <li>Relations avec l’ARCA (demandes d’agrément, stratégie de développement, négociation…)</li>
                <li>Pilotage de projets</li>
                <li>Développement des nouveaux produits</li>
              </ul>
            </Reveal>
            <Reveal className="service-card">
              <h3>ASSISTANCE OPÉRATIONNELLE</h3>
              <p>
                Nous travaillerons en étroite collaboration avec les compagnies d’assurance afin de fournir une assistance technique de
                haute qualité afin de faire face aux défis liés au développement du marché congolais des assurances.
              </p>
              <p>
                Nous fournissons notre soutien technique en effectuant une assistance au sein des équipes métiers actuariat, finance,
                réglementaire et gestion, souscription et réassurance.
              </p>
            </Reveal>
            <Reveal className="service-card">
              <h3>FORMATION PROFESSIONNELLE</h3>
              <p>
                Nous offrons des formations adaptées, pertinentes et concrètes afin de satisfaire les exigences des compagnies d’assurance.
                Les programmes de formation abordent des sujets précis et visent un public diversifié.
              </p>
            </Reveal>
          </div>

          {/* Expertises détaillées */}
          <Reveal>
            <h2 id="expertises-details" style={{ marginTop: 24, scrollMarginTop: 120 }}>EXPERTISES</h2>
          </Reveal>
          <div className="service-grid">
            <Reveal className="service-card">
              <h3>Actuariat – Risk management</h3>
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
            </Reveal>

            <Reveal className="service-card">
              <h3>Réglementation et conformité</h3>
              <p>
                Nos consultants expérimentés en matière de conformité et de réglementation d’assurance vous soutiennent dans un contexte
                réglementaire en perpétuelle évolution.
              </p>
              <p>
                Notre équipe travaille également sur les thématiques suivantes : lutte contre le blanchiment d’argent et le financement du terrorisme,
                gestion des données personnelles, émergence des cyber‑risques, détection et lutte contre la fraude.
              </p>
              <p>
                Grâce à notre expertise en matière réglementaire et à notre connaissance pratique des métiers de la gestion des risques, nous sommes
                en mesure de vous apporter un soutien rigoureux et adapté à votre organisation dans ces domaines.
              </p>
            </Reveal>

            <Reveal className="service-card">
              <h3>Data, innovation et transformation IT</h3>
              <p>
                Nos consultants vous aident et vous accompagnent dans votre processus de transformation. Le marché congolais des assurances étant en
                plein développement, caractérisé par des mutations économiques, réglementaires et technologiques, les acteurs du secteur doivent amorcer
                des transformations dans le but de sécuriser leur stabilité et rentabilité.
              </p>
              <p>
                CIRMI dispose d’une expertise métier et d’une maîtrise des nouvelles technologies et de l’innovation afin d’aider les acteurs du marché
                congolais des assurances à mettre en valeur la donnée, à mener des transformations structurantes des processus et des systèmes
                d’information et à les rendre plus efficaces.
              </p>
            </Reveal>

            <Reveal className="service-card">
              <h3>Distribution, performance commerciale et expérience client</h3>
              <p>
                La question de la pénétration du marché congolais reste, d’après le rapport 2022 de l’état du marché des assurances en RDC, un sujet au cœur
                des préoccupations de l’ARCA et des différents acteurs. Malgré un potentiel théorique énorme, nous constatons une pénétration lente des
                compagnies d’assurance en RDC.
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="container">
        <Reveal>
          <h2>CE QUI FAIT NOTRE DIFFÉRENCE</h2>
        </Reveal>
  <div className="grid strengths-grid">
          <Reveal className="card">
            <p>
              Premier cabinet de conseil spécialisé en assurance en République démocratique du Congo, CIRMI se distingue par une équipe
              majoritairement congolaise, alliant expertise locale et compétences techniques en assurance, finance et droit.
            </p>
          </Reveal>
          <Reveal className="card">
            <p>
              Nos consultants interviennent sur l’ensemble de la chaîne de valeur de l’assurance, maîtrisant à la fois les produits,
              les processus commerciaux et la gestion des contrats.
            </p>
          </Reveal>
          <Reveal className="card">
            <p>
              Forts d’une équipe de 15 experts en gestion des risques, nous accompagnons nos clients dans leur transformation, en leur
              proposant des services sur mesure pour créer de la valeur et répondre aux enjeux spécifiques du marché congolais.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Strengths */}
      <section className="container">
        <Reveal>
          <h2>NOS FORCES</h2>
        </Reveal>
        <div className="grid">
          <Reveal className="card">
            <Popover
              trigger={<strong>Anticipation des besoins</strong>}
              align="left"
            >
              <p style={{ margin: 0 }}>
                Nous réfléchissons en amont sur les besoins du client pour ensuite proposer des services associés et établir un mode de
                travail adapté à la situation.
              </p>
            </Popover>
          </Reveal>
          <Reveal className="card">
            <Popover
              trigger={<strong>Réactivité et flexibilité</strong>}
              align="left"
            >
              <p style={{ margin: 0 }}>
                Nous disposons d’une équipe agile dans la prise des décisions et leur mise en œuvre.
              </p>
              <p style={{ marginTop: 8 }}>
                Nos différents consultants peuvent intervenir dans un délai relativement court afin d’apporter des solutions concrètes aux clients
                et peuvent s’adapter à différents mode de travail.
              </p>
            </Popover>
          </Reveal>
          <Reveal className="card">
            <Popover
              trigger={<strong>Culture de la proximité</strong>}
              align="left"
            >
              <p style={{ margin: 0 }}>
                Nous maintenons une communication transparente avec nos clients tout au long de la réalisation de nos missions.
              </p>
              <p style={{ marginTop: 8 }}>
                Nos consultants tiennent régulièrement de réunions avec nos clients pour apporter une meilleure visibilité sur le déroulement de leur mission.
              </p>
            </Popover>
          </Reveal>
        </div>
      </section>

      {/* Team (home) */}
      <section id="formations" className="container home-team">
        <Reveal>
          <div className="section-header team-header">
            <h2>Notre équipe</h2>
            <a href="/equipe" className="btn small" aria-label="Accéder à la page équipe complète">En savoir plus</a>
          </div>
        </Reveal>
        <div className="team-grid">
          {[
            { name: "Jocelyn KASUAMA", role: "Managing Partner - CIRMI", image: "/images/equipe/jocelyn.webp" },
            { name: "Elie ILUNGA", role: "Practice Leader - Actuariat & Risk management - CIRMI", image: "/images/equipe/Elie.webp" },
            { name: "Abdoulaye NDIAYE", role: "Senior Consultant - CIRMI", image: "/images/equipe/Abdoulaye.webp" },
            { name: "Fandril MBATA", role: "Senior Consultant - CIRMI", image: "/images/equipe/Fandril.webp" },
            { name: "Exousia PEMBELE", role: "Consultant - CIRMI", image: "/images/equipe/Exousia.webp" },
            { name: "Brendra MVUANDA", role: "Consultant - CIRMI", image: "/images/equipe/Brendra.webp" },
            { name: "Jonathan BOOTO", role: "Consultant - CIRMI", image: "/images/equipe/Jonathan.webp" },
            { name: "Casimire BOKOMBA", role: "Consultant - CIRMI", image: "/images/equipe/Casimire.webp" },
            { name: "Hermann PAKINZI", role: "Associé - Responsable de l’audit", image: "/images/equipe/herman.jpg" },
          ].map((m) => (
            <Reveal key={m.name} className="member">
              <div className="avatar">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 100vw"
                  priority={false}
                />
              </div>
              <h4>{m.name}</h4>
              <p>{m.role}</p>
            </Reveal>
          ))}
        </div>
      </section>


      {/* Contact anchor (+ footer) */}
      <div id="contact" />
      <Footer />
    </>
  );
}
