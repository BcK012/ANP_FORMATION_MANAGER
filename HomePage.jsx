import { useState, useEffect, useContext } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FormationCard from "../components/FormationCard";
import { AuthContext } from "../context/AuthContext";

export default function HomePage() {
  const [formations, setFormations] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/formations")
      .then(res => setFormations(res.data.data))
      .catch(err => console.error(err));
  }, []);

  const handleInscrire = (formationId) => {
    if (!user) return alert("Connectez-vous pour vous inscrire !");
    axios.post("http://127.0.0.1:8000/api/inscriptions", { formation_id: formationId }, {
      headers: { Authorization: `Bearer ${user.token}` }
    })
    .then(() => alert("Inscription réussie !"))
    .catch(err => alert(err.response?.data?.message || "Erreur inscription"));
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow p-6 max-w-7xl mx-auto space-y-16">

        {/* Section Hero */}
        <section className="text-center py-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg shadow-md">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-900 mb-4">Bienvenue sur ANP Formation Manager</h1>
          <p className="text-gray-700 text-lg sm:text-xl">Découvrez nos formations, inscrivez-vous et développez vos compétences.</p>
        </section>

        {/* Section Formations */}
        <section>
          <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">Domaines de formation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {formations.map(f => (
              <div key={f.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-4">
                <FormationCard formation={f} onInscrire={handleInscrire} />
              </div>
            ))}
          </div>
        </section>

        {/* Section Chiffres clés */}
        <section className="bg-white p-8 rounded-xl shadow-md">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">Chiffres clés</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-gray-700 text-lg font-medium text-center">
            <div className="bg-blue-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">12.957 Participants/an</div>
            <div className="bg-blue-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">357 Thématiques</div>
            <div className="bg-blue-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">90% Taux de satisfaction</div>
            <div className="bg-blue-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">350 Formateurs</div>
          </div>
        </section>

        {/* Section Actualités */}
        <section className="text-center py-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">Actualités</h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Restez informé des dernières nouvelles, événements et nouveautés ANP.
          </p>
        </section>

      </main>

      <Footer />
    </div>
  );
}
