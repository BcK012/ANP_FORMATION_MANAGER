import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Header() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center">
      <div className="font-bold text-xl">ANP Formation Manager</div>
      <nav className="flex gap-4 items-center">
        <Link to="/" className="hover:text-gray-300">Accueil</Link>
        <Link to="/formations" className="hover:text-gray-300">Formations</Link>
        <Link to="/about" className="hover:text-gray-300">À propos</Link>
        {user ? (
          <button onClick={logout} className="bg-gray-100 text-blue-900 px-3 py-1 rounded">Déconnexion</button>
        ) : (
          <Link to="/login" className="bg-gray-100 text-blue-900 px-3 py-1 rounded">Connexion</Link>
        )}
      </nav>
    </header>
  );
}
