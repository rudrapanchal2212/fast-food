export const mockRestaurants = [
  {
    _id: "r1",
    name: "Fatehpura Cafe #1",
    cuisine: "North Indian • Fast Food",
    location: "Fatehpura Circle",
    rating: 4.5,
    deliveryTime: "30-40 min",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
  },
  {
    _id: "r2",
    name: "Spicy Bites",
    cuisine: "Chinese • Street Food",
    location: "Main Market",
    rating: 4.2,
    deliveryTime: "25-35 min",
    imageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
  },
  {
    _id: "r3",
    name: "The Pizza Place",
    cuisine: "Italian • Pizza",
    location: "Lake Road",
    rating: 4.7,
    deliveryTime: "40-50 min",
    imageUrl: "https://images.unsplash.com/photo-1604381536171-8bc681b94b0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
  }
];

export const mockMenu = [
  { _id: "m1", restaurantId: "r1", name: "Paneer Butter Masala", price: 250, description: "Rich and creamy paneer curry.", imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
  { _id: "m2", restaurantId: "r1", name: "Garlic Naan", price: 50, description: "Soft naan topped with garlic.", imageUrl: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
  { _id: "m3", restaurantId: "r2", name: "Hakka Noodles", price: 180, description: "Spicy wok-tossed noodles.", imageUrl: "https://images.unsplash.com/photo-1626804475297-4160aeeba1fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
  { _id: "m4", restaurantId: "r3", name: "Margherita Pizza", price: 300, description: "Classic cheese and tomato pizza.", imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }
];
