let AllProducts = [
  // Women's Collection
  {
    id: 1,
    category: "WOMEN'S COLLECTION",
    name: "Classic Shoulder Bag",
    price: 1499,
    description: "An elegant shoulder bag for everyday style.",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    category: "WOMEN'S COLLECTION",
    name: "Elegant Mini Purse",
    price: 899,
    description: "A beautiful mini purse for special occasions.",
    image:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    category: "WOMEN'S COLLECTION",
    name: "Luxury Handbag",
    price: 1799,
    description: "A sophisticated handbag with a timeless design.",
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    category: "WOMEN'S COLLECTION",
    name: "Chic Crossbody Bag",
    price: 1299,
    description: "A stylish crossbody bag for casual outings.",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    category: "WOMEN'S COLLECTION",
    name: "Floral Fashion Bag",
    price: 1599,
    description: "A fashionable bag to complement your look.",
    image:
      "https://plus.unsplash.com/premium_photo-1746637011338-7c7e45d4da20?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 6,
    category: "WOMEN'S COLLECTION",
    name: "Elegant Evening Clutch",
    price: 999,
    description: "A compact clutch for parties and celebrations.",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=701&q=85",
  },

  // Everyday Collection
  {
    id: 7,
    category: "EVERYDAY COLLECTION",
    name: "Urban Travel Backpack",
    price: 1199,
    description: "A comfortable backpack for daily adventures.",
    image:
      "https://images.unsplash.com/photo-1794843620084-978d1c21e5a8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 8,
    category: "EVERYDAY COLLECTION",
    name: "Classic Tote Bag",
    price: 1299,
    description: "A spacious tote bag for everyday essentials.",
    image:
      "https://images.unsplash.com/photo-1661347365610-db397384e3a6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 9,
    category: "EVERYDAY COLLECTION",
    name: "Casual Sling Bag",
    price: 799,
    description: "A lightweight sling bag for daily use.",
    image:
      "https://images.unsplash.com/photo-1681747685985-a401c271156c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 10,
    category: "EVERYDAY COLLECTION",
    name: "Minimalist Laptop Bag",
    price: 1699,
    description: "A practical bag for work and daily essentials.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 11,
    category: "EVERYDAY COLLECTION",
    name: "Daily Carry Bag",
    price: 1099,
    description: "A versatile bag for your everyday routine.",
    image:
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 12,
    category: "EVERYDAY COLLECTION",
    name: "Weekend Duffle Bag",
    price: 1899,
    description: "A spacious companion for short weekend trips.",
    image:
      "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=85",
  },

  // College Collection
  {
    id: 13,
    category: "COLLEGE COLLECTION",
    name: "Classic College Bag",
    price: 1299,
    description: "A stylish and spacious bag for college.",
    image:
      "https://images.unsplash.com/photo-1622560481979-f5b0174242a0?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 14,
    category: "COLLEGE COLLECTION",
    name: "Student Laptop Backpack",
    price: 1499,
    description: "A convenient backpack for books and laptops.",
    image:
      "https://images.unsplash.com/photo-1591534577302-1696205bb2bc?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 15,
    category: "COLLEGE COLLECTION",
    name: "Trendy College Tote",
    price: 999,
    description: "A trendy tote bag for everyday campus life.",
    image:
      "https://images.unsplash.com/photo-1624687943971-e86af76d57de?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 16,
    category: "COLLEGE COLLECTION",
    name: "Multi-Pocket Backpack",
    price: 1399,
    description: "A practical backpack with plenty of storage.",
    image:
      "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=701&q=85",
  },
  {
    id: 17,
    category: "COLLEGE COLLECTION",
    name: "Casual School Backpack",
    price: 1099,
    description: "A comfortable backpack for classes and travel.",
    image:
      "https://images.unsplash.com/photo-1622560481156-01fc7e1693e6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 18,
    category: "COLLEGE COLLECTION",
    name: "Modern Messenger Bag",
    price: 1199,
    description: "A smart messenger bag for your college essentials.",
    image:
      "https://images.unsplash.com/photo-1657603738389-951c374b740c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },

  {
    id: 19,
    category: "TRAVEL COLLECTION",
    name: "Large Travel Duffel Bag",
    price: 2499,
    description: "Spacious duffel bag for long journeys.",
    image:
      "https://images.unsplash.com/photo-1525103504173-8dc1582c7430?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 20,
    category: "TRAVEL COLLECTION",
    name: "Travel Trolley Bag",
    price: 3999,
    description: "Stylish trolley bag for comfortable travel.",
    image:
      "https://images.unsplash.com/photo-1564209906116-fb6887675069?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 21,
    category: "TRAVEL COLLECTION",
    name: "Travel Backpack",
    price: 1899,
    description: "Comfortable backpack for every adventure.",
    image:
      "https://images.unsplash.com/photo-1622260614927-208cfe3f5cfd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 22,
    category: "TRAVEL COLLECTION",
    name: "Weekend Travel Bag",
    price: 2199,
    description: "Perfect bag for short weekend trips.",
    image:
      "https://images.unsplash.com/photo-1448582649076-3981753123b5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 23,
    category: "TRAVEL COLLECTION",
    name: "Cabin Luggage Bag",
    price: 3499,
    description: "Compact luggage for flight journeys.",
    image:
      "https://plus.unsplash.com/premium_photo-1679423809012-ae2644878403?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 24,
    category: "TRAVEL COLLECTION",
    name: "Travel Organizer Bag",
    price: 999,
    description: "Keep your travel essentials organized.",
    image:
      "https://images.unsplash.com/photo-1764266021885-7bd65102a5ea?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

let WomenProducts = AllProducts.filter(
  (product) => product.category === "WOMEN'S COLLECTION",
);

let EverydayProducts = AllProducts.filter(
  (product) => product.category === "EVERYDAY COLLECTION",
);

let CollegeProducts = AllProducts.filter(
  (product) => product.category === "COLLEGE COLLECTION",
);

let TravelProducts = AllProducts.filter(
  (product) => product.category === "TRAVEL COLLECTION",
);

export {
  AllProducts,
  WomenProducts,
  EverydayProducts,
  CollegeProducts,
  TravelProducts,
};
