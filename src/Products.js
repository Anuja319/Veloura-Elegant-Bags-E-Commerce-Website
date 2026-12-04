let AllProducts = [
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
    category: "EVERYDAY COLLECTION",
    name: "Urban Travel Backpack",
    price: 1199,
    description: "A comfortable backpack for daily adventures.",
    image:
      "https://images.unsplash.com/photo-1794843620084-978d1c21e5a8?q=80&w=687&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "WOMEN'S COLLECTION",
    name: "Elegant Mini Purse",
    price: 899,
    description: "A beautiful mini purse for special occasions.",
    image:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    category: "COLLEGE COLLECTION",
    name: "Classic College Bag",
    price: 1299,
    description: "A stylish and spacious bag for college.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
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

export { AllProducts, WomenProducts, EverydayProducts, CollegeProducts };
