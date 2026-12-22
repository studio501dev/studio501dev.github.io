export const luxmetreApp = {
  slug: "luxmetre-pro",
  name: "Luxmètre Pro",
  platform: "Android",
  platformKey: "android",
  status: "published",
  statusLabel: { fr: "Disponible sur Google Play", en: "Available on Google Play" },
  storeUrl: "https://play.google.com/store/apps/details?id=com.studio501.luxmetrepro",
  storeLabel: { fr: "Google Play", en: "Google Play" },
  packageName: "com.studio501.luxmetrepro",
  icon: "/assets/apps/luxmetre-pro/icon.png",
  monogram: "Lx",
  screenshots: { fr: ["/assets/apps/luxmetre-pro/fr.png", "/assets/apps/luxmetre-pro/fr-dark.png"], en: ["/assets/apps/luxmetre-pro/en.png", "/assets/apps/luxmetre-pro/en-dark.png"] },
  trailerUrl: { fr: "https://www.youtube.com/watch?v=l12Vwz5gv44", en: "https://www.youtube.com/watch?v=vbJ9p8K9gMU" },
  trailerLabel: { fr: "Voir la démo en français", en: "Watch the English demo" },
  screenshotAspect: "portrait",
  accent: "mint",
  applicationCategory: "UtilitiesApplication",
  summary: {
    fr: "Mesurez l’éclairage ambiant en lux avec le capteur de votre téléphone Android.",
    en: "Measure ambient light in lux using your Android phone’s light sensor.",
  },
  description: {
    fr: ["Lisez la mesure en direct, mettez-la en pause et retrouvez vos sessions sur votre appareil.", "Les mesures sont indicatives et leur plage dépend du capteur du téléphone. Fonctionne hors ligne, sans compte ni publicité.", "Achat unique à 0,49 € TTC en France."],
    en: ["Read live measurements, pause when needed and revisit sessions on your device.", "Readings are indicative and range depends on your phone’s sensor. Works offline, with no account or ads.", "One-time purchase for €0.49 incl. VAT in France."],
  },
  features: {
    fr: ["Affichage en lux", "Courbe et statistiques", "Historique local et étalonnage"],
    en: ["Lux readings", "Live chart and statistics", "Local history and calibration"],
  },
  privacyLead: {
    fr: "Les mesures, sessions et préférences restent sur votre appareil.",
    en: "Measurements, sessions and preferences stay on your device.",
  },
};
export const luxmetrePolicy = {
  lastUpdated: { fr: "21 décembre 2026", en: "December 21, 2026" },
  summary: luxmetreApp.privacyLead,
  sections: {
    fr: [
      { title: "Capteur et mesures", paragraphs: ["Studio501 édite Luxmètre Pro pour Android. L’application lit le capteur de lumière ambiante pour calculer des mesures et des statistiques sur l’appareil. Studio501 ne reçoit pas les mesures."] },
      { title: "Historique et préférences", paragraphs: ["Les sessions, le coefficient d’étalonnage et les préférences restent dans l’espace privé de l’application. Le menu Historique permet d’effacer les sessions archivées. Effacer les données de l’application ou la désinstaller efface aussi les préférences et la session en cours."] },
      { title: "Google Play", paragraphs: ["La mesure fonctionne hors connexion, sans compte, publicité ni outil d’analyse d’audience. Sur une installation Google Play, Google gère le paiement et la recherche de mises à jour selon sa propre politique de confidentialité."] },
    ],
    en: [
      { title: "Sensor and readings", paragraphs: ["Studio501 publishes Lux Meter Pro for Android. The app reads the ambient light sensor to calculate measurements and statistics on the device. Studio501 does not receive measurement data."] },
      { title: "History and preferences", paragraphs: ["Sessions, calibration and preferences stay in private app storage. Clear archived sessions in History. Clearing app data or uninstalling also removes preferences and the current session."] },
      { title: "Google Play", paragraphs: ["Measurements work offline with no account, ads or analytics. For a Google Play installation, Google handles purchases and update checks under its own privacy policy."] },
    ],
  },
};
