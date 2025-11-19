import Image from "next/image";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";

interface MemberProfile {
  name: string;
  displayName?: string; // for variants (ex: SAKU)
  role: string;
  image: string;
  items: string[];
  domain: string[];
}

const members: MemberProfile[] = [
  {
    name: "Jocelyn KASUAMA",
    displayName: "Jocelyn KASUAMA SAKU",
    role: "Associé Gérant - CIRMI",
    image: "/images/equipe/jocelyn.webp",
    items: [
      "Associé Gérant CIRMI, Kinshasa, République Démocratique du Congo",
      "Souscripteur Grands Risques / Programmes internationaux au sein de GROUPAMA COURTAGE, Paris, France",
      "Master II Manager de l’Assurance – École Supérieure d’Assurances, Paris, France",
      "Licence en Droit économique et social – Université Protestante au Congo, Kinshasa, RD Congo"
    ],
    domain: [
      "Droit des assurances",
      "Assurance des entreprises",
      "Responsabilité civile",
      "Gestion de risques",
      "Réglementation congolaise des assurances"
    ]
  },
  {
    name: "Elie ILUNGA",
    role: "Responsable – Gestion des risques et Actuariat - CIRMI",
    image: "/images/equipe/Elie.webp",
    items: [
      "Responsable Gestion des risques et Actuariat CIRMI, Kinshasa, République Démocratique du Congo",
      "Responsable de la gestion des risques au sein de MUTEX, Paris, France",
      "Master II Prospective, innovation et transformation des organisations – CNAM, Paris, France",
      "Diplômé de l’ENASS (CNAM) – Master II option Actuariat, Finance, Management et Banque"
    ],
    domain: [
      "Techniques actuarielles",
      "Gestion de risques",
      "Économétrie",
      "Gestion de projet",
      "Gouvernance des sociétés d’assurance"
    ]
  },
  {
    name: "Hermann PAKINZI",
    role: "Associé - Responsable de l’audit",
    image: "/images/equipe/herman.jpg",
    items: [
      "Associé CIRMI, Kinshasa, République Démocratique du Congo",
      "Conseiller spécialiste en assurance de dommages – Belairdirect Assurance, Montréal, Canada",
      "Master Science Finance appliquée – ESG UQAM, Montréal, Canada",
      "Licence en Sciences économiques et de gestion – Université Technologique Bel Campus, Kinshasa, RD Congo",
      "Certificat en Finance d’Entreprise – HEC Montréal, Montréal, Canada"
    ],
    domain: [
      "Gestion des risques",
      "Analyse financière",
      "Comptabilité",
      "Assurance de dommages"
    ]
  },
  {
    name: "Abdoulaye NDIAYE",
    role: "Consultant sénior - Gestion des risques et Actuariat",
    image: "/images/equipe/Abdoulaye.webp",
    items: [
      "Consultant sénior CIRMI, Kinshasa, République Démocratique du Congo",
      "Responsable de la fonction clé Actuarielle – CNP Assurances, Paris, France",
      "Double-Master : M2 Mathématiques pour l’assurance et la finance spécialité Actuariat & M2 Assurance et analyse financière – Institut du Risque et de l’Assurance du Mans (IRA), Le Mans, France"
    ],
    domain: [
      "Actuariat",
      "Modélisation mathématique",
      "Gestion des risques",
      "Analyse des données"
    ]
  },
  {
    name: "Fandril MBATA MAYELA",
    role: "Consultant sénior - Gestion des risques et Actuariat",
    image: "/images/equipe/Fandril.webp",
    items: [
      "Consultant sénior CIRMI, Kinshasa, République Démocratique du Congo",
      "Consultant Business Analyst IT SimCorp – SOCIETE GENERALE SECURITIES SERVICES, Paris, France",
      "MBA Finance and Risk Management – ESG, Paris, France",
      "Master Marchés Financiers et Gestion d'Actifs (CNAM), Paris, France"
    ],
    domain: [
      "Évaluation d’entreprise",
      "Étude de marché",
      "Gestion de risque",
      "Amélioration des process de gestion"
    ]
  },
  {
    name: "Brendra MVUANDA",
    role: "Consultante & Coordonnatrice des opérations - CIRMI",
    image: "/images/equipe/Brendra.webp",
    items: [
      "Chargée de réclamations – ABEILLE ASSURANCES, Paris, France",
      "Master II Droit des assurances et de la Responsabilité civile – Université Paris-Est Créteil, France",
      "Master II Droit des affaires – ESG, Paris, France"
    ],
    domain: [
      "Droit des assurances",
      "Assurance construction",
      "Gestion de sinistres et réclamations",
      "Protection des données personnelles"
    ]
  },
  {
    name: "Casimire BOKOMBA",
    role: "Consultant - Droit des assurances - CIRMI",
    image: "/images/equipe/Casimire.webp",
    items: [
      "Consultant CIRMI, Kinshasa, République Démocratique du Congo",
      "Chargé de projets souscription lignes spécialisées – AXA France, Paris, France",
      "Master II Droit de responsabilité et des assurances de dommage – Université de Rouen, France"
    ],
    domain: [
      "Rédaction de cahier des charges pour solutions numériques",
      "Rédaction des conditions générales contrats IARD",
      "Risques industriels",
      "Assurance construction"
    ]
  },
  {
    name: "Jonathan BOOTO",
    role: "Consultant - CIRMI",
    image: "/images/equipe/Jonathan.webp",
    items: [
      "Consultant CIRMI, Kinshasa, République Démocratique du Congo",
      "Chargé de clientèle – Assurance de personnes secteur public – WILLIS TOWERS WATSON, Paris, France",
      "Master II Management de l’Assurance – ENASS, Paris, France",
      "Master II Droit des assurances – Université de Montpellier, France"
    ],
    domain: [
      "Droit des assurances",
      "Protection sociale, santé et prévoyance",
      "Stratégie de développement commerciale",
      "Animation des réseaux commerciaux",
      "Appels d’offres publics"
    ]
  }
];

export default function EquipePage() {
  return (
    <>
    <section className="container" style={{ paddingTop: 64 }}>
      <Reveal>
        <h2>Notre Équipe</h2>
      </Reveal>
      <p style={{ maxWidth: 820 }}>
        Découvrez les profils détaillés de nos associés et consultants. Leur expertise diversifiée couvre l’ensemble de la chaîne de valeur
        de l’assurance et contribue à l’accélération d’un marché congolais solide, compétitif et durable.
      </p>
      <div className="team-grid" style={{ marginTop: 32 }}>
        {members.map((m) => (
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
            <h3 style={{ margin: "12px 0 4px", fontSize: 18 }}>{m.displayName ?? m.name}</h3>
            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>{m.role}</p>
            <ul style={{ margin: "0 0 12px", paddingLeft: 18, fontSize: 14, lineHeight: 1.4 }}>
              {m.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <p style={{ margin: "0 0 4px", fontWeight: 600 }}>Domaines d’intervention :</p>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.4 }}>
              {m.domain.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
    <Footer />
    </>
  );
}
