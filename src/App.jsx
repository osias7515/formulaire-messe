import React, { useState } from "react";
import NewMember from "./NewMember";
import StarsMember from "./StarsMember";
import emailjs from "@emailjs/browser";

// Configuration EmailJS
const EMAILJS_PUBLIC_KEY = "fIW-AZzYCQzwxuE98";
const EMAILJS_SERVICE_ID = "service_aa4anue";
const EMAILJS_TEMPLATE_ID = "template_8gezdd9";

// État initial pour les nouveaux membres
const nouveauxMembresInitial = {
  nom: "",
  sexe: "",
  statutMatrimonial: "",
  egliseOrigine: "",
  derniereFormation: "",
  nombreEnfants: "",
  dateNaissance: "",
  profession: "",
  email: "",
  telephone: "",
  dateArriveeICC: "",
  dateEntreeDepartement: "",
  commentaire: "",
};

// État initial pour les stars
const lesStarsInitial = {
  nom: "",
  sexe: "",
  statut: { actif: false, inactif: false },
  derniereFormation: "",
  situationMatrimoniale: "",
  nombreEnfants: "",
  dateNaissance: "",
  profession: "",
  email: "",
  telephone: "",
  dateArriveeICC: "",
  dateEntreeDepartement: "",
  commentaire: "",
};

