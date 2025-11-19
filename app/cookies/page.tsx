export default function CookiesPrefs() {
  return (
    <main
      className="container"
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        paddingTop: 48,
        paddingBottom: 64,
        gap: 16,
      }}
    >
      <h1 style={{ margin: 0 }}>Préférences en matière de cookies</h1>
      <p style={{ maxWidth: 640, margin: 0, fontSize: 16 }}>
        Cette page sera bientôt disponible. Nous finalisons actuellement l&apos;interface qui vous permettra
        de gérer vos préférences de cookies (fonctionnels, statistiques et marketing) en toute transparence.
      </p>
      <p style={{ maxWidth: 640, margin: 0, fontSize: 14, color: "var(--color-muted)" }}>
        Revenez prochainement pour personnaliser vos choix. En attendant, seuls les cookies strictement nécessaires au
        fonctionnement du site sont utilisés.
      </p>
    </main>
  );
}
