import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-60 bg-gray-200 p-4">
      <h2 className="font-bold mb-4">Admin Dashboard</h2>
      <ul className="flex flex-col gap-2">
        <li><Link to="/admin/formations" className="hover:text-blue-600">Formations</Link></li>
        <li><Link to="/admin/users" className="hover:text-blue-600">Utilisateurs</Link></li>
        <li><Link to="/admin/inscriptions" className="hover:text-blue-600">Inscriptions</Link></li>
      </ul>
    </aside>
  );
}

