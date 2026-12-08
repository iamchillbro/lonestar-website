/*
  THE LONE STAR — MENU DATA
  ---------------------------------------------------------------
  To update a price: change the number after `price:`.
  To add a dish: copy one { ... } line inside the right category.
  `img` is the file name in img/dishes/ (without -600/-1200.webp). Leave it out if there is no photo.
  `only: "ctg"` or `only: "dhaka"` shows a dish or category at one branch only.
  Prices are in BDT. 5% VAT applies on top (shown as "+").
*/

const LOCATIONS = {
  dhaka: {
    id: "dhaka",
    name: "Dhanmondi",
    city: "Dhaka",
    address: "2nd Floor, House 99, Road 11/A, Satmasjid Road, Dhanmondi, Dhaka 1209",
    hours: "Open every day · 12 PM – 2 AM",
    phone: "01810035180",
    phoneIntl: "+8801810035180",
    facebook: "https://www.facebook.com/steakatlonestar",
    maps: "https://www.google.com/maps/search/?api=1&query=The+Lone+Star+Steakhouse+Satmasjid+Road+Dhanmondi+Dhaka",
  },
  ctg: {
    id: "ctg",
    name: "Nasirabad",
    city: "Chittagong",
    address: "5th Floor, 94 Eves Center (the Chillox building), Road 3, Nasirabad Housing Society, Chittagong",
    hours: "Open every day · 11 AM – 2 AM",
    phone: "01318222986",
    phoneIntl: "+8801318222986",
    facebook: "https://www.facebook.com/steakatlonestar.chittagong",
    maps: "https://www.google.com/maps/search/?api=1&query=Eves+Center+Road+3+Nasirabad+Housing+Society+Chittagong",
  },
};

const SIDES = ["Mashed Potato", "Coleslaw", "Cream Vegetable", "Mexican Rice", "Creamed Spinach",
  "Sautéed Mushroom", "Sweet Corn", "Sautéed Vegetables", "Seafood Rice"];
const SAUCES = ["Pepper Sauce", "Rosemary Sauce", "Mushroom Sauce", "Cheese Sauce", "Garlic Sauce",
  "Peppercorn Sauce", "BBQ Sauce", "Onion Gravy", "Mexican Sauce"];

