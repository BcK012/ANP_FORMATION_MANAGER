import { FaUserPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function FormationCard({ formation }) {
  const { user, token } = useContext(AuthContext);

  const handleInscription = async () => {
    if (!user) return alert("Vous devez être connecté pour vous inscrire !");

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/inscriptions",
        { formation_id: formation.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(`Inscription à "${formation.title}" réussie !`);
    } catch (err) {
      if (err.response) {
        alert(`Erreur: ${err.response.data.message}`);
      } else {
        alert("Erreur de connexion au serveur.");
      }
    }
  };

  return (
    <div className="bg-white rounded shadow hover:shadow-lg transition p-4 flex flex-col justify-between">
      <h3 className="text-xl font-bold mb-2">{formation.title}</h3>
      <p className="text-gray-700 mb-4">{formation.description}</p>
      <div className="flex gap-2 mt-auto">
        <Link
          to={`/formations/${formation.id}`}
          className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
        >
          Voir détails
        </Link>
        <button
          className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
          onClick={handleInscription}
        >
          <FaUserPlus /> S'inscrire
        </button>
      </div>
    </div>
  );
}
