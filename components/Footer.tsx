import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">M</span>
              </div>
              <span className="text-lg font-bold text-gray-900">maiz</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Maiz helps you find the best restaurants nearby, order food online and reserve tables with ease and convenience.
            </p>
          </div>

          {/* Helpful Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Helpful Links</h4>
            <ul className="space-y-2">
              {['Reviews', 'Bookings', 'Contact', 'For Profiles', 'Restaurants', 'Add Listing'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Contact Us</h4>
            <div className="space-y-2 text-sm text-gray-500">
              <p>G10-4 Jalal Complex St, Islamabad</p>
              <p>+92 313 6589 569</p>
              <p>info@maizrestaurants.com</p>
            </div>
            <div className="flex gap-3 mt-4">
              {['💳', '🏦', '💰'].map((icon, i) => (
                <div key={i} className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-sm">
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t pt-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">© Maiz 2024 All Rights Reserved</p>
          <div className="flex gap-3">
            {['Facebook', 'Twitter', 'Instagram'].map((s) => (
              <a key={s} href="#" className="text-xs text-gray-400 hover:text-primary transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
