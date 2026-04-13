export interface MenuItem {
  id: string;
  restaurantId: string;
  category: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
}

export const menuItems: MenuItem[] = [
  // Pizza Category
  {
    id: 'pizza-1',
    restaurantId: 'fuoco',
    category: 'Pizza',
    name: 'Caprice',
    description: 'Tomato sauce, cheese, ham, mushrooms, oregano',
    price: 1500,
    originalPrice: 2000,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=150&fit=crop',
  },
  {
    id: 'pizza-2',
    restaurantId: 'fuoco',
    category: 'Pizza',
    name: "Children's Pizza - Large",
    description: 'Tomato sauce, cheese, ham, olives',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=150&fit=crop',
  },
  {
    id: 'pizza-3',
    restaurantId: 'fuoco',
    category: 'Pizza',
    name: 'Cheese Pizza',
    description: 'Tomato sauce, cheese, ham, mushrooms, oregano',
    price: 2300,
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=200&h=150&fit=crop',
  },
  {
    id: 'pizza-4',
    restaurantId: 'fuoco',
    category: 'Pizza',
    name: 'Double Cheese',
    description: 'Tomato sauce, cheese, ham, olives',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=150&fit=crop',
  },
  // Cold Appetizers
  {
    id: 'appetizer-1',
    restaurantId: 'fuoco',
    category: 'Cold Appetizers',
    name: 'Caprice Salad',
    description: 'Fresh mozzarella, tomatoes, basil, olive oil',
    price: 1500,
    originalPrice: 2000,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=150&fit=crop',
  },
  {
    id: 'appetizer-2',
    restaurantId: 'fuoco',
    category: 'Cold Appetizers',
    name: "Chef's Selection",
    description: 'Assorted cold cuts, cheeses, pickles',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=150&fit=crop',
  },
  {
    id: 'appetizer-3',
    restaurantId: 'fuoco',
    category: 'Cold Appetizers',
    name: 'Cheese Platter',
    description: 'Selection of imported cheeses with crackers',
    price: 2300,
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a2d4?w=200&h=150&fit=crop',
  },
  {
    id: 'appetizer-4',
    restaurantId: 'fuoco',
    category: 'Cold Appetizers',
    name: 'Bruschetta',
    description: 'Toasted bread, tomatoes, garlic, basil',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=200&h=150&fit=crop',
  },
  // Beverages
  {
    id: 'beverage-1',
    restaurantId: 'fuoco',
    category: 'Beverages',
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 450,
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=200&h=150&fit=crop',
  },
  {
    id: 'beverage-2',
    restaurantId: 'fuoco',
    category: 'Beverages',
    name: 'Sparkling Water',
    description: 'Premium sparkling mineral water',
    price: 200,
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200&h=150&fit=crop',
  },
  {
    id: 'beverage-3',
    restaurantId: 'fuoco',
    category: 'Beverages',
    name: 'Espresso',
    description: 'Rich Italian espresso',
    price: 300,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=200&h=150&fit=crop',
  },
  // Mains
  {
    id: 'main-1',
    restaurantId: 'fuoco',
    category: 'Menu',
    name: 'Crunch Bites',
    description: 'Crispy chicken bites with dipping sauce',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=200&h=150&fit=crop',
  },
  {
    id: 'main-2',
    restaurantId: 'fuoco',
    category: 'Menu',
    name: 'Pasta Carbonara',
    description: 'Spaghetti with eggs, cheese, pancetta, pepper',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200&h=150&fit=crop',
  },
  {
    id: 'main-3',
    restaurantId: 'fuoco',
    category: 'Menu',
    name: 'Grilled Chicken',
    description: 'Herb-marinated grilled chicken breast',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=200&h=150&fit=crop',
  },
  {
    id: 'main-4',
    restaurantId: 'fuoco',
    category: 'Menu',
    name: 'Beef Lasagne',
    description: 'Layered pasta, beef bolognese, béchamel',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=200&h=150&fit=crop',
  },
];

export const menuCategories = ['Pizza', 'Cold Appetizers', 'Beverages', 'Menu'];
