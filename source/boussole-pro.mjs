export const boussoleApp = {
  slug: "boussole-pro",
  name: "Boussole Pro",
  platform: "Android",
  platformKey: "android",
  status: "published",
  statusLabel: { fr: "Disponible sur Google Play", en: "Available on Google Play" },
  storeUrl: "https://play.google.com/store/apps/details?id=com.studio501.boussolepro",
  storeLabel: { fr: "Google Play", en: "Google Play" },
  packageName: "com.studio501.boussolepro",
  icon: "/assets/apps/boussole-pro/icon.png",
  monogram: "Bp",
  screenshots: {
    fr: ["/assets/apps/boussole-pro/fr-day.png", "/assets/apps/boussole-pro/fr-night.png"],
    en: ["/assets/apps/boussole-pro/en-day.png", "/assets/apps/boussole-pro/en-night.png"],
  },
  trailerUrl: { fr: "https://www.youtube.com/watch?v=Be4NrE_mBvE", en: "https://www.youtube.com/watch?v=LO4nwzj2A4Y" },
  trailerLabel: { fr: "Voir la démo en français", en: "Watch the English demo" },
  screenshotAspect: "portrait",
  accent: "coral",
  applicationCategory: "UtilitiesApplication",
  summary: {
    fr: "Lisez votre cap magnétique et fixez une direction à suivre sur Android.",
    en: "Read your magnetic heading and lock a direction to follow on Android.",
  },
  description: {
    fr: ["Le cadran affiche le nord magnétique, le cap en degrés et une indication de fiabilité. Fixez le cap pour retrouver votre direction.", "La mesure fonctionne hors connexion, sans localisation, compte ni publicité. Un magnétomètre et un accéléromètre sont nécessaires.", "Achat unique à 0,49 € TTC en France."],
    en: ["The dial displays magnetic north, your heading in degrees and an accuracy indicator. Lock your current heading to follow your direction.", "The compass works offline without location access, an account or ads. It requires a magnetometer and an accelerometer.", "One-time purchase for €0.49 incl. VAT in France."],
  },
  features: {
    fr: ["Cap magnétique de 0 à 360°", "Verrouillage du cap", "Aide à la calibration"],
    en: ["Magnetic heading from 0 to 360°", "Heading lock", "Calibration guidance"],
  },
  privacyLead: {
    fr: "Les mesures restent en mémoire sur votre appareil pendant l’utilisation.",
    en: "Readings stay in memory on your device while you use the app.",
  },
};

export const boussolePolicy = {
  lastUpdated: { fr: "22 décembre 2026", en: "December 22, 2026" },
  summary: boussoleApp.privacyLead,
  sections: {
    fr: [
      { title: "Capteurs et mesures", paragraphs: ["Studio501 édite Boussole Pro pour Android. L’application lit le magnétomètre et l’accéléromètre pour calculer le cap magnétique. Les mesures et le cap fixé restent en mémoire sur votre appareil. Ils ne sont ni enregistrés dans un historique ni transmis à Studio501. Vous pouvez libérer le cap dans l’application. La fermeture du processus efface le repère actif."] },
      { title: "Données personnelles", paragraphs: ["L’application n’accède pas à votre position et ne demande aucun compte. Studio501 ne collecte ni ne partage de données personnelles à travers cette application. Elle ne contient ni publicité, ni traceur publicitaire, ni outil d’analyse d’audience."] },
      { title: "Google Play", paragraphs: ["La mesure fonctionne hors connexion. Sur une installation Google Play, Google gère le paiement et les mises à jour selon sa propre politique de confidentialité."] },
    ],
    en: [
      { title: "Sensors and readings", paragraphs: ["Studio501 publishes Compass Pro for Android. The app reads the magnetometer and accelerometer to calculate magnetic heading. Readings and the locked heading stay in memory on your device. They are never saved to a history or sent to Studio501. You can release a locked heading in the app. Closing the app process clears the active heading marker."] },
      { title: "Personal data", paragraphs: ["The app does not access your location or require an account. Studio501 does not collect or share personal data through the app. It has no ads, ad trackers or analytics."] },
      { title: "Google Play", paragraphs: ["Measurements work offline. For a Google Play installation, Google handles purchases and updates under its own privacy policy."] },
    ],
  },
};
