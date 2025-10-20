import { useEffect, useState } from "react";
import axios from "axios";

function Hero() {
  const [heroData, setHeroData] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/formations/")
      .then((res) => setHeroData(res.data))
      .catch((err) => console.error("Erreur API Laravel:", err));
  }, []);

  if (!heroData) return <p>Chargement...</p>;

  return (
    <section id="hero" className="hero">
      <h2>{heroData.title}</h2>
      <p>{heroData.subtitle}</p>
      <button className="btn">{heroData.buttonText}</button>
    </section>
  );
}

export default Hero;
