import { Product } from '../types.ts';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Royal Habesha Kemis',
    description: 'Exquisite hand-woven cotton dress with pure gold embroidery patterns, traditional Tilf design.',
    price: 450,
    category: 'Women',
    images: ['https://picsum.photos/seed/kemis1/800/1000'],
    stock: 5,
    featured: true,
    rating: 4.9,
    reviewsCount: 2,
    reviews: [
      { id: 'r1', userId: 'u1', userName: 'Abeba T.', rating: 5, comment: 'Absolutely beautiful craftsmanship. The gold embroidery is stunning!', createdAt: '2024-03-15' },
      { id: 'r2', userId: 'u2', userName: 'Dawit M.', rating: 4, comment: 'Gorgeous dress, but it took a bit longer than expected to arrive.', createdAt: '2024-03-20' }
    ]
  },
  {
    id: '2',
    name: 'Modern Kaba',
    description: 'Velvet ceremonial cloak with intricate gold threading, perfect for weddings and formal events.',
    price: 320,
    category: 'Women',
    images: ['https://picsum.photos/seed/kaba1/800/1000'],
    stock: 8,
    featured: true,
    rating: 4.8,
    reviewsCount: 15,
    reviews: []
  },
  {
    id: '3',
    name: 'Premium Wool Gabi',
    description: 'Heavyweight, hand-spun wool wrap for men. Soft, warm, and timelessly elegant.',
    price: 180,
    category: 'Men',
    images: ['https://picsum.photos/seed/gabi1/800/1000'],
    stock: 12,
    featured: false,
    rating: 4.7,
    reviewsCount: 42,
    reviews: []
  },
  {
    id: '4',
    name: 'Axumite Cross Pendant',
    description: 'Gold-plated silver pendant inspired by historical Axumite architecture and symbols.',
    price: 120,
    category: 'Accessories',
    images: ['https://picsum.photos/seed/jewelry1/800/1000'],
    stock: 25,
    featured: false,
    rating: 4.9,
    reviewsCount: 31,
    reviews: []
  },
  {
    id: '5',
    name: 'Traditional Coffee Set',
    description: 'Complete 12-piece Jebena and Cini set with authentic floral patterns and wooden Rekebot.',
    price: 150,
    category: 'Home',
    images: ['https://picsum.photos/seed/coffee1/800/1000'],
    stock: 10,
    featured: true,
    rating: 4.8,
    reviewsCount: 19,
    reviews: []
  },
  {
    id: '6',
    name: 'Linen Mens Suit',
    description: 'Modern cut suit made from traditional hand-woven linen with subtle embroidery on the collar.',
    price: 290,
    category: 'Men',
    images: ['https://picsum.photos/seed/suit1/800/1000'],
    stock: 6,
    featured: false,
    rating: 4.6,
    reviewsCount: 12,
    reviews: []
  }
];
