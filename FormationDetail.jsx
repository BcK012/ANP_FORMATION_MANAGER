import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function FormationDetail() {
  const { id } = useParams();
  const [formation, setFormation] = useState(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/formations/${id}`)
      .then(res => setFormation(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!formation) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{formation.title}</h2>
      <p className="text-gray-700 mb-4">{formation.description}</p>
      <p className="text-gray-600 mb-2"><strong>Durée:</strong> {formation.duree || "N/A"}</p>
      <p className="text-gray-600 mb-2"><strong>Formateur:</strong> {formation.formateur || "N/A"}</p>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-4"
        onClick={() => alert(`Inscription à ${formation.title} !`)}
      >
        S'inscrire
      </button>
    </div>
  );
}