const MENU = [
  {
    id: "specials", title: "Chittagong Specials", only: "ctg",
    note: "Platters available at our Chittagong branch only.",
    items: [
      { name: "Ultimate Chicken Delight", price: 980, img: "ctg-ultimate-delight-chicken",
        desc: "2 pcs Dory Fish Finger · 2 pcs Chicken Lollipop · 1 pc Spicy Chicken · 1 pc Alfredo Chicken · Tandoori Rice · any 1 sauce" },
      { name: "The Rustic Feast", price: 880, img: "ctg-rustic-feast",
        desc: "2 pcs Chicken Tenders · 2 pcs BBQ Wings · 1 pc Chicken BBQ Rustic · 3 pcs Prawn on Stick · Mexican Rice · any 1 sauce" },
      { name: "The Steakhouse Feast", price: 1990, img: "ctg-steakhouse-feast",
        desc: "1 pc BBQ Chicken Rustic · 2 pcs Grilled Tiger Prawn · T-Bone Steak 200g · Sweet Corn · Tandoori Rice · any 1 sauce" },
      { name: "The Steakhouse Classic", price: 1580, img: "ctg-steakhouse-classic",
        desc: "2 pcs Calamari Rings · Sirloin Steak 150g · Sautéed Vegetables · Mexican Rice · any 1 sauce" },
    ],
  },
  {
    id: "lunch", title: "Lunch Deals", only: "dhaka", note: "Available at our Dhanmondi branch.",
    items: [
      { name: "Jamaican Chicken", price: 499, img: "d499-jamaican" },
      { name: "Mexican Chicken", price: 499, img: "d499-mexican" },
      { name: "Peri Peri Chicken", price: 499, img: "d499-peri" },
      { name: "Parmesan Chicken", price: 499, img: "d499-parmesan" },
    ],
  },
  {
    id: "deals", title: "499 Deals", only: "ctg", note: "Available at our Chittagong branch.",
    items: [
      { name: "Smokey Seared Chicken", price: 499, img: "d499-smoky" },
      { name: "Parmesan Chicken", price: 499, img: "d499-parmesan" },
      { name: "Peri Peri Chicken", price: 499, img: "d499-peri" },
      { name: "Grilled Chicken Skewers", price: 499, img: "d499-skewers" },
      { name: "Mediterranean Fusion", price: 499, img: "d499-medit" },
      { name: "Caribbean Chicken", price: 499, img: "d499-carib" },
      { name: "Green Grove Chicken", price: 499, img: "d499-green" },
      { name: "Jamaican Chicken", price: 499, img: "d499-jamaican" },
      { name: "Polo Ala Chicken", price: 499, img: "d499-polo" },
      { name: "Mexican Chicken", price: 499, img: "d499-mexican" },
    ],
  },
  {
    id: "mega", title: "Mega Meals", note: "Built to share, with your choice of house sides and sauces.", withSides: true,
    items: [
      { name: "Marrow Royal (Reloaded)", note: "With any 3 sides & any 4 sauces", price: 5990, img: "marrow-royal",
        desc: "Beef Chorizos (2 pcs) · Sirloin Steak · Rump Steak · Bone Marrow · Beef Brisket · Denver Steak · Beef Cheese & Mushroom · Mexican Beef" },
      { name: "Steakhouse Supreme", note: "With any 2 sides & any 2 sauces", price: 3890, img: "steakhouse-supreme",
        desc: "Beef Brisket (500 gm) · Grilled King Prawn · Peri Peri Chicken · Cheesy Bacon Fries · Rump Steak · Lemon Butter Fish · Calamari Rings" },
      { name: "Grill Bonanza", note: "With any 2 sides & any 2 sauces", price: 2990, img: "grill-bonanza",
        desc: "Canadian Bacon (2 pcs) · Spare Ribs · Jumbo Prawn Thermidor · Caribbean Chicken · Moroccan Chicken · Grilled Tiger Prawn (2 pcs) · Grilled Chicken Tenders (2 pcs)" },
    ],
  },
  {
    id: "platters", title: "Platters", note: "Single-plate platters, each with one sauce.",
    items: [
      { name: "Chicken, Prawn & More", price: 899, img: "chicken-prawn-more",
        desc: "Tandoori Chicken · 6 Prawns · 2 Chicken Lollipops · Mexican Rice · Mashed Potato" },
      { name: "Devour Feast", price: 1050, img: "devour-feast",
        desc: "Beef Bulgogi · 2 pcs Grilled Tiger Prawn · Cheesy Mushroom · Lone Star Special Rice · Mashed Potato · cheesy sauce" },
      { name: "Beef Teriyaki", price: 1100, img: "beef-teriyaki",
        desc: "Basil Beef · 6 pcs Prawn · Mexican Rice · Sautéed Vegetable · Cheesy Mushroom · any 1 sauce" },
    ],
  },
  {
    id: "appetizers", title: "Appetizers",
    items: [
      { name: "Cheesy Loaded Fries", price: 550, img: "loaded-fries" },
      { name: "Dory Fish Fingers", price: 750, img: "dory-fish-fingers",
        desc: "Fried dory with a panko crust, served with fries and house tartar sauce." },
      { name: "Seafood Chowder", price: 480, img: "seafood-chowder",
        desc: "Rich, creamy soup with salmon bits and chopped shrimp, with soft garlic bread." },
      { name: "Cream of Mushroom Soup", price: 460, img: "mushroom-soup",
        desc: "A warm, creamy bowl with tender mushroom pieces, with soft garlic bread." },
      { name: "Oxtail Soup", price: 620, img: "oxtail-soup" },
      { name: "Grilled Chorizos", price: 490, img: "chorizos",
        desc: "2 beef and 2 chicken chorizos, fresh off the grill." },
      { name: "Grilled Lamb Sausage", price: 885, img: "lamb-sausage",
        desc: "Delicious lamb sausages, fresh off the grill." },
      { name: "Calamari Rings", note: "8 pcs", price: 650, img: "calamari-rings" },
      { name: "Calamari Bites", price: 530, img: "calamari-bites" },
      { name: "Prawn Tempura", price: 720, img: "prawn-tempura" },
      { name: "Cabbage Roll", priceText: "Chicken 490+ · Prawn 590+", img: "cabbage-roll" },
      { name: "Cheesy Meatball with Garlic Bread", price: 620, img: "cheesy-meatball" },
      { name: "Charred Tenders", note: "Chicken or Beef", price: 540, img: "charred-tenders" },
    ],
  },
  {
    id: "steak", title: "Steak", note: "Every steak comes with any 2 sides and 2 sauces.", withSides: true,
    items: [
      { name: "Porterhouse Steak", note: "600g", price: 4980, img: "porterhouse",
        desc: "The “king of the steakhouse” — known for its size and big, beefy flavour." },
      { name: "Bone-In Ribeye Steak", note: "500g", price: 3590, img: "bone-in-ribeye",
        desc: "The bone insulates the meat as it cooks, keeping it moist and juicy with all the flavour of ribeye." },
      { name: "Tomahawk Steak", note: "500g", price: 3380, img: "tomahawk",
        desc: "A marvel to look at, and absolutely delicious." },
      { name: "T-Bone Steak", note: "350g", price: 2690, img: "t-bone",
        desc: "Two cuts in one — the strip and the tenderloin — joined by the telltale T-shaped bone." },
      { name: "Tenderloin Steak", note: "300g", price: 2980, img: "tenderloin",
        desc: "The most tender of steaks, and an adventure into meat itself." },
      { name: "Ribeye Steak", note: "300g", price: 2580, img: "ribeye",
        desc: "Grilled and seared for a crisp crust while the inside stays juicy and tender." },
      { name: "Sirloin Steak", note: "300g", price: 2485, img: "sirloin",
        desc: "Butter-tender beef with the best balance of tenderness, juiciness and flavour." },
    ],
  },
  {
    id: "ribs", title: "Ribs", note: "Spare Ribs and Baby Ribs come with any 2 sides and 2 sauces.",
    items: [
      { name: "Short Ribs", price: 1980, img: "short-ribs" },
      { name: "Spare Ribs", price: 3250, img: "spare-ribs",
        desc: "Juicy, fall-off-the-bone tender, well seasoned, saucy and sticky." },
      { name: "Baby Ribs", price: 2670, img: "baby-ribs",
        desc: "Oven-baked beef ribs, slow cooked until they fall off the bone, then baked in sticky barbecue sauce." },
    ],
  },
  {
    id: "beef", title: "Beef",
    items: [
      { name: "Brisket Platter for 2", price: 5000, img: "brisket",
        desc: "A succulent 1 kg brisket, slow cooked for hours and finished in the oven. With any 4 sides and 4 sauces — but only if you share." },
      { name: "Oxtail Stew", price: 885, img: "oxtail-stew",
        desc: "Slow-cooked oxtail stew served with tender garlic bread." },
      { name: "Bacon Wrapped Meatloaf", price: 1280, img: "meatloaf" },
    ],
  },
  {
    id: "fish", title: "Fish & Crustacean",
    items: [
      { name: "Jumbo Prawn Thermidor", price: 2775, img: "prawn-thermidor",
        desc: "Jumbo prawns baked with cheese, with tossed vegetables and seafood rice." },
      { name: "Salmon in Basil Sauce", price: 2480, img: "salmon",
        desc: "Pan-seared Norwegian salmon, crisp outside and flaky inside, in a silky basil sauce with seafood rice and creamed vegetable." },
      { name: "White Fish in Celery Sauce", price: 1795, img: "white-fish",
        desc: "Smoky white fish — hearty, delicious and lighter, with its own spin." },
      { name: "Grilled King Prawn", price: 2480, img: "king-prawn",
        desc: "King prawns grilled just right, with coleslaw and seafood rice." },
    ],
  },
  {
    id: "chicken", title: "Chicken",
    items: [
      { name: "Chicken Supremacy", price: 799, img: "chicken-supremacy",
        desc: "BBQ Chicken · BBQ Wings · Alfredo Chicken · Grilled Chicken Tenders · Tandoori Rice · any 1 sauce" },
      { name: "Cordon Bleu", price: 799, img: "cordon-bleu",
        desc: "With French fries, mashed potato and cheese sauce." },
      { name: "Spinach Stuffed Garlic Chicken", price: 699, img: "spinach-chicken",
        desc: "With mashed potato, cream vegetables and any 1 sauce." },
      { name: "Chicken Herbs", price: 699, img: "chicken-herbs",
        desc: "With tandoori chicken rice, sautéed mushroom and any 1 sauce." },
      { name: "BBQ Chicken Rustic", price: 599, img: "bbq-chicken",
        desc: "With tandoori chicken rice, sautéed vegetable and any 1 sauce." },
      { name: "Tandoori Rustic Chicken", price: 599, img: "tandoori-chicken",
        desc: "With Mexican rice, coleslaw and any 1 sauce." },
      { name: "Spicy Chicken", price: 599, img: "spicy-chicken",
        desc: "Boneless chicken thigh in a spicy blend of peppers, spices and herbs." },
      { name: "Chicken Ala Mizala", price: 599, img: "ala-mizala",
        desc: "Juicy chicken topped with thick tomato sauce and melted mozzarella, with mashed potato and creamed vegetable." },
    ],
  },
  {
    id: "pasta", title: "Pasta & Spaghetti",
    items: [
      { name: "Oxtail Ragu", price: 850, img: "oxtail-ragu" },
      { name: "Spicy Shrimp Aglio-Olio", price: 780, img: "aglio-olio" },
      { name: "Chicken Fettuccine Alfredo", price: 660, img: "fettuccine" },
      { name: "Creamy Chicken Spaghetti", price: 660, img: "creamy-spaghetti" },
      { name: "Seafood Pasta", price: 880, img: "seafood-pasta" },
      { name: "Rump Steak Pasta", price: 1280, img: "rump-pasta" },
    ],
  },
  {
    id: "dessert", title: "Dessert",
    items: [
      { name: "Crème Brûlée", price: 430, img: "creme-brulee",
        desc: "A rich custard base under a layer of crackly caramelised sugar." },
      { name: "Chef’s Special Lava Cake", price: 490 },
    ],
  },
  {
    id: "coffee", title: "Café Noir",
    note: "Add-ons: espresso shot +60 · caramel, vanilla, hazelnut, toffee nut or butterscotch flavour +60 · honey +40 · white chocolate, salted caramel or chocolate sauce +100",
    items: [
      { name: "Espresso", price: 165 },
      { name: "Macchiato", price: 190 },
      { name: "Americano", price: 185 },
      { name: "Cappuccino", price: 240 },
      { name: "Latte", price: 240 },
      { name: "Vanilla / Hazelnut Latte", price: 300 },
      { name: "Salted Caramel Latte", price: 340 },
      { name: "Mocha / White Mocha", price: 340 },
      { name: "Chai Latte", price: 300 },
      { name: "Hot Chocolate", price: 300 },
    ],
  },
];