function App() {
  // Initialiser les états avec les valeurs par défaut pour éviter le warning
  const [nouveauxMembres, setNouveauxMembres] = useState(
    nouveauxMembresInitial,
  );
  const [lesStars, setLesStars] = useState(lesStarsInitial);

  // Vérifier si le formulaire "Nouveaux Membres" est rempli
  const isNouveauxMembresFilled = Object.values(nouveauxMembres).some(
    (value) => value !== "",
  );

  // Vérifier si le formulaire "Les Stars" est rempli
  const isLesStarsFilled = Object.values(lesStars).some(
    (value) =>
      value !== "" &&
      (typeof value !== "object" ||
        Object.values(value).some((v) => v === true)),
  );

  // Validation pour activer les boutons d'action
  const isFormValid = () => {
    // Les boutons sont actifs si au moins un formulaire est partiellement rempli
    return isNouveauxMembresFilled || isLesStarsFilled;
  };

  const handleNouveauxMembresChange = (field, value) => {
    setNouveauxMembres((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLesStarsChange = (field, value) => {
    if (field === "statut") {
      setLesStars((prev) => ({
        ...prev,
        statut: value,
      }));
    } else {
      setLesStars((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleSendEmail = async () => {
    // Envoyer les données du formulaire actif
    const activeFormData = isNouveauxMembresFilled ? nouveauxMembres : lesStars;
    const formulaireType = isNouveauxMembresFilled
      ? "Nouveaux Membres"
      : "Les Stars";

    const sujet = `Nouveau formulaire - ${formulaireType}`;

    const message = `NOUVEAU ${formulaireType.toUpperCase()} - INFORMATIONS COMPLÈTES
    
📋 INFORMATIONS PERSONNELLES
Nom: ${activeFormData.nom || "Non renseigné"}
Sexe: ${activeFormData.sexe || "Non renseigné"}
Date de naissance: ${activeFormData.dateNaissance || "Non renseigné"}
Profession: ${activeFormData.profession || "Non renseigné"}

👪 SITUATION FAMILIALE
Statut matrimonial: ${activeFormData.statutMatrimonial || activeFormData.situationMatrimoniale || "Non renseigné"}
Nombre d'enfants: ${activeFormData.nombreEnfants || "Non renseigné"}

🏢 INFORMATIONS ECCLÉSIASTIQUES
Église/Département d'origine: ${activeFormData.egliseOrigine || "Non renseigné"}
Dernière formation reçue: ${activeFormData.derniereFormation || "Non renseigné"}
Date d'arrivée à ICC: ${activeFormData.dateArriveeICC || "Non renseigné"}
Date d'entrée dans le département: ${activeFormData.dateEntreeDepartement || "Non renseigné"}

📞 COORDONNÉES
Email: ${activeFormData.email || "Non renseigné"}
Téléphone: ${activeFormData.telephone || "Non renseigné"}

💭 COMMENTAIRE
${activeFormData.commentaire || "Aucun commentaire"}

---
Formulaire soumis le: ${new Date().toLocaleDateString("fr-FR")} à ${new Date().toLocaleTimeString("fr-FR")}`;

    try {
      // Initialiser EmailJS
      emailjs.init(EMAILJS_PUBLIC_KEY);

      // Envoyer l'email via EmailJS
      const templateParams = {
        to_email: "osiaskinsou@gmail.com",
        subject: sujet,
        from_name: activeFormData.nom || "Formulaire ICC",
        reply_to: activeFormData.email || "osiaskinsou@gmail.com",
        formulaire_type: formulaireType,
        sexe: activeFormData.sexe || "Non renseigné",
        date_naissance: activeFormData.dateNaissance || "Non renseigné",
        profession: activeFormData.profession || "Non renseigné",
        statut_matrimonial:
          activeFormData.statutMatrimonial ||
          activeFormData.situationMatrimoniale ||
          "Non renseigné",
        nombre_enfants: activeFormData.nombreEnfants || "Non renseigné",
        eglise_origine: activeFormData.egliseOrigine || "Non renseigné",
        derniere_formation: activeFormData.derniereFormation || "Non renseigné",
        date_arrivee_icc: activeFormData.dateArriveeICC || "Non renseigné",
        date_entree_departement:
          activeFormData.dateEntreeDepartement || "Non renseigné",
        telephone: activeFormData.telephone || "Non renseigné",
        commentaire: activeFormData.commentaire || "Aucun commentaire",
        date:
          new Date().toLocaleDateString("fr-FR") +
          " à " +
          new Date().toLocaleTimeString("fr-FR"),
      };

      console.log("Template params envoyés:", templateParams);

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
      );

      console.log("Email envoyé avec succès:", response);
      alert("Email envoyé avec succès!");

      // Vider le formulaire actif après envoi réussi
      if (isNouveauxMembresFilled) {
        setNouveauxMembres(nouveauxMembresInitial);
      } else {
        setLesStars(lesStarsInitial);
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi de l'email:", error);
      alert(
        `Erreur lors de l'envoi de l'email: ${error.text || error.message}`,
      );
    }
  };

  const handleSendWhatsApp = () => {
    // Envoyer les données du formulaire actif
    const activeFormData = isNouveauxMembresFilled ? nouveauxMembres : lesStars;
    const formulaireType = isNouveauxMembresFilled
      ? "Nouveaux Membres"
      : "Les Stars";

    const message = `🆕 NOUVEAU ${formulaireType.toUpperCase()} ICC

📋 *INFORMATIONS PERSONNELLES*
• Nom: ${activeFormData.nom || "Non renseigné"}
• Sexe: ${activeFormData.sexe || "Non renseigné"}
• Date de naissance: ${activeFormData.dateNaissance || "Non renseigné"}
• Profession: ${activeFormData.profession || "Non renseigné"}

👪 *SITUATION FAMILIALE*
• Statut matrimonial: ${activeFormData.statutMatrimonial || activeFormData.situationMatrimoniale || "Non renseigné"}
• Nombre d'enfants: ${activeFormData.nombreEnfants || "Non renseigné"}

🏢 *INFORMATIONS ECCLÉSIASTIQUES*
• Église/Département d'origine: ${activeFormData.egliseOrigine || "Non renseigné"}
• Dernière formation reçue: ${activeFormData.derniereFormation || "Non renseigné"}
• Date d'arrivée à ICC: ${activeFormData.dateArriveeICC || "Non renseigné"}
• Date d'entrée dans le département: ${activeFormData.dateEntreeDepartement || "Non renseigné"}

📞 *COORDONNÉES*
• Email: ${activeFormData.email || "Non renseigné"}
• Téléphone: ${activeFormData.telephone || "Non renseigné"}

💭 *Commentaire:* ${activeFormData.commentaire || "Aucun commentaire"}

📅 *Soumis le:* ${new Date().toLocaleDateString("fr-FR")} à ${new Date().toLocaleTimeString("fr-FR")}`;

    window.open(
      `https://wa.me/+2290190321414?text=${encodeURIComponent(message)}`,
      "_blank",
    );

    // Vider le formulaire actif après envoi
    if (isNouveauxMembresFilled) {
      setNouveauxMembres(nouveauxMembresInitial);
    } else {
      setLesStars(lesStarsInitial);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <NewMember
          data={nouveauxMembres}
          onChange={handleNouveauxMembresChange}
          disabled={isLesStarsFilled}
        />

        <hr className="my-6 border-gray-300" />

        <StarsMember
          data={lesStars}
          onChange={handleLesStarsChange}
          disabled={isNouveauxMembresFilled}
        />

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-6 sm:mt-8">
          <button
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 text-sm sm:text-base"
            onClick={handleSendEmail}
            disabled={!isFormValid()}
          >
            📧 Envoyer par Mail
          </button>
          <button
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 text-sm sm:text-base"
            onClick={handleSendWhatsApp}
            disabled={!isFormValid()}
          >
            🟢 Envoyer sur WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
