import { useEffect, useState } from "react";
import axios from "axios";
import FormationCard from "../components/FormationCard";

function Home() {
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/formations`)
      .then((response) => {
        setFormations(response.data.data); // tableau de formations
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des formations", error);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        🎓 Nos Formations
      </h1>

      {formations.length === 0 ? (
        <p className="text-center text-gray-500">Aucune formation disponible.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {formations.map((f) => (
            <FormationCard
              key={f.id}
              title={f.title}
              description={f.description}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
