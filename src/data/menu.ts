export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  tags: string[];
  image: string;
  isFeatured?: boolean;
}

const categoryImage = (category: string, name: string) => {
  const map: Record<string, Record<string, string>> = {
    "South Indian": {
      "dosa": "dosa.webp",
      "chole-bhature": "chole-bhature.webp",
      "paneer-pakoda": "paneer-pakoda.webp",
      "cake-of-the-day": "cake-of-the-day.webp",
      "cold-coffee": "cold-coffee.webp",
      "dahi-bada": "dahi-bada.webp",
      "pizza": "pizza.webp",
    },
    "Beverages": {
      "cold-coffee": "cold-coffee.webp",
    },
  };
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/g, "");
  if (map[category]?.[slug]) return `/images/menu/${map[category][slug]}`;
  return `/images/menu/${slug}.webp`;
};

export const menuItems: MenuItem[] = [
  {
    id: "m01",
    name: "Masala Dosa",
    price: 80,
    description:
      "A golden, paper-thin crepe crisped to perfection on a hot griddle, then filled with a fragrant, perfectly spiced potato masala folded over and served with sambar and chutney for dipping.",
    category: "South Indian",
    tags: ["VEG", "BESTSELLER", "🌶️ Spicy"],
    image: "/images/menu/dosa.webp",
  },
  {
    id: "m02",
    name: "Plain Dosa",
    price: 60,
    description:
      "The quintessential crisp dosa, uncomplicated and utterly satisfying, made from fermented rice and urad dal batter, served hot with coconut chutney and tangy sambar.",
    category: "South Indian",
    tags: ["VEG", "CLASSIC"],
    image: "/images/menu/plain-dosa.webp",
  },
  {
    id: "m03",
    name: "Rava Dosa",
    price: 85,
    description:
      "A lacy, crispy semolina crepe with a delightful texture, infused with green chilli, cumin, and curry leaves, served alongside chutney and piping hot sambar.",
    category: "South Indian",
    tags: ["VEG", "CRISPY"],
    image: "/images/menu/rava-dosa.webp",
  },
  {
    id: "m04",
    name: "Set Dosa",
    price: 70,
    description:
      "Soft, spongy mini-dosas served in a set of three, pillowy and mild, paired with potato curry, sambar, and coconut chutney for a comforting meal.",
    category: "South Indian",
    tags: ["VEG", "SOFT"],
    image: "/images/menu/set-dosa.webp",
  },
  {
    id: "m05",
    name: "Mysore Masala Dosa",
    price: 100,
    description:
      "A fiery dosa smeared with spicy red chutney, filled with a robust masala, offering a warm, bold kick in every crunchy, flavourful bite.",
    category: "South Indian",
    tags: ["VEG", "SPICY", "SPECIAL"],
    image: "/images/menu/mysore-masala-dosa.webp",
  },
  {
    id: "m06",
    name: "Onion Uttapam",
    price: 75,
    description:
      "A thick, savoury pancake studded with finely chopped onions, chillies, and coriander, crisped on the outside and soft inside, served with chutney and sambar.",
    category: "South Indian",
    tags: ["VEG", "ONION"],
    image: "/images/menu/onion-uttapam.webp",
  },
  {
    id: "m07",
    name: "Tomato Uttapam",
    price: 75,
    description:
      "A juicy, tomato-laden rice pancake with a slightly tangy, sweet-savoury profile, garnished with fresh herbs and cooked to a crisp golden brown.",
    category: "South Indian",
    tags: ["VEG", "TANGY"],
    image: "/images/menu/tomato-uttapam.webp",
  },
  {
    id: "m08",
    name: "Mix Veg Uttapam",
    price: 90,
    description:
      "Loaded with finely chopped carrots, capsicum, onions, and tomatoes, this thick pancake is a wholesome, visually vibrant, and satisfying breakfast choice.",
    category: "South Indian",
    tags: ["VEG", "HEALTHY"],
    image: "/images/menu/mix-veg-uttapam.webp",
  },
  {
    id: "m09",
    name: "Idli",
    price: 50,
    description:
      "Soft, fluffy steamed cakes made from fermented rice and lentil batter, light and subtly tangy, served with hot sambar and fresh coconut chutney.",
    category: "South Indian",
    tags: ["VEG", "HEALTHY", "BESTSELLER"],
    image: "/images/menu/idli.webp",
  },
  {
    id: "m10",
    name: "Rava Idli",
    price: 65,
    description:
      "Steamed semolina cakes with a lovely grainy texture, seasoned with mustard seeds, curry leaves, and cashews, offering a warm, comforting bite.",
    category: "South Indian",
    tags: ["VEG", "STEAMED"],
    image: "/images/menu/rava-idli.webp",
  },
  {
    id: "m11",
    name: "Medu Vada",
    price: 55,
    description:
      "Crispy, golden, doughnut-shaped lentil fritters with a crunchy crust and soft, airy interior, served hot with sambar and cooling coconut chutney.",
    category: "South Indian",
    tags: ["VEG", "CRISPY"],
    image: "/images/menu/medu-vada.webp",
  },
  {
    id: "m12",
    name: "Masala Vada",
    price: 60,
    description:
      "Thick, spiced lentil fritters with finely chopped onions, chillies, and fennel seeds, fried to a deep golden brown and served with chutney.",
    category: "South Indian",
    tags: ["VEG", "SPICY"],
    image: "/images/menu/masala-vada.webp",
  },
  {
    id: "m13",
    name: "Sambar Vada",
    price: 70,
    description:
      "Soft medu vadas soaked in a warm, tamarind-infused sambar, creating a delightful interplay of textures and bold, tangy flavours in every spoonful.",
    category: "South Indian",
    tags: ["VEG", "TANGY"],
    image: "/images/menu/sambar-vada.webp",
  },
  {
    id: "m14",
    name: "Idli Vada Combo",
    price: 80,
    description:
      "The perfect breakfast pairing of soft, steamed idlis with crispy, golden vadas, accompanied by ample sambar and chutney for dipping and dunking.",
    category: "South Indian",
    tags: ["VEG", "COMBO", "BESTSELLER"],
    image: "/images/menu/idli-vada-combo.webp",
  },
  {
    id: "m15",
    name: "Pongal",
    price: 70,
    description:
      "A soothing, one-pot dish of rice and moong dal cooked with ghee, black pepper, and cumin, garnished with cashews and served with sambar and chutney.",
    category: "South Indian",
    tags: ["VEG", "COMFORT", "GHEE"],
    image: "/images/menu/pongal.webp",
  },
  {
    id: "m16",
    name: "Rava Upma",
    price: 60,
    description:
      "A warm, savoury semolina breakfast enriched with vegetables, mustard seeds, curry leaves, and a squeeze of lemon for a bright, satisfying start.",
    category: "South Indian",
    tags: ["VEG", "HEALTHY"],
    image: "/images/menu/rava-upma.webp",
  },
  {
    id: "m17",
    name: "Tea (Chai)",
    price: 20,
    description:
      "A robust, aromatic cup of Indian chai brewed with fresh tea leaves, milk, and a blend of traditional spices — the perfect pick-me-up any time of day.",
    category: "Beverages",
    tags: ["VEG", "CLASSIC"],
    image: "/images/menu/tea.webp",
  },
  {
    id: "m18",
    name: "Cold Coffee",
    price: 60,
    description:
      "Our legendary thick cold coffee — rich, creamy, and perfectly sweetened — blended to order and served chilled.",
    category: "Beverages",
    tags: ["VEG", "BESTSELLER", "SIGNATURE"],
    image: "/images/menu/cold-coffee.webp",
    isFeatured: true,
  },
];
