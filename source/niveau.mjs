export const niveauApp = {
  slug: "niveau",
  name: "Niveau à bulle",
  platform: "Android",
  platformKey: "android",
  status: "preparing",
  statusLabel: { fr: "En cours d’examen sur Google Play", en: "Under review on Google Play" },
  storeUrl: "",
  storeLabel: { fr: "Google Play", en: "Google Play" },
  trailerUrl: {
    fr: "https://www.youtube.com/shorts/a1b1v-mUWKE",
    en: "https://www.youtube.com/shorts/qA50Bc3PL8U",
  },
  packageName: "fr.studio501.niveau",
  icon: "/assets/apps/niveau/icon.png",
  monogram: "Ni",
  screenshots: { fr: ["/assets/apps/niveau/fr.png"], en: ["/assets/apps/niveau/en.png"] },
  screenshotAspect: "portrait",
  accent: "mint",
  applicationCategory: "UtilitiesApplication",
  summary: {
    fr: "Vérifiez une surface avec un niveau à bulle et une lecture numérique hors ligne.",
    en: "Check a surface with an offline bubble level and digital reading.",
  },
  description: {
    fr: ["Posez le téléphone à plat ou sur sa tranche. Lisez la pente en degrés ou en pourcentage.", "Figez la lecture ou faites le zéro pour comparer deux surfaces. Aucune publicité."],
    en: ["Set the phone flat or on its edge. Read the slope in degrees or percent.", "Hold the reading or set a relative zero to compare surfaces. No ads."],
  },
  features: {
    fr: ["Mesure à plat ou sur la tranche", "Degrés et pourcentage", "Mesure figée et zéro relatif"],
    en: ["Flat and edge measurements", "Degrees and percent", "Reading hold and relative zero"],
  },
  privacyLead: {
    fr: "Les mesures sont calculées sur votre appareil, sans compte ni publicité.",
    en: "Measurements are calculated on your device, with no account or ads.",
  },
};

export const niveauPolicy = {
  lastUpdated: { fr: "21 décembre 2026", en: "December 21, 2026" },
  summary: niveauApp.privacyLead,
  sections: {
    fr: [
      { title: "Mesures", paragraphs: ["Studio501 édite Niveau à bulle pour Android. L’application utilise les capteurs de mouvement pour calculer l’inclinaison sur l’appareil. Studio501 ne reçoit pas les mesures."] },
      { title: "Préférences", paragraphs: ["Les réglages de son et d’unité restent sur l’appareil. Ils sont supprimés si vous effacez les données de l’application ou la désinstallez."] },
      { title: "Google Play", paragraphs: ["L’application utilise Google Play pour rechercher les mises à jour. Google traite les interactions avec sa boutique selon sa propre politique de confidentialité. La mesure fonctionne hors connexion."] },
    ],
    en: [
      { title: "Measurements", paragraphs: ["Studio501 publishes Bubble Level for Android. It uses motion sensors to calculate tilt on the device. Studio501 does not receive measurement data."] },
      { title: "Preferences", paragraphs: ["Sound and unit settings stay on the device. Clear the app data or uninstall it to remove these settings."] },
      { title: "Google Play", paragraphs: ["The app uses Google Play to check for updates. Google handles interactions with its store under its own privacy policy. Measurements work offline."] },
    ],
  },
};

