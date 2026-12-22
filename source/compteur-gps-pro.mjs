export const gpsApp = {
  slug: "compteur-gps-pro",
  name: "Compteur GPS Pro",
  platform: "Android",
  platformKey: "android",
  status: "preparing",
  statusLabel: { fr: "Publication en préparation", en: "Preparing for release" },
  storeUrl: "",
  storeLabel: { fr: "Google Play", en: "Google Play" },
  packageName: "com.studio501.compteurgpspro",
  icon: "/assets/apps/compteur-gps-pro/icon.png",
  monogram: "GPS",
  screenshots: {
    fr: ["/assets/apps/compteur-gps-pro/fr-01-cadran.png", "/assets/apps/compteur-gps-pro/fr-02-numerique.png", "/assets/apps/compteur-gps-pro/fr-03-historique.png"],
    en: ["/assets/apps/compteur-gps-pro/en-01-cadran.png", "/assets/apps/compteur-gps-pro/en-02-numerique.png", "/assets/apps/compteur-gps-pro/en-03-historique.png"],
  },
  trailerUrl: { fr: "https://www.youtube.com/watch?v=jiR7o1yi230", en: "https://www.youtube.com/watch?v=_GdNMhHLcXQ" },
  trailerLabel: { fr: "Voir la démo", en: "Watch the demo" },
  screenshotAspect: "portrait",
  accent: "coral",
  applicationCategory: "UtilitiesApplication",
  summary: {
    fr: "Affichez votre vitesse GPS, la distance et les statistiques de votre trajet sur Android.",
    en: "See your GPS speed, distance and trip statistics on Android.",
  },
  description: {
    fr: ["Affichez votre vitesse en km/h ou mph sur un cadran ou en grands chiffres. Consultez la distance, la durée GPS, la moyenne et le maximum. Les captures montrent un trajet simulé.", "La mesure fonctionne hors connexion, sans compte ni publicité. La réception satellite et le matériel influencent la qualité des mesures.", "Achat unique à 0,49 € TTC en France."],
    en: ["See your speed in km/h or mph on a dial or a large numeric display. Check distance, GPS duration, average and maximum speed. Screenshots show a simulated trip.", "Measurement works offline with no account or ads. Satellite reception and your device affect measurement quality.", "One-time purchase. €0.49 including VAT in France."],
  },
  features: {
    fr: ["Cadran ou grands chiffres", "Signal GPS et statistiques du trajet", "Historique local sans coordonnées"],
    en: ["Dial or large numeric display", "GPS signal and trip statistics", "Local history without coordinates"],
  },
  privacyLead: {
    fr: "Votre position est traitée sur votre appareil uniquement pendant une mesure au premier plan.",
    en: "Your location is processed on your device only during foreground measurement.",
  },
};

export const gpsPolicy = {
  summary: gpsApp.privacyLead,
  lastUpdated: { fr: "22 décembre 2026", en: "December 22, 2026" },
  sections: {
    fr: [
      { title: "Localisation et mesure", paragraphs: ["Compteur GPS Pro utilise la localisation précise pour calculer la vitesse et la distance pendant une mesure active au premier plan. La localisation est traitée sur votre appareil. Studio 501 ne reçoit ni les positions ni les mesures. L’application ne demande pas la localisation en arrière-plan. Vous pouvez retirer l’autorisation dans les paramètres Android."] },
      { title: "Historique local", paragraphs: ["L’historique conserve jusqu’à 30 résumés de trajet sur l’appareil, sans coordonnées ni carte du parcours. Les résumés contiennent des statistiques de durée, de distance et de vitesse. Vous pouvez effacer l’historique dans l’application ou supprimer les données depuis les paramètres Android."] },
      { title: "Google Play", paragraphs: ["L’application fonctionne sans compte, sans publicité et sans service analytique. Les mesures fonctionnent hors connexion. Google Play peut vérifier et livrer les mises à jour selon sa propre politique."] },
    ],
    en: [
      { title: "Location and measurement", paragraphs: ["GPS Speedometer Pro uses precise location to calculate speed and distance during active foreground measurement. Location is processed on your device. Studio 501 receives neither locations nor measurements. The app does not request background location. You can revoke permission in Android settings."] },
      { title: "Local history", paragraphs: ["History keeps up to 30 trip summaries on your device, without coordinates or a route map. Summaries contain duration, distance and speed statistics. Clear history in the app or clear data in Android settings."] },
      { title: "Google Play", paragraphs: ["The app has no user account, advertising or analytics service. Measurement works offline. Google Play may check and deliver updates under its own policy."] },
    ],
  },
};
