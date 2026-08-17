export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  color: string;
  description: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mystic-mint',
    name: 'MYSTIC MINT',
    tagline: 'ANCIENT DARK BLEND',
    price: 12.00,
    image: '/images/mystic-mint.png',
    color: 'bg-secondary',
    description: 'A celestial marriage of single-origin 70% dark cacao and wild Moroccan peppermint, topped with an ethereal dusting of magical sugar sparkles.',
    rating: 4.5,
    reviews: 48,
  },
  {
    id: 'volcanic-salt',
    name: 'VOLCANIC SALT',
    tagline: '72% CACAO FROM FIJI',
    price: 12.00,
    image: '/images/volcanic-salt.png',
    color: 'bg-orange-100',
    description: 'Hand-harvested sea salt from the volcanic shores of Fiji, paired with our signature dark chocolate for an explosive flavor profile.',
    rating: 4.8,
    reviews: 32,
  },
  {
    id: 'lunar-lavender',
    name: 'LUNAR LAVENDER',
    tagline: 'CREAMY WHITE OATMILK',
    price: 12.00,
    image: '/images/lunar-lavender.png',
    color: 'bg-blue-100',
    description: 'Infused with organic lavender buds and creamy oatmilk, this bar is a soothing journey through the night sky.',
    rating: 4.7,
    reviews: 25,
  },
  {
    id: 'solar-ginger',
    name: 'SOLAR GINGER',
    tagline: 'SPICY TROPICAL BLEND',
    price: 12.00,
    image: '/images/solar-ginger.png',
    color: 'bg-yellow-100',
    description: 'A bright and spicy blend of tropical ginger and sun-ripened cacao, designed to energize your spirit.',
    rating: 4.6,
    reviews: 19,
  },
  {
    id: 'starlight-berry',
    name: 'STARLIGHT BERRY',
    tagline: 'WILD FOREST FRUITS',
    price: 12.00,
    image: '/images/starlight-berry.png',
    color: 'bg-pink-100',
    description: 'Bursting with the essence of wild forest berries, this bar is a sweet and tangy celebration of the cosmos.',
    rating: 4.9,
    reviews: 54,
  },
];
