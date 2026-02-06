import React from "react";

const NewMember = ({ data, onChange, disabled = false }) => {
  // Valeurs par défaut pour éviter les warnings
  const safeData = {
    nom: data.nom || "",
    sexe: data.sexe || "",
    statutMatrimonial: data.statutMatrimonial || "",
    egliseOrigine: data.egliseOrigine || "",
    derniereFormation: data.derniereFormation || "",
    nombreEnfants: data.nombreEnfants || "",
    dateNaissance: data.dateNaissance || "",
    profession: data.profession || "",
    email: data.email || "",
    telephone: data.telephone || "",
    dateArriveeICC: data.dateArriveeICC || "",
    dateEntreeDepartement: data.dateEntreeDepartement || "",
    commentaire: data.commentaire || "",
  };

  const handleChange = (field, value) => {
    if (!disabled) {
      // Logique de désélection pour les radios
      // Si on clique sur l'option déjà sélectionnée, on la désélectionne
      // Sinon, on sélectionne la nouvelle option
      if (field === "sexe") {
        const newValue = safeData.sexe === value ? "" : value;
        onChange(field, newValue);
      } else {
        onChange(field, value);
      }
    }
  };

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-bold text-blue-600 mb-4 sm:mb-6 text-center">
        Nouveaux Membres
      </h2>

      <div className="space-y-3 sm:space-y-4">
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
            Noms & Prénoms <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={safeData.nom}
            onChange={(e) => handleChange("nom", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
            Sexe <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="sexe"
                value="M"
                checked={safeData.sexe === "M"}
                onChange={() => handleChange("sexe", "M")}
                disabled={disabled}
                required
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 disabled:cursor-not-allowed"
              />
              <span className="text-xs sm:text-sm text-gray-700">
                Masculin (M)
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="sexe"
                value="F"
                checked={safeData.sexe === "F"}
                onChange={() => handleChange("sexe", "F")}
                disabled={disabled}
                required
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 disabled:cursor-not-allowed"
              />
              <span className="text-xs sm:text-sm text-gray-700">
                Féminin (F)
              </span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
            Statut Matrimoniale <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={safeData.statutMatrimonial}
            onChange={(e) => handleChange("statutMatrimonial", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
            Eglise/Département d'origine <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={safeData.egliseOrigine}
            onChange={(e) => handleChange("egliseOrigine", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
            Dernière formation reçue{" "}
            <span className="text-xs sm:text-sm text-gray-500">
              (001, 101, 201, 301, IEBI)
            </span>{" "}
            <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={safeData.derniereFormation}
            onChange={(e) => handleChange("derniereFormation", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre d'enfants <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={safeData.nombreEnfants}
            onChange={(e) => handleChange("nombreEnfants", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date de naissance <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={safeData.dateNaissance}
            onChange={(e) => handleChange("dateNaissance", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Profession <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={safeData.profession}
            onChange={(e) => handleChange("profession", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            E-mail <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={safeData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Téléphone <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={safeData.telephone}
            onChange={(e) => handleChange("telephone", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date d'arrivée à ICC <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={safeData.dateArriveeICC}
            onChange={(e) => handleChange("dateArriveeICC", e.target.value)}
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date d'entrée dans le département{" "}
            <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={safeData.dateEntreeDepartement}
            onChange={(e) =>
              handleChange("dateEntreeDepartement", e.target.value)
            }
            disabled={disabled}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Commentaire <span className="text-red-500">*</span>
          </label>
          <textarea
            value={safeData.commentaire}
            onChange={(e) => handleChange("commentaire", e.target.value)}
            disabled={disabled}
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>
      </div>
    </div>
  );
};

export default NewMember;
