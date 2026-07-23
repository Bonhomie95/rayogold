// Demo content shown when MongoDB is not yet configured, so the design can be
// previewed immediately. Images are royalty-free Unsplash photos.

export const sampleCategories = [
  { _id: "c1", name: "Necklaces", order: 0 },
  { _id: "c2", name: "Earrings", order: 1 },
  { _id: "c3", name: "Bracelets", order: 2 },
  { _id: "c4", name: "Rings", order: 3 },
];

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

export const sampleProducts = [
  {
    _id: "p1",
    name: "Aurelia Chain Necklace",
    category: "Necklaces",
    description: "18k gold-tone rope chain with a delicate lobster clasp.",
    images: [
      { url: img("photo-1599643478518-a784e5dc4c8f"), publicId: "" },
      { url: img("photo-1611085583191-a3b181a88401"), publicId: "" },
    ],
    featured: true,
    order: 0,
  },
  {
    _id: "p2",
    name: "Solene Hoop Earrings",
    category: "Earrings",
    description: "Lightweight textured hoops that catch the light beautifully.",
    images: [{ url: img("photo-1535632066927-ab7c9ab60908"), publicId: "" }],
    featured: true,
    order: 1,
  },
  {
    _id: "p3",
    name: "Mirabel Tennis Bracelet",
    category: "Bracelets",
    description: "A row of shimmering stones set in warm gold.",
    images: [{ url: img("photo-1611652022419-a9419f74343d"), publicId: "" }],
    order: 2,
  },
  {
    _id: "p4",
    name: "Celeste Signet Ring",
    category: "Rings",
    description: "",
    images: [{ url: img("photo-1605100804763-247f67b3557e"), publicId: "" }],
    order: 3,
  },
  {
    _id: "p5",
    name: "Odette Pendant",
    category: "Necklaces",
    description: "A dainty pendant on a fine adjustable chain.",
    images: [{ url: img("photo-1515562141207-7a88fb7ce338"), publicId: "" }],
    order: 4,
  },
  {
    _id: "p6",
    name: "Liora Stud Set",
    category: "Earrings",
    description: "",
    images: [{ url: img("photo-1596944924616-7b38e7cfac36"), publicId: "" }],
    order: 5,
  },
];
