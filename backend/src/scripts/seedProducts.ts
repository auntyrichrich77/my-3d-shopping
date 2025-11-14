import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.model';

dotenv.config();

const products = [
  // Audio Section
  {
    name: 'Quantum Headphones',
    price: 299,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80',
      'https://images.unsplash.com/photo-1511396279211-934cb7322f0d?w=900&q=80',
    ],
    sectionId: 'audio',
    sectionTitle: 'Sonic Frontier',
    badge: 'Audio',
    stock: 50,
  },
  {
    name: 'Fusion Speakers',
    price: 399,
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900&q=80',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=900&q=80',
    ],
    sectionId: 'audio',
    sectionTitle: 'Sonic Frontier',
    badge: 'Audio',
    stock: 30,
  },
  {
    name: 'Infinity Earbuds',
    price: 159,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=900&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&q=80',
    ],
    sectionId: 'audio',
    sectionTitle: 'Sonic Frontier',
    badge: 'Audio',
    stock: 100,
  },
  // Wearables Section
  {
    name: 'Cyberpunk Watch',
    price: 499,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=80',
      'https://images.unsplash.com/photo-1517248481535-e00228bbebd0?w=900&q=80',
    ],
    sectionId: 'wearables',
    sectionTitle: 'Neon Wearables',
    badge: 'Wearables',
    stock: 25,
  },
  {
    name: 'Prism Smartwatch',
    price: 599,
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&q=80',
      'https://images.unsplash.com/photo-1519400197429-404ae1a1eae1?w=900&q=80',
    ],
    sectionId: 'wearables',
    sectionTitle: 'Neon Wearables',
    badge: 'Wearables',
    stock: 20,
  },
  {
    name: 'Stellar Sunglasses',
    price: 249,
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=900&q=80',
      'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=900&q=80',
    ],
    sectionId: 'wearables',
    sectionTitle: 'Neon Wearables',
    badge: 'Wearables',
    stock: 60,
  },
  // Visual Section
  {
    name: 'Holographic Camera',
    price: 899,
    images: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&q=80',
      'https://images.unsplash.com/photo-1519183071298-a2962be90b8e?w=900&q=80',
    ],
    sectionId: 'visual',
    sectionTitle: 'Visionary Optics',
    badge: 'Imaging',
    stock: 15,
  },
  {
    name: 'Aurora Phone',
    price: 999,
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=80',
      'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?w=900&q=80',
    ],
    sectionId: 'visual',
    sectionTitle: 'Visionary Optics',
    badge: 'Imaging',
    stock: 40,
  },
  {
    name: 'Nebula Laptop',
    price: 1499,
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=80',
    ],
    sectionId: 'visual',
    sectionTitle: 'Visionary Optics',
    badge: 'Imaging',
    stock: 10,
  },
  // Control Section
  {
    name: 'Neural Keyboard',
    price: 199,
    images: [
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=900&q=80',
      'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=900&q=80',
    ],
    sectionId: 'control',
    sectionTitle: 'Control Nexus',
    badge: 'Interfaces',
    stock: 75,
  },
  {
    name: 'Vortex Mouse',
    price: 129,
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=900&q=80',
      'https://images.unsplash.com/photo-1587613861361-180e25722362?w=900&q=80',
    ],
    sectionId: 'control',
    sectionTitle: 'Control Nexus',
    badge: 'Interfaces',
    stock: 80,
  },
  {
    name: 'Plasma Controller',
    price: 179,
    images: [
      'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=900&q=80',
      'https://images.unsplash.com/photo-1505744659232-58b000f2282f?w=900&q=80',
    ],
    sectionId: 'control',
    sectionTitle: 'Control Nexus',
    badge: 'Interfaces',
    stock: 50,
  },
  // Exploration Section
  {
    name: 'Nano Drone',
    price: 699,
    images: [
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=900&q=80',
      'https://images.unsplash.com/photo-1550686041-366ad85a1355?w=900?q=80',
    ],
    sectionId: 'exploration',
    sectionTitle: 'Exploration Drones',
    badge: 'Aerial',
    stock: 20,
  },
  {
    name: 'Eclipse VR Headset',
    price: 799,
    images: [
      'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=900&q=80',
      'https://images.unsplash.com/photo-1580894914515-ef5fb68cde2d?w=900&q=80',
    ],
    sectionId: 'exploration',
    sectionTitle: 'Exploration Drones',
    badge: 'Aerial',
    stock: 35,
  },
  {
    name: 'Flux Tablet',
    price: 699,
    images: [
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=900&q=80',
      'https://images.unsplash.com/photo-1505744688198-5505ffed0a54?w=900&q=80',
    ],
    sectionId: 'exploration',
    sectionTitle: 'Exploration Drones',
    badge: 'Aerial',
    stock: 45,
  },
];

async function seedProducts() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nexus-shop';
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert products
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seedProducts();

