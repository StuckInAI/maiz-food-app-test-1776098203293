import { MapPin, Phone, Clock, Globe } from 'lucide-react';
import { Restaurant } from '@/data/restaurants';

export default function RestaurantInfo({ restaurant }: { restaurant: Restaurant }) {
  return (
    <div className="bg-white border rounded-xl p-6 max-w-2xl">
      <h3 className="font-bold text-gray-900 text-lg mb-5">Restaurant Information</h3>
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-700">Address</p>
            <p className="text-sm text-gray-500">{restaurant.location}, Pakistan</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-700">Phone</p>
            <p className="text-sm text-gray-500">+92 313 6589 569</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-700">Hours</p>
            <p className="text-sm text-gray-500">Mon - Fri: 12:00 PM - 11:00 PM</p>
            <p className="text-sm text-gray-500">Sat - Sun: 11:00 AM - 12:00 AM</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Globe className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-700">Cuisine</p>
            <p className="text-sm text-gray-500">{restaurant.cuisine}</p>
          </div>
        </div>
      </div>
      <div className="mt-6 pt-5 border-t">
        <h4 className="font-semibold text-gray-800 mb-2">Price Range</h4>
        <p className="text-sm text-gray-500">{restaurant.priceRange}</p>
      </div>
    </div>
  );
}
