export const categories = [
{ id: 1, name: "Pizza", icon: "🍕" },
{ id: 2, name: "Burger", icon: "🍔" },
{ id: 3, name: "Biryani", icon: "🥘" },
{ id: 4, name: "Desserts", icon: "🍰" },
{ id: 5, name: "Chinese", icon: "🍜" },
{ id: 6, name: "Healthy", icon: "🥗" },
];
export const restaurants = [
{
id: 101,
name: "Pizza Palace",
cuisine: "Italian, Pizza, Pasta",
rating: 4.5,
deliveryTime: "30-40",
priceRange: "25",
image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600",
coverImage: "https://images.unsplash.com/photo-1574129627652-602412c8655c?auto=format&fit=crop&w=1200",
location: "MG Road, Bangalore",
deliveryFee: 2.50,
isPromoted: true,
offer: "50% OFF",
description: "The best pizza in town! Authentic Italian recipes made with fresh ingredients and traditional wood-fired ovens."
},
{
id: 102,
name: "Burger Hub",
cuisine: "Burgers, Fast Food, Shakes",
rating: 4.3,
deliveryTime: "25-35",
priceRange: "20",
image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600",
coverImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200",
location: "Indiranagar, Bangalore",
deliveryFee: 1.50,
isPromoted: false,
offer: "Free Drink",
description: "Juicy patties, fresh buns, and our secret sauce make us the ultimate burger destination."
},
{
id: 103,
name: "Sushi World",
cuisine: "Japanese, Sushi, Seafood",
rating: 4.8,
deliveryTime: "45-55",
priceRange: "45",
image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600",
coverImage: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200",
location: "Koramangala, Bangalore",
deliveryFee: 4.00,
isPromoted: true,
offer: "Buy 1 Get 1",
description: "Premium Japanese dining experience. Fresh fish delivered daily and prepared by master chefs."
}
];
export const menuItems = [
{
id: 1,
restaurantId: 101,
name: "Margherita Pizza",
description: "Classic delight with 100% real mozzarella cheese, fresh tomatoes, and basil on a thin crust.",
price: 8.99,
rating: 4.6,
image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=400",
isVeg: true,
category: "Pizza"
},
{
id: 2,
restaurantId: 101,
name: "Farmhouse Pizza",
description: "Loaded with fresh onions, crisp capsicum, succulent mushrooms, and fresh tomatoes.",
price: 9.99,
rating: 4.4,
image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=400",
isVeg: true,
category: "Pizza"
},
{
id: 3,
restaurantId: 102,
name: "Classic Cheese Burger",
description: "Signature beef patty with melted cheddar, pickles, and our house-made special sauce.",
price: 6.50,
rating: 4.7,
image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=400",
isVeg: false,
category: "Burger"
},
{
id: 4,
restaurantId: 102,
name: "Crispy Chicken Burger",
description: "Buttermilk fried chicken breast, shredded lettuce, and mayo on a toasted brioche bun.",
price: 7.25,
rating: 4.5,
image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=400",
isVeg: false,
category: "Burger"
},
{
id: 5,
restaurantId: 101,
name: "Chocolate Lava Cake",
description: "Warm chocolate cake with a gooey molten center, served with a scoop of vanilla ice cream.",
price: 4.99,
rating: 4.9,
image: "https://images.unsplash.com/photo-1624353335566-3d710502f780?auto=format&fit=crop&w=400",
isVeg: true,
category: "Desserts"
}
];