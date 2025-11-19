CI RMI – Site Next.js (début)

Prérequis
- Node.js 18+ (LTS recommandé). Vérifier avec: `node -v`

Démarrer en local (Windows PowerShell)
```
npm install
npm run dev
```
Puis ouvrez http://localhost:3000

Structure
- `app/` – Routes (App Router) et pages
	- `app/page.tsx` – Page d’accueil avec sections demandées (Hero, Le cabinet, Expertises, Formations, Actualités, Publications, Contact)
	- `app/mentions-legales` – Page Mentions légales (placeholder)
	- `app/politique-de-confidentialite` – Page Politique de confidentialité (placeholder)
	- `app/cookies` – Préférences cookies (placeholder)
- `components/` – Composants UI
	- `NavBar.tsx` – Navbar sticky avec ancres
	- `Footer.tsx` – Pied de page constant
	- `Reveal.tsx` – Animation légère au scroll (fade + slide, sans zoom)
- `app/globals.css` – Styles globaux et thème

Thème
- Couleurs: primaire `#002E6D`, texte sombre, fond blanc
- Style carré (border-radius: 0) partout, sauf avatars équipe (ronds)
- Animations légères lors de l’apparition au scroll (IntersectionObserver)

Contenu
- Modifiez le texte directement dans `app/page.tsx`
- Liens de la navbar pointent vers des sections: `#le-cabinet`, `#expertises`, `#formations`, `#actualites`, `#publications`, `#contact`

Étapes suivantes
- Ajouter logo et visuels dans `public/` puis remplacer les placeholders (classe `.avatar`)
- Intégrer un véritable gestionnaire de cookies si nécessaire
- Créer les pages de contenu pour Mentions légales et Politique de confidentialité
- Plus tard: connexion à MySQL via les Route Handlers (`app/api/*`) si besoin
