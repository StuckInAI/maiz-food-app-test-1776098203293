'use client';

interface RestaurantTabsProps {
  activeTab: 'menu' | 'reserve' | 'info';
  setActiveTab: (tab: 'menu' | 'reserve' | 'info') => void;
}

export default function RestaurantTabs({ activeTab, setActiveTab }: RestaurantTabsProps) {
  const tabs: { key: 'menu' | 'reserve' | 'info'; label: string }[] = [
    { key: 'menu', label: 'Menu' },
    { key: 'reserve', label: 'Reserve Table' },
    { key: 'info', label: 'Restaurant Info' },
  ];

  return (
    <div className="border-b flex gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => setActiveTab(tab.key)}
          className={`px-5 py-3 text-sm font-medium rounded-t-lg transition-colors ${
            activeTab === tab.key
              ? 'bg-primary text-white'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
