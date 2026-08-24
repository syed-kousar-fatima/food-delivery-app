import React from 'react';
import { 
  Heart, Sparkles, Music, Star, Briefcase, Users, 
  Zap, Smile, Cake, Baby, Coffee, 
  Flame, Utensils, LayoutGrid, GlassWater, 
  ShieldCheck, Clock, Gem
} from 'lucide-react';

export const serviceDetailsData = {
  "Wedding Catering": {
    image: "https://i.pinimg.com/1200x/ff/07/66/ff07663edd84e545b2d69e46ced20563.jpg",
    heading: "Elegant Wedding Catering for Your Perfect Celebration",
    description: "Your wedding is one of life's most cherished celebrations. Our services combine exquisite cuisine, elegant presentation, and professional hospitality to create a seamless dining experience.",
    subServices: [
      { title: "Engagement Ceremony", icon: <Heart size={20} />, desc: "Celebrate your new beginning with beautifully crafted menus." },
      { title: "Mehendi & Haldi", icon: <Sparkles size={20} />, desc: "Vibrant flavors and live food counters for pre-wedding festivities." },
      { title: "Wedding Reception", icon: <Star size={20} />, desc: "Luxurious buffet spreads and impeccable service for your guests." }
    ],
    menu: [
      { category: "Starters", items: ["Paneer Tikka", "Mutton Seekh Kebab", "Chicken Malai Tikka", "Crispy Corn"] },
      { category: "Main Course", items: ["Shahi Paneer", "Butter Chicken", "Dal Makhani", "Mutton Rogan Josh"] },
      { category: "Desserts", items: ["Gulab Jamun", "Rasmalai", "Shahi Tukda", "Moong Dal Halwa"] }
    ],
    included: ["Multi-Cuisine Menus", "Live Food Counters", "Professional Staff", "Elegant Presentation", "Hygiene Assurance"],
    stats: [{ label: "Weddings", value: "500+" }, { label: "Guests", value: "50k+" }, { label: "Satisfaction", value: "99%" }]
  },
  "Engagement Catering": {
    image: "https://i.pinimg.com/736x/7c/31/f5/7c31f50646d0cd12a31fd973a47fb3d5.jpg",
    heading: "Celebrate Your Love Story with Gourmet Excellence",
    description: "The engagement marks the start of a beautiful journey. We provide sophisticated appetizers and intimate dining setups that reflect the romance of the occasion.",
    subServices: [
      { title: "Ring Ceremony", icon: <Gem size={20} />, desc: "Plated appetizers served during the official ceremony." },
      { title: "Cocktail Hour", icon: <GlassWater size={20} />, desc: "Signature mocktails and fusion finger foods." },
      { title: "Family Feast", icon: <Users size={20} />, desc: "Sit-down traditional dinner for close family members." }
    ],
    menu: [
      { category: "Fusion Bites", items: ["Chili Cheese Toast", "Mini Tacos", "Stuffed Mushrooms", "Spring Rolls"] },
      { category: "Plated Entrees", items: ["Truffle Risotto", "Paneer Lababdar", "Lemon Garlic Fish", "Herb Chicken"] },
      { category: "Sweet Ending", items: ["French Macarons", "Mini Fruit Tarts", "Chocolate Truffles", "Baklava"] }
    ],
    included: ["Bespoke Appetizers", "Themed Decor", "Premium Cutlery", "Uniformed Servers", "Customized Drinks"],
    stats: [{ label: "Ceremonies", value: "300+" }, { label: "Custom Menus", value: "100%" }, { label: "Rating", value: "4.9/5" }]
  },
  "Corporate Events": {
    image: "https://i.pinimg.com/736x/19/00/97/1900972083dcd46ca88666a24e0a4311.jpg",
    heading: "Professional Catering for Business Excellence",
    description: "From high-stakes board meetings to grand annual galas, we deliver punctual and high-quality catering that upholds your company's prestige.",
    subServices: [
      { title: "Executive Lunch", icon: <Briefcase size={20} />, desc: "Healthy and balanced meals for productive business days." },
      { title: "Conferences", icon: <Users size={20} />, desc: "Efficient buffet service for large-scale corporate gatherings." },
      { title: "Product Launches", icon: <Zap size={20} />, desc: "Innovative food concepts that match your brand's identity." }
    ],
    menu: [
      { category: "Box Meals", items: ["Assorted Wraps", "Club Sandwiches", "Salad Jars", "Fruit Bowls"] },
      { category: "High Tea", items: ["Mini Samosas", "Vegetable Quiche", "Oatmeal Cookies", "Masala Chai"] },
      { category: "Buffet", items: ["Mixed Veg Curry", "Jeera Rice", "Roti Basket", "Fruit Custard"] }
    ],
    included: ["Packed Meal Options", "Coffee Stations", "Punctual Delivery", "Dietary Labeling", "Professional Setup"],
    stats: [{ label: "Companies", value: "200+" }, { label: "Events", value: "1k+" }, { label: "Repeat Clients", value: "85%" }]
  },
  "Birthday Parties": {
    image: "https://i.pinimg.com/736x/84/cd/21/84cd2148e4f72b4755ec59e9d9919d4e.jpg",
    heading: "Fun & Flavorful Catering for All Ages",
    description: "Make every birthday special with menus designed for joy. We offer everything from kids' favorites to sophisticated gourmet platters for adults.",
    subServices: [
      { title: "Themed Cakes", icon: <Cake size={20} />, desc: "Custom designed cakes that serve as the party's centerpiece." },
      { title: "Kids Corner", icon: <Smile size={20} />, desc: "Healthy and fun snacks designed specifically for children." },
      { title: "Live Popcorn", icon: <Sparkles size={20} />, desc: "Interactive snack stations for a carnival atmosphere." }
    ],
    menu: [
      { category: "Kids Favorites", items: ["Mini Burgers", "French Fries", "Potato Smileys", "Pasta Alfredo"] },
      { category: "Snacks", items: ["Spring Rolls", "Honey Chilli Potato", "Chicken Nuggets", "Pizza Slices"] },
      { category: "Sweet Treats", items: ["Chocolate Fountain", "Assorted Cupcakes", "Ice Cream", "Warm Brownies"] }
    ],
    included: ["Theme Planning", "Cake Cutting Setup", "Colorful Displays", "Friendly Staff", "Quick Cleanup"],
    stats: [{ label: "Parties", value: "800+" }, { label: "Themes", value: "50+" }, { label: "Smiles", value: "100%" }]
  },
  "Baby Shower Catering": {
    image: "https://i.pinimg.com/736x/ed/2a/99/ed2a99b4e34cce8c5d5ff25ebea9c264.jpg",
    heading: "Memorable Welcome Celebrations with Royal Taste",
    description: "A gentle and joyful occasion deserves the finest touch. Our baby shower catering features light, refreshing, and beautifully presented delicacies.",
    subServices: [
      { title: "High Tea", icon: <Coffee size={20} />, desc: "Elegant tea service with artisanal sandwiches and scones." },
      { title: "Dessert Bar", icon: <Cake size={20} />, desc: "A sweet spread of cupcakes, macarons, and fruit tarts." },
      { title: "Mocktail Station", icon: <GlassWater size={20} />, desc: "Refreshing fruit-infused drinks for the mother-to-be." }
    ],
    menu: [
      { category: "Finger Sandwiches", items: ["Cucumber Mint", "Smoked Salmon", "Egg Salad", "Cream Cheese"] },
      { category: "Sweet Treats", items: ["Blueberry Cupcakes", "Mini Pavlova", "Red Velvet Jars", "Macarons"] },
      { category: "Refreshments", items: ["Pink Lemonade", "Iced Herbal Tea", "Fruit Infused Water", "Virgin Mojito"] }
    ],
    included: ["Floral Presentation", "Gentle Flavors", "Themed Sweets", "Attentive Service", "Photo-ready Setup"],
    stats: [{ label: "Events", value: "150+" }, { label: "Themes", value: "20+" }, { label: "Happiness", value: "High" }]
  },
  "Live Food Stations": {
    image: "https://i.pinimg.com/736x/3e/dc/1a/3edc1a6e1fcd018500a6e887a44717c9.jpg",
    heading: "Interactive Culinary Experiences in Real-Time",
    description: "Bring the kitchen to your guests. Our live stations provide entertainment and the freshest possible food, customized to individual tastes.",
    subServices: [
      { title: "BBQ Grill", icon: <Flame size={20} />, desc: "Sizzling meats and vegetables grilled live on charcoal." },
      { title: "Pasta Bar", icon: <Utensils size={20} />, desc: "Custom pasta dishes made with your choice of sauces and toppings." },
      { title: "Chaat Corner", icon: <Sparkles size={20} />, desc: "Authentic Indian street food prepared with hygiene and flair." }
    ],
    menu: [
      { category: "Tandoor Live", items: ["Paneer Tikka", "Soya Chaap", "Chicken Tikka", "Fish Tikka"] },
      { category: "Continental", items: ["Live Pasta", "Thin Crust Pizza", "Nachos with Salsa", "Stir Fry Veggies"] },
      { category: "Street Food", items: ["Pani Puri", "Aloo Tikki", "Pav Bhaji", "Assorted Chaat"] }
    ],
    included: ["Expert Chefs", "Fresh Prep", "Interactive Service", "Modern Equipment", "Aromatic Experience"],
    stats: [{ label: "Stations", value: "12+" }, { label: "Cuisines", value: "Global" }, { label: "Chef Skills", value: "Elite" }]
  },
  "Outdoor & BBQ": {
    image: "https://i.pinimg.com/236x/94/20/97/942097ade590790fc0e9854c347e29ed.jpg",
    heading: "Fresh Grills and Open-Air Dining Perfection",
    description: "Perfect for garden parties and lawn events. We bring professional grilling equipment and rustic setups to create a relaxed yet royal outdoor vibe.",
    subServices: [
      { title: "Steak House", icon: <Flame size={20} />, desc: "Premium cuts of meat grilled to your exact preference." },
      { title: "Picnic Spreads", icon: <LayoutGrid size={20} />, desc: "Casual yet elegant cold cuts, cheeses, and fresh breads." },
      { title: "Lawn Bar", icon: <GlassWater size={20} />, desc: "Chilled beverages served under the open sky." }
    ],
    menu: [
      { category: "From the Grill", items: ["Peri Peri Chicken", "Grilled Pineapple", "Lamb Chops", "BBQ Ribs"] },
      { category: "Fresh Salads", items: ["Caesar Salad", "Greek Salad", "Classic Coleslaw", "Potato Salad"] },
      { category: "Sides", items: ["Garlic Bread", "Corn on the Cob", "Grilled Veggies", "Baked Beans"] }
    ],
    included: ["Weather-proof Setup", "Grill Masters", "Outdoor Decor", "Cleanup Service", "Safety Protocols"],
    stats: [{ label: "Lawn Events", value: "250+" }, { label: "Grill Types", value: "5+" }, { label: "Freshness", value: "100%" }]
  },
  "Buffet Service": {
    image: "https://i.pinimg.com/1200x/99/fb/de/99fbdee8763bd337939e5719f1a18353.jpg",
    heading: "Luxurious Buffet Spreads for Grand Gatherings",
    description: "Our signature buffet service offers a wide variety of global cuisines, presented with artistic flair and kept at perfect temperatures throughout your event.",
    subServices: [
      { title: "Global Menu", icon: <LayoutGrid size={20} />, desc: "A mix of Indian, Continental, and Oriental favorites." },
      { title: "Salad Bar", icon: <Sparkles size={20} />, desc: "Fresh organic greens with artisanal dressings." },
      { title: "Main Course", icon: <Utensils size={20} />, desc: "Rich gravies, aromatic rices, and diverse bread baskets." }
    ],
    menu: [
      { category: "Global Flavors", items: ["Thai Green Curry", "Hakka Noodles", "Veg Lasagna", "Stir Fry Chicken"] },
      { category: "Indian Classics", items: ["Dal Tadka", "Jeera Rice", "Paneer Butter Masala", "Chicken Curry"] },
      { category: "Sweet Platter", items: ["Moong Dal Halwa", "Phirni", "Fruit Custard", "Ice Cream"] }
    ],
    included: ["Chafing Dishes", "Menu Cards", "Heated Service", "Refill Management", "Elegant Linens"],
    stats: [{ label: "Dishes", value: "50+" }, { label: "Guest Capacity", value: "5000" }, { label: "Quality", value: "Premium" }]
  },
  "Cocktail & Bar": {
    image: "https://i.pinimg.com/1200x/6c/e9/b0/6ce9b0724299b96628332322a314b2f5.jpg",
    heading: "Exquisite Mixology and Professional Bar Service",
    description: "Elevate your party with our professional bartenders and signature drink menus. We handle everything from glassware to premium garnishes.",
    subServices: [
      { title: "Mixology Lab", icon: <GlassWater size={20} />, desc: "Creative cocktails made with premium spirits and fresh fruits." },
      { title: "Mocktail Bar", icon: <Sparkles size={20} />, desc: "Sophisticated non-alcoholic drinks for all guests." },
      { title: "Wine Service", icon: <Star size={20} />, desc: "Curated wine selections served at the ideal temperature." }
    ],
    menu: [
      { category: "Signature Cocktails", items: ["Royal Martini", "Gold Mojito", "Spiced Daiquiri", "Old Fashioned"] },
      { category: "Gourmet Nibbles", items: ["Cheese Platter", "Spiced Nuts", "Olives & Pickles", "Mini Bruschettas"] },
      { category: "Mocktail Craft", items: ["Virgin Sangria", "Blue Lagoon", "Watermelon Cooler", "Peach Iced Tea"] }
    ],
    included: ["Glassware", "Ice Supply", "Licensed Mixologists", "Bar Decor", "Garnish Selection"],
    stats: [{ label: "Recipes", value: "100+" }, { label: "Bartenders", value: "20+" }, { label: "Vibe", value: "Elite" }]
  },
  "Private Dining": {
    image: "https://i.pinimg.com/736x/7d/f2/cf/7df2cfb1b9342b33e79c58702d75ab14.jpg",
    heading: "Intimate Chef-Curated Experiences at Your Home",
    description: "Experience fine dining in the comfort of your own space. Our private dining service includes a dedicated chef and server for a truly personal meal.",
    subServices: [
      { title: "Chef's Table", icon: <Utensils size={20} />, desc: "A multi-course tasting menu explained by the chef." },
      { title: "Candlelight Dinner", icon: <Heart size={20} />, desc: "Romantic setups for anniversaries and special dates." },
      { title: "Gourmet Brunch", icon: <Coffee size={20} />, desc: "Lazy Sunday spreads with premium ingredients." }
    ],
    menu: [
      { category: "Amuse Bouche", items: ["Chef's Daily Special", "Gazpacho Shot", "Truffle Arancini"] },
      { category: "Entrées", items: ["Lamb Chops", "Pan Seared Sea Bass", "Wild Mushroom Risotto", "Duck Confit"] },
      { category: "Finishing Touch", items: ["Mango Sorbet", "Chocolate Soufflé", "Creme Brulee", "Cheese Board"] }
    ],
    included: ["Personal Chef", "Table Setting", "Kitchen Cleanup", "Ingredient Sourcing", "Custom Pairing"],
    stats: [{ label: "Private Dinners", value: "400+" }, { label: "Chef Years", value: "15+" }, { label: "Privacy", value: "100%" }]
  },
  "Event Staffing": {
    image: "https://i.pinimg.com/1200x/53/83/b2/5383b2f8d8c9371adff2875ab6fb2c78.jpg",
    heading: "Professional Hospitality Staff for Seamless Events",
    description: "The secret to a great event is the people behind it. Our trained hospitality professionals ensure your guests are treated with royal courtesy.",
    subServices: [
      { title: "Uniformed Servers", icon: <Users size={20} />, desc: "Courteous staff trained in high-end service etiquette." },
      { title: "Event Managers", icon: <ShieldCheck size={20} />, desc: "On-site coordinators to handle every catering logistical detail." },
      { title: "Kitchen Support", icon: <Clock size={20} />, desc: "Efficient back-end staff to keep the food flowing smoothly." }
    ],
    menu: [
      { category: "Service Styles", items: ["Plated Service", "Synchronized Service", "Butler Passed", "Buffet Support"] },
      { category: "Welcome Rituals", items: ["Warm Scented Towels", "Refreshing Spritz", "Welcome Garlands"] },
      { category: "Late Night Bites", items: ["Mini Sliders", "Coffee & Tea", "Warm Cookies"] }
    ],
    included: ["Uniformed Appearance", "Etiquette Training", "On-site Supervision", "Flexible Hours", "Punctuality"],
    stats: [{ label: "Staff Count", value: "100+" }, { label: "Training", value: "Certified" }, { label: "Reliability", value: "100%" }]
  },
  "Dessert Tables": {
    image: "https://i.pinimg.com/736x/bd/e0/83/bde0838d364903f96c46b08bda4bdb91.jpg",
    heading: "A Sweet Finale with Artisanal Dessert Displays",
    description: "End your event on a high note. Our dessert tables are visual masterpieces featuring a mix of traditional Indian sweets and modern pastries.",
    subServices: [
      { title: "Pastry Gallery", icon: <Cake size={20} />, desc: "Mini cheesecakes, brownies, and artisanal tarts." },
      { title: "Indian Mithai", icon: <Sparkles size={20} />, desc: "Premium gulab jamuns, rasmalais, and seasonal halwas." },
      { title: "Chocolate Fountain", icon: <Star size={20} />, desc: "Cascading chocolate with fresh fruit and marshmallow skewers." }
    ],
    menu: [
      { category: "Artisanal Pastries", items: ["Chocolate Eclairs", "Lemon Meringue Tarts", "Red Velvet Jars", "Macarons"] },
      { category: "Royal Mithai", items: ["Kaju Katli", "Motichoor Ladoo", "Kesar Pista Barfi", "Gajar Halwa"] },
      { category: "Interactive", items: ["Live Waffle Station", "Custom Ice Cream Bar", "Cotton Candy", "Choco Fountain"] }
    ],
    included: ["Sweet Table Decor", "Tiered Displays", "Fresh Baking", "Customized Labels", "Dessert Servers"],
    stats: [{ label: "Varieties", value: "30+" }, { label: "Freshness", value: "Daily" }, { label: "Design", value: "Bespoke" }]
  }
};
