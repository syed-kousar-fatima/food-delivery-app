
export const categories = [
  { id: 1, name: "Pizza", icon: "🍕" },
  { id: 2, name: "Burger", icon: "🍔" },
  { id: 3, name: "Biryani", icon: "🥘" },
  { id: 4, name: "Desserts", icon: "🍰" },
  { id: 5, name: "Chinese", icon: "🍜" },
  { id: 6, name: "Healthy", icon: "🥗" },
];

export const restaurants = [
  { id: 1, name: "Pizza Palace", cuisine: "Italian, Pizza, Pasta", rating: 4.5, deliveryTime: "30-40", priceRange: "500", deliveryFee: 40, image: "https://i.pinimg.com/736x/6c/8c/48/6c8c48d5756c5c8ebc564bf8fd52ebcd.jpg", description: "Authentic wood-fired pizzas and handcrafted pastas.", location: "MG Road, Bangalore" },
  { id: 2, name: "Burger Hub", cuisine: "Burgers, Fast Food, Shakes", rating: 4.3, deliveryTime: "25-35", priceRange: "300", deliveryFee: 30, image: "https://i.pinimg.com/736x/34/a7/15/34a71527531ef011e828773e6551c43a.jpg", description: "The ultimate destination for juicy burgers and thick shakes.", location: "Indiranagar, Bangalore" },
  { id: 3, name: "Sushi World", cuisine: "Japanese, Sushi, Seafood", rating: 4.8, deliveryTime: "45-55", priceRange: "800", deliveryFee: 50, image: "https://i.pinimg.com/736x/96/bb/01/96bb01785ca50fddc8e144d3cc38d81c.jpg", description: "Premium Japanese dining featuring fresh sushi and seafood.", location: "Koramangala, Bangalore" },
  { id: 4, name: "Biryani House", cuisine: "Indian, Biryani, Kebabs", rating: 4.6, deliveryTime: "30-45", priceRange: "400", deliveryFee: 40, image: "https://i.pinimg.com/736x/ba/9a/92/ba9a922f3fa847abe5aff1029c81e10c.jpg", description: "Authentic Dum Biryanis, Grills, and Tandoori specialties.", location: "Whitefield, Bangalore" },
  { id: 5, name: "Kebab Express", cuisine: "Kebabs, Starters", rating: 4.2, deliveryTime: "20-30", priceRange: "350", deliveryFee: 30, image: "https://i.pinimg.com/1200x/76/20/95/762095993a4207a598c95e67ef1dfbdb.jpg", description: "Quick and delicious kebabs for every craving.", location: "Jayanagar, Bangalore" },
  { id: 6, name: "The Dessert Shop", cuisine: "Cakes, Pastries, Sweets", rating: 4.9, deliveryTime: "15-25", priceRange: "250", deliveryFee: 20, image: "https://i.pinimg.com/1200x/6f/68/c0/6f68c05c8eb83fd7c184979fa8593848.jpg", description: "Heavenly cakes and desserts for your sweet tooth.", location: "Koramangala, Bangalore" },
  { id: 7, name: "Wok & Roll", cuisine: "Chinese, Rolls, Fast Food", rating: 4.4, deliveryTime: "35-45", priceRange: "200", deliveryFee: 30, image: "https://i.pinimg.com/736x/68/80/5d/68805d0e3724f7fbeb6f279e9831993c.jpg", description: "Signature rolls and classic Chinese favorites.", location: "Indiranagar, Bangalore" },
  { id: 8, name: "Healthy Greens", cuisine: "Salads, Healthy, Vegan", rating: 4.7, deliveryTime: "25-35", priceRange: "300", deliveryFee: 20, image: "https://i.pinimg.com/736x/3c/17/12/3c17120e54a001d9fe5679ee39923bd3.jpg", description: "Nutritious and fresh meals for a healthy lifestyle.", location: "MG Road, Bangalore" }
];

