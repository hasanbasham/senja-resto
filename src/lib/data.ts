import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Main Courses' | 'Appetizers' | 'Desserts' | 'Beverages';
  image: ImagePlaceholder;
}

const findImage = (id: string): ImagePlaceholder => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    return {
      id: 'fallback',
      imageUrl: 'https://picsum.photos/seed/fallback/600/400',
      description: 'Fallback image',
      imageHint: 'food',
    };
  }
  return image;
};

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: '1',
    name: 'Crispy Calamari',
    description: 'Golden-fried calamari served with a zesty marinara sauce.',
    price: 'Rp 85,000',
    category: 'Appetizers',
    image: findImage('crispy-calamari'),
  },
  {
    id: '2',
    name: 'Garlic Bread with Cheese',
    description: 'Toasted baguette with garlic butter and melted mozzarella.',
    price: 'Rp 55,000',
    category: 'Appetizers',
    image: findImage('garlic-bread'),
  },
  {
    id: '3',
    name: 'Senja Spring Rolls',
    description: 'Vegetable spring rolls with a sweet chili dipping sauce.',
    price: 'Rp 60,000',
    category: 'Appetizers',
    image: findImage('spring-rolls'),
  },

  // Main Courses
  {
    id: '4',
    name: 'Grilled Salmon',
    description: 'Perfectly grilled salmon fillet with asparagus and lemon butter sauce.',
    price: 'Rp 195,000',
    category: 'Main Courses',
    image: findImage('grilled-salmon'),
  },
  {
    id: '5',
    name: 'Classic Beef Burger',
    description: 'Juicy beef patty with lettuce, tomato, and our secret sauce in a brioche bun.',
    price: 'Rp 135,000',
    category: 'Main Courses',
    image: findImage('beef-burger'),
  },
  {
    id: '6',
    name: 'Aglio e Olio Pasta',
    description: 'Spaghetti with garlic, olive oil, chili flakes, and prawns.',
    price: 'Rp 120,000',
    category: 'Main Courses',
    image: findImage('aglio-e-olio'),
  },
   {
    id: '7',
    name: 'Nasi Goreng Senja',
    description: 'Our signature fried rice with chicken satay, fried egg, and crackers.',
    price: 'Rp 95,000',
    category: 'Main Courses',
    image: findImage('nasi-goreng'),
  },

  // Desserts
  {
    id: '8',
    name: 'Lava Cake',
    description: 'Warm chocolate lava cake with a scoop of vanilla ice cream.',
    price: 'Rp 75,000',
    category: 'Desserts',
    image: findImage('lava-cake'),
  },
  {
    id: '9',
    name: 'Panna Cotta',
    description: 'Creamy vanilla panna cotta with a berry coulis.',
    price: 'Rp 65,000',
    category: 'Desserts',
    image: findImage('panna-cotta'),
  },

  // Beverages
  {
    id: '10',
    name: 'Sunset Mocktail',
    description: 'A refreshing blend of orange, pineapple, and cranberry juice.',
    price: 'Rp 50,000',
    category: 'Beverages',
    image: findImage('sunset-mocktail'),
  },
  {
    id: '11',
    name: 'Iced Lychee Tea',
    description: 'Sweet iced tea infused with lychee fruit.',
    price: 'Rp 45,000',
    category: 'Beverages',
    image: findImage('lychee-tea'),
  },
];
