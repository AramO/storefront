import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="inline-block"
          >
            <h1 className="text-2xl md:text-3xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
              🛍️ Storefront
            </h1>
          </Link>
          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              <li>
                <Link
                  href="/"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Home
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;