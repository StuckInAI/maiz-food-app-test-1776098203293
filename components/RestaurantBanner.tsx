export default function RestaurantBanner() {
  return (
    <section className="bg-primary py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
            Restaurateurs! Discover The World&apos;s Most Complete Restaurant Platform.
          </h2>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <a
              href="#"
              className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-900 transition-colors"
            >
              <span>🍎</span> App Store
            </a>
            <a
              href="#"
              className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-900 transition-colors"
            >
              <span>▶</span> Google Play
            </a>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-white/10 rounded-2xl p-6 w-full max-w-sm">
            <div className="bg-white rounded-xl p-4 text-center">
              <div className="text-4xl mb-2">💻</div>
              <p className="text-gray-700 font-semibold text-sm">Restaurant Dashboard</p>
              <p className="text-gray-400 text-xs mt-1">Manage orders, menus & reservations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