export const menuItems = [
  { id: 101, restaurantId: 1, name: "Margherita Pizza", price: 399, rating: 4.6, reviews: 120, isVeg: true, category: "Pizza", image: "https://i.pinimg.com/736x/7b/cf/b6/7bcfb62de522fa909e856a0e79542f5b.jpg", description: "Classic mozzarella and tomato sauce." },
  { id: 102, restaurantId: 1, name: "Penne Alfredo", price: 349, rating: 4.5, reviews: 85, isVeg: true, category: "Pasta", image: "https://i.pinimg.com/1200x/4f/10/da/4f10da5c58089b7e57ef33222272ade1.jpg", description: "Creamy white sauce pasta." },
  { id: 103, restaurantId: 1, name: "Bruschetta", price: 249, rating: 4.7, reviews: 50, isVeg: true, category: "Italian", image: "https://i.pinimg.com/736x/cd/13/38/cd133874fc6ea66c2f3ca729feaac1bf.jpg", description: "Toasted bread with garlic and tomatoes." },

 
  { id: 201, restaurantId: 2, name: "Classic Burger", price: 199, rating: 4.7, reviews: 210, isVeg: false, category: "Burgers", image: "https://i.pinimg.com/236x/12/19/2b/12192b9312b0e6f39b3c038638dff455.jpg", description: "Juicy beef patty." },
  { id: 202, restaurantId: 2, name: "French Fries", price: 99, rating: 4.4, reviews: 150, isVeg: true, category: "Fast Food", image: "https://i.pinimg.com/736x/66/04/78/660478263a9b962068119420af380fbe.jpg", description: "Crispy salted fries." },
  { id: 203, restaurantId: 2, name: "Oreo Shake", price: 159, rating: 4.8, reviews: 95, isVeg: true, category: "Shakes", image: "https://i.pinimg.com/236x/2e/7c/17/2e7c174d9681ad4d80b4c9df744419fb.jpg", description: "Thick chocolate shake." },

  { id: 301, restaurantId: 3, name: "Ramen", price: 499, rating: 4.6, reviews: 40, isVeg: false, category: "Japanese", image: "https://i.pinimg.com/1200x/8f/e5/2f/8fe52fe6485e502ea5b98177a1f40e0c.jpg", description: "Spicy pork ramen." },
  { id: 302, restaurantId: 3, name: "Salmon Sushi", price: 599, rating: 4.9, reviews: 110, isVeg: false, category: "Sushi", image: "https://i.pinimg.com/736x/71/9e/00/719e00f1414eb6968144d68adf7bd38a.jpg", description: "Fresh salmon sushi rolls." },
  { id: 303, restaurantId: 3, name: "Grilled Lobster", price: 1299, rating: 4.8, reviews: 75, isVeg: false, category: "Seafood", image: "https://i.pinimg.com/736x/d0/55/bd/d055bd6c730288eabca69fdf4770441d.jpg", description: "Freshly grilled lobster." },

 
  { id: 401, restaurantId: 4, name: "Mutton Biryani", price: 449, rating: 4.9, reviews: 320, isVeg: false, category: "Biryani", image: "https://i.pinimg.com/736x/a8/45/7c/a8457c3dc609efeef3b9715c50e9c2cc.jpg", description: "Slow-cooked mutton biryani." },
  { id: 402, restaurantId: 4, name: "Paneer Tikka Biryani", price: 299, rating: 4.5, reviews: 180, isVeg: true, category: "Biryani", image: "https://i.pinimg.com/736x/26/25/50/2625503ae4cb382a9d1b76133e2d0fdc.jpg", description: "Fragrant paneer biryani." },
  { id: 403, restaurantId: 4, name: "Prawns Biryani", price: 499, rating: 4.7, reviews: 90, isVeg: false, category: "Biryani", image: "https://i.pinimg.com/736x/f9/47/c5/f947c5690ca9b91f9133252ed010753d.jpg", description: "Spicy prawns biryani." },
  { id: 404, restaurantId: 4, name: "Chicken Kebab", price: 249, rating: 4.6, reviews: 250, isVeg: false, category: "Kebab", image: "https://i.pinimg.com/736x/a8/d1/4e/a8d14e2968e917b32559aab51b737dfe.jpg", description: "Deep-fried spicy chicken." },
  { id: 405, restaurantId: 4, name: "Mixed Grill", price: 599, rating: 4.8, reviews: 65, isVeg: false, category: "Grills", image: "https://i.pinimg.com/736x/8c/ae/bb/8caebbfe7485c1b26b0bdb3ac53586a3.jpg", description: "Assorted grilled meats with French Fries." },
  { id: 406, restaurantId: 4, name: "Tandoori Chicken", price: 349, rating: 4.7, reviews: 410, isVeg: false, category: "Tandoori", image: "https://i.pinimg.com/1200x/44/02/e5/4402e5754a3cc81b299e87b6777f70ee.jpg", description: "Clay oven roasted chicken." },
  { id: 407, restaurantId: 4, name: "Chicken Al-Faham", price: 399, rating: 4.8, reviews: 130, isVeg: false, category: "Al-Faham", image: "https://i.pinimg.com/1200x/e2/dd/23/e2dd23a3c8199a1e221ffa6f6b639911.jpg", description: "Charcoal-grilled chicken." },

  { id: 501, restaurantId: 5, name: "ChiliSheekh Kebab", price: 229, rating: 4.4, reviews: 140, isVeg: false, category: "Chili Kebab", image: "https://i.pinimg.com/736x/b7/93/f7/b793f74bbfa0095f2e38ec27b42b0972.jpg", description: "Spicy chili-rubbed kebab." },
  { id: 502, restaurantId: 5, name: "Pepper Kebab", price: 239, rating: 4.3, reviews: 110, isVeg: false, category: "Pepper Kebab", image: "https://i.pinimg.com/736x/d0/13/1e/d0131e717567a2a1fae0a7cd85db703a.jpg", description: "Black pepper marinated kebab." },
  { id: 503, restaurantId: 5, name: "Juicy Kebab", price: 259, rating: 4.6, reviews: 180, isVeg: false, category: "Juicy Kebab", image: "https://i.pinimg.com/736x/77/12/fb/7712fba394bd0a5627080a3e4cb4ef96.jpg", description: "Tender and succulent kebab." },
  { id: 504, restaurantId: 5, name: "Chicken Lollipop", price: 219, rating: 4.7, reviews: 320, isVeg: false, category: "Lollipop", image: "https://i.pinimg.com/736x/82/50/04/825004e4b23bb65a2f652da65ec2ff77.jpg", description: "Classic chicken lollipops." },
  { id: 505, restaurantId: 5, name: "Hot Wings", price: 249, rating: 4.5, reviews: 200, isVeg: false, category: "Wings", image: "https://i.pinimg.com/1200x/9c/99/06/9c9906aaa6b634e2621bfca8201ef5bd.jpg", description: "Spicy buffalo wings." },


  { id: 601, restaurantId: 6, name: "Belgian Pastry", price: 149, rating: 4.8, reviews: 150, isVeg: true, category: "Pastry", image: "https://i.pinimg.com/736x/66/8f/78/668f78618a232b6a789b6122be73fdd0.jpg", description: "Rich chocolate pastry." },
  { id: 602, restaurantId: 6, name: "Red Velvet Cake", price: 599, rating: 4.9, reviews: 220, isVeg: true, category: "Cakes", image: "https://i.pinimg.com/736x/1e/5f/43/1e5f4354b2d14cfdd152bc0d3c3fe5c5.jpg", description: "Soft red velvet cake." },
  { id: 603, restaurantId: 6, name: "Butter Biscuits", price: 99, rating: 4.5, reviews: 100, isVeg: true, category: "Biscuits", image: "https://i.pinimg.com/736x/fe/d3/7a/fed37acd850c17bd99ff7c2ce3339778.jpg", description: "Homemade butter biscuits." },
  { id: 604, restaurantId: 6, name: "Mango Cool Cake", price: 649, rating: 4.7, reviews: 130, isVeg: true, category: "Cool Cake", image: "https://i.pinimg.com/736x/59/ec/5d/59ec5d617e394b0dde2a1b080eb7c21d.jpg", description: "Refreshing mango cool cake." },
  { id: 605, restaurantId: 6, name: "Birthday Theme Cake", price: 1299, rating: 4.9, reviews: 80, isVeg: true, category: "Theme Cake", image: "https://i.pinimg.com/736x/0c/b2/08/0cb208f6e26964b7e97a7272765c21af.jpg", description: "Customizable theme cakes." },


  { id: 701, restaurantId: 7, name: "Chicken Roll", price: 129, rating: 4.5, reviews: 250, isVeg: false, category: "Chicken Roll", image: "https://i.pinimg.com/736x/a3/1d/15/a31d156e49ff61ac4207bf3b99e57429.jpg", description: "Spicy chicken roll." },
  { id: 702, restaurantId: 7, name: "Paneer Roll", price: 119, rating: 4.4, reviews: 180, isVeg: true, category: "Paneer Roll", image: "https://i.pinimg.com/736x/44/3e/3e/443e3eb28ee9315ab961787df489e30d.jpg", description: "Grilled paneer roll." },
  { id: 703, restaurantId: 7, name: "Hakka Noodles", price: 189, rating: 4.6, reviews: 300, isVeg: true, category: "Noodles", image: "https://i.pinimg.com/1200x/c5/8f/d1/c58fd12b65ef692f88fc641a42eabc6c.jpg", description: "Classic veg noodles." },
  { id: 704, restaurantId: 7, name: "Gobi Manchurian", price: 169, rating: 4.5, reviews: 280, isVeg: true, category: "Manchurian", image: "https://i.pinimg.com/736x/d7/82/4d/d7824d306ff7f1b018924b3367a0bbf2.jpg", description: "Crispy gobi in manchurian sauce." },


  { id: 801, restaurantId: 8, name: "Fruit Salad", price: 199, rating: 4.8, reviews: 120, isVeg: true, category: "Fruit Salad", image: "https://i.pinimg.com/1200x/07/21/97/0721974009ef6a0a1d1dec301912caa1.jpg", description: "Fresh seasonal fruits." },
  { id: 802, restaurantId: 8, name: "Garden Veg Salad", price: 179, rating: 4.7, reviews: 150, isVeg: true, category: "Veg Salad", image: "https://i.pinimg.com/736x/b3/eb/b5/b3ebb53f1ef954ad353f05afa457dc51.jpg", description: "Exotic vegetable salad." },
  { id: 803, restaurantId: 8, name: "Boiled Eggs (4)", price: 89, rating: 4.6, reviews: 200, isVeg: false, category: "Boiled Egg", image: "https://i.pinimg.com/736x/2f/c3/f6/2fc3f6787b3bcbcac55a84df7fbc5a22.jpg", description: "Perfectly boiled eggs." },
  { id: 804, restaurantId: 8, name: "Moong Sprouts", price: 119, rating: 4.8, reviews: 90, isVeg: true, category: "Sprouts", image: "https://i.pinimg.com/736x/71/34/32/713432f14f6cbb70a232d3152d2eaeb8.jpg", description: "Nutritious moong sprouts." }
];
