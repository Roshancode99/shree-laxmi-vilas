export type Review = {
  name: string;
  badge?: string;
  when: string;
  spend?: string;
  text: string;
};

export const restaurant = {
  name: "Shree Laxmi Vilas Family Restaurant",
  phone: "098192 69169",
  phoneHref: "tel:+919819269169",
  address:
    "Hera Niwas, Daftary Road, Malkani Estate, Pushpa Park, Malad East, Mumbai, Maharashtra 400097",
  shortAddress: "Pushpa Park, Malad East, Mumbai",
  hours: "Open daily · Closes 1:00 AM",
  rating: 4.7,
  reviewCount: 1529,
  cuisine: "Indian · Chinese · Coastal",
  tags: ["All you can eat", "Private dining room", "Vegan options", "Family section", "Bar"],
  shareUrl: "https://share.google/JCt8M0KlfRMs0tRvR",
  mapsEmbed:
    "https://www.google.com/maps?q=Shree+Laxmi+Vilas+Family+Restaurant+Daftary+Road+Malad+East&output=embed",
  summary:
    "Diners love the delicious food — butter chicken and prawn biryani are highlights — and the wide variety of vegetarian options. Guests describe a beautiful, comfortable ambiance that's great for families and friends, with attentive, excellent service from the staff.",
};

export const reviews: Review[] = [
  {
    name: "Hitesh Khanvilkar",
    badge: "Local Guide · 55 reviews",
    when: "5 months ago",
    spend: "₹400–600",
    text: "Food at Laxmi Vilas is really good with authentic taste and fresh preparation. The atmosphere is pleasant and comfortable for families as well as groups.",
  },
  {
    name: "Shashin Acharya",
    when: "7 months ago",
    spend: "Dinner · ₹600–800",
    text: "Ambience was great, food taste was excellent. Service was awesome. They recommend rarely nice dishes as well — complimentary dessert and pan shot at the end was icing on the cake.",
  },
  {
    name: "Priyanka Shah",
    badge: "Local Guide",
    when: "6 months ago",
    spend: "Dinner · ₹600–800",
    text: "One of the best veg biryanis I've ever had! The flavors were rich, aromatic, and perfectly balanced. Generous portion, great presentation, every bite fresh.",
  },
  {
    name: "Ganesh Belnekar",
    when: "3 months ago",
    spend: "Dine in · ₹600–800",
    text: "Had a fantastic time at Shree Laxmi Vilas last night! Ambiance set a great mood — inviting and comfortable. Every dish was flavorful and well-prepared.",
  },
  {
    name: "Nikhil Ghosalkar",
    badge: "Local Guide · 24 reviews",
    when: "3 months ago",
    spend: "₹1,000–1,200",
    text: "Massive dinner feast and everything was delicious. The Prawns Fry (Red) was the highlight — super crispy and spicy. Pomfret Masala was fresh and full of flavor.",
  },
  {
    name: "Kalpesh Patel",
    when: "4 months ago",
    spend: "Dinner · ₹1,200–1,400",
    text: "Laxmi Vilas upstairs — best place to bring family. Great food at reasonable price, best service, big projector screen to watch sports. Highly recommend.",
  },
  {
    name: "Abhay Shedge",
    when: "a year ago",
    spend: "Lunch · ₹800–1,000",
    text: "A fantastic place for a great dining experience! Delicious food with rich flavors, excellent service, and a welcoming ambiance. The staff is courteous and the menu caters to all.",
  },
  {
    name: "Sandeep Kadam",
    badge: "Local Guide · 118 reviews",
    when: "10 months ago",
    spend: "Dine in · ₹800–1,000",
    text: "Ambience is the best part of this restaurant — comfortable seating, prompt service and quality food. A very nice place to chill with friends.",
  },
  {
    name: "Saniya",
    when: "3 months ago",
    spend: "₹400–600",
    text: "Really happy with the service provided by Shankar Yadav. He was courteous, attentive, and ensured everything was handled properly. Great experience overall.",
  },
  {
    name: "Tejas Kansara",
    badge: "Local Guide",
    when: "4 months ago",
    spend: "₹2,000+",
    text: "Nice and cozy, a great option to get your family too — and it's a non-smoking restaurant, which is the best part. Nice food and good choice of alcohol.",
  },
  {
    name: "Juilee Keny",
    when: "a year ago",
    spend: "Dinner · ₹400–600",
    text: "Best way to spend quality time with family and friends. The service is excellent — attentive without being intrusive. The entire staff worked seamlessly together.",
  },
  {
    name: "Sushma Poojari",
    when: "3 months ago",
    text: "The ambience is outstanding and aesthetic. The food quality is great. The staff is also very cooperative. Enjoyed here a lot.",
  },
];

export type MenuItem = { name: string; price: string; note?: string; veg?: boolean };

