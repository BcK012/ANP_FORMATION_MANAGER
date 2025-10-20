const API_URL = import.meta.env.VITE_API_URL;

export async function getFormations() {
  const response = await fetch(`${API_URL}/formations`);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement des formations");
  }
  return response.json();
}

