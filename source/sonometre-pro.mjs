export const sonometreApp = {
  slug: "sonometre-pro",
  name: "Sonomètre Pro",
  platform: "Android",
  platformKey: "android",
  status: "published",
  statusLabel: { fr: "Disponible sur Google Play", en: "Available on Google Play" },
  storeUrl: "https://play.google.com/store/apps/details?id=com.studio501.sonometrepro",
  storeLabel: { fr: "Google Play", en: "Google Play" },
  packageName: "com.studio501.sonometrepro",
  icon: "/assets/apps/sonometre-pro/icon.png",
  monogram: "Sp",
  screenshots: {
    fr: ["/assets/apps/sonometre-pro/fr-signal.png", "/assets/apps/sonometre-pro/fr-spl.png", "/assets/apps/sonometre-pro/fr-history.png"],
    en: ["/assets/apps/sonometre-pro/en-signal.png", "/assets/apps/sonometre-pro/en-spl.png", "/assets/apps/sonometre-pro/en-history.png"],
  },
  trailerUrl: { fr: "https://www.youtube.com/watch?v=klGWexUtROg", en: "https://www.youtube.com/watch?v=j_gmPVXCbq0" },
  trailerLabel: { fr: "Voir la démo", en: "Watch the demo" },
  screenshotAspect: "portrait",
  screenshotNote: { fr: "Ces captures et la vidéo montrent la version précédente, avec un signal simulé.", en: "These screenshots and the video show the previous version with a simulated signal." },
  accent: "violet",
  applicationCategory: "UtilitiesApplication",
  summary: {
    fr: "Suivez le niveau sonore sur Android en dB(A) sur les téléphones compatibles, ou en dBFS.",
    en: "Track sound on Android in estimated dB(A) on compatible phones, or in dBFS.",
  },
  description: {
    fr: ["À partir de la version 1.2.0, les téléphones dont le micro intégré prend en charge la capture brute Android affichent une estimation en dB(A) sans réglage. Sur les autres, le signal s’affiche immédiatement en dBFS. Un sonomètre de référence permet un étalonnage manuel. À partir de la version 1.3.0, l'écran de mesure affiche le niveau et Pause. Les statistiques, la courbe et l'historique sont accessibles depuis les paramètres.", "La mesure fonctionne hors connexion, sans compte ni publicité. Le microphone du téléphone limite la plage et la précision de la mesure.", "Achat unique à 0,49 € TTC en France."],
    en: ["Starting with version 1.2.0, phones with a built-in microphone that supports Android unprocessed audio display estimated dB(A) without setup. Other phones immediately display the microphone signal in dBFS. A reference sound level meter enables manual calibration. Starting with version 1.3.0, the meter screen shows the sound level and Pause. Statistics, the live chart, and history are available from Settings.", "Measurement works offline with no account or ads. The phone’s microphone limits the measurement range and accuracy.", "One-time purchase. €0.49 including VAT in France."],
  },
  features: {
    fr: ["Estimation automatique en dB(A) sur les téléphones compatibles", "Statistiques et historique local", "Étalonnage manuel avec référence"],
    en: ["Automatic estimated dB(A) on compatible phones", "Statistics and local history", "Manual calibration against a reference"],
  },
  privacyLead: {
    fr: "Les échantillons audio sont traités sur votre appareil uniquement pendant la mesure.",
    en: "Audio samples are processed on your device only during measurement.",
  },
};

export const sonometrePolicy = {
  summary: sonometreApp.privacyLead,
  "lastUpdated": {
    "fr": "22 décembre 2026",
    "en": "December 22, 2026"
  },
  "sections": {
    "fr": [
      {
        "title": "Microphone et mesure",
        "paragraphs": [
          "L’application demande l’accès au microphone pour mesurer le signal sonore. Elle traite les échantillons audio dans la mémoire de l’appareil uniquement lorsqu’une mesure est active au premier plan. Studio 501 n’enregistre, ne reçoit et ne partage aucun audio. L’application fonctionne sans compte, sans publicité et sans service analytique."
        ]
      },
      {
        "title": "Statistiques et stockage",
        "paragraphs": [
          "Les statistiques de la session en cours restent en mémoire. Lorsque vous sauvegardez une session, seuls son horodatage, ses statistiques de niveau et son mode de mesure sont conservés dans le stockage privé de l’application. L’historique conserve les 30 sessions sauvegardées les plus récentes. La référence d’étalonnage est aussi enregistrée sur l’appareil. Les données de l’application sont exclues de la sauvegarde Android. Supprimez les sessions dans le menu Historique, retirez l’étalonnage dans le menu Étalonnage, ou effacez toutes les données depuis les paramètres Android. La désinstallation efface les données locales de l’application."
        ]
      },
      {
        "title": "Google Play",
        "paragraphs": [
          "La mesure fonctionne hors connexion. Si vous avez installé l’application par Google Play, Google Play peut vérifier et livrer les mises à jour et traiter les informations de distribution selon sa propre politique. La page de confidentialité peut s’ouvrir dans le navigateur. Aucun résultat de mesure n’est transmis à ces services."
        ]
      }
    ],
    "en": [
      {
        "title": "Microphone and measurement",
        "paragraphs": [
          "The app requests microphone access to measure the sound signal. It processes audio samples in device memory only during active foreground measurement. Studio 501 does not record, receive, or share audio. The app has no user account, advertising, or analytics service."
        ]
      },
      {
        "title": "Statistics and storage",
        "paragraphs": [
          "Current session statistics remain in memory. When you save a session, only its timestamp, level statistics, and measurement mode are retained in the app’s private device storage. History keeps the 30 most recent saved sessions. The calibration reference is also kept on the device. App data is excluded from Android backup. Delete saved sessions from History, remove calibration from the Calibration menu, or clear all app data in Android settings. Uninstalling the app removes its local data."
        ]
      },
      {
        "title": "Google Play",
        "paragraphs": [
          "Measurement works offline. If you installed the app through Google Play, Google Play can check for and deliver updates and process distribution information under its own policy. The privacy policy page may open in your browser. The app sends no measurement results to these services."
        ]
      }
    ]
  }
};
