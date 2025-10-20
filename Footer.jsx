export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-6 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div>© 2025 ANP Formation Manager</div>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-gray-300">Facebook</a>
          <a href="#" className="hover:text-gray-300">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