export const menu: Record<string, MenuItem[]> = {
  "Menu Highlights": [
    { name: "Pomfret Tandoori", price: "Popular", note: "Guest favourite" },
    { name: "Chicken Tandoori", price: "Popular" },
    { name: "Chicken Lollipop (Full)", price: "₹310" },
    { name: "Cake", price: "Popular", veg: true },
  ],
  Biryani: [
    { name: "Chicken Biryani", price: "₹320", note: "Malabar-style, coconut & saffron" },
    { name: "Chicken Tikka Biryani", price: "₹450" },
    { name: "Mutton Biryani", price: "₹450" },
    { name: "Prawns Biryani", price: "₹450" },
    { name: "Veg Biryani", price: "₹300", veg: true },
  ],
  Specials: [
    { name: "Chicken Reshmi Pasanda", price: "₹400", note: "Reshmi kabab in light yellow gravy" },
    { name: "Chicken Amritsari", price: "₹410", note: "Spicy · Hajari kabab, medium gravy" },
    { name: "Chicken Patiala", price: "₹410" },
    { name: "Chicken Maharaja", price: "₹410", note: "Two-gravy boneless chicken" },
    { name: "Murgh Musallam", price: "₹480" },
    { name: "Prawns Koliwada", price: "₹480" },
    { name: "Surmai Tawa Fry", price: "₹580" },
    { name: "Bangda Masala", price: "₹300" },
    { name: "Mandely Fry", price: "₹260" },
    { name: "Neer Dosa with Chicken Curry", price: "₹330" },
    { name: "Neer Dosa", price: "₹110", veg: true },
  ],
  "Veg Starters": [
    { name: "Paneer Peri Peri", price: "₹330", veg: true },
    { name: "Paneer Chilli", price: "₹340", veg: true },
    { name: "Paneer Crispy", price: "₹320", veg: true },
    { name: "Paneer Schezwan", price: "₹320", veg: true },
    { name: "Paneer Ginger", price: "₹320", veg: true },
    { name: "Paneer Garlic", price: "₹320", veg: true },
    { name: "Paneer Garlic Pepper", price: "₹320", veg: true },
    { name: "Paneer 65", price: "₹330", veg: true },
    { name: "Veg Lollipop", price: "₹220", veg: true },
    { name: "Veg Chilli", price: "₹280", veg: true },
    { name: "Veg Manchurian", price: "₹290", veg: true },
    { name: "Veg Garlic", price: "₹290", veg: true },
    { name: "Veg Ginger", price: "₹240", veg: true },
    { name: "Veg 65", price: "₹290", veg: true },
    { name: "Veg Schezwan", price: "₹300", veg: true },
    { name: "Mushroom Chilli", price: "₹320", veg: true },
    { name: "Mushroom Manchurian", price: "₹300", veg: true },
    { name: "Mushroom Ginger", price: "₹320", veg: true },
    { name: "Mushroom Schezwan", price: "₹300", veg: true },
    { name: "Mushroom 65", price: "₹300", veg: true },
  ],
  "Chicken Starters": [
    { name: "Chicken Lollipop (Full)", price: "₹310" },
    { name: "Chicken Lollipop Tandoori (10 pcs)", price: "₹430" },
    { name: "Chicken Apple (Full)", price: "₹370" },
    { name: "Chicken 65", price: "₹330" },
    { name: "Chicken Crispy", price: "₹350" },
    { name: "Chicken Chilli", price: "₹330" },
    { name: "Chicken Manchurian", price: "₹310" },
    { name: "Chicken Garlic", price: "₹350" },
    { name: "Chicken Ginger", price: "₹340" },
    { name: "Chicken Schezwan", price: "₹370" },
  ],
  "Egg Starters": [
    { name: "Egg Chilli", price: "₹260" },
    { name: "Egg Chinese Bhel", price: "₹220" },
  ],
  "Rice & Fried Rice": [
    { name: "Veg Fried Rice", price: "₹250", veg: true },
    { name: "Veg Manchurian Fried Rice", price: "₹330", veg: true },
    { name: "Veg Schezwan Fried Rice", price: "₹270", veg: true },
    { name: "Mushroom Fried Rice", price: "₹280", veg: true },
    { name: "Mushroom Schezwan Fried Rice", price: "₹300", veg: true },
    { name: "Rice Combination", price: "₹260", veg: true },
    { name: "Egg Fried Rice", price: "₹230" },
    { name: "Egg Schezwan Rice", price: "₹250" },
    { name: "Chicken Fried Rice", price: "₹250" },
    { name: "Chicken Schezwan Rice", price: "₹270" },
    { name: "Chicken Manchurian Rice", price: "₹320" },
    { name: "Chicken Manchurian Schezwan Rice", price: "₹340" },
    { name: "Mutton Fried Rice", price: "₹360" },
    { name: "Prawns Schezwan Rice", price: "₹380" },
    { name: "Mixed Fried Rice", price: "₹400", note: "Egg, chicken & prawns" },
  ],
  Noodles: [
    { name: "Veg Hakka Noodles", price: "₹230", veg: true },
    { name: "Veg Schezwan Noodles", price: "₹250", veg: true },
    { name: "Mushroom Noodles", price: "₹250", veg: true },
    { name: "Mushroom Schezwan Noodles", price: "₹280", veg: true },
    { name: "Paneer Schezwan Noodles", price: "₹280", veg: true },
    { name: "Veg Fried Noodles with Rice", price: "₹230", veg: true },
    { name: "Egg Noodles", price: "₹230" },
    { name: "Egg Schezwan Noodles", price: "₹250" },
    { name: "Chicken Hakka Noodles", price: "₹250" },
    { name: "Chicken Schezwan Noodles", price: "₹270" },
    { name: "Chicken Manchurian Noodles", price: "₹320" },
  ],
  Soups: [
    { name: "Veg Hot & Sour Soup", price: "₹195", veg: true },
    { name: "Veg Manchow Soup", price: "₹195", veg: true },
    { name: "Mushroom Soup", price: "₹220", veg: true },
    { name: "Chicken Clear Soup", price: "₹180" },
    { name: "Chicken Manchow Soup", price: "₹180" },
    { name: "Chicken Hot & Sour Soup", price: "₹180" },
  ],
  "Late Night & Sides": [
    { name: "Butter Pav", price: "₹18", veg: true },
    { name: "Chaas", price: "₹50", veg: true },
  ],
};
