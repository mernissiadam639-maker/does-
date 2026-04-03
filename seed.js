import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

dotenv.config();

const perfumes = [
  {
    name: 'Oud Royal',
    description: 'Une fragrance majestueuse et opulente, véritable hommage à l\'or noir de la parfumerie.',
    price: 1250,
    category: 'unisex',
    brand: 'Dose Amall',
    images: ['https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=80'],
    notes: {
      top: ['Safran', 'Cannelle'],
      middle: ['Rose de Damas', 'Oud'],
      base: ['Ambre Grise', 'Cuir']
    },
    volume: 100,
    stock: 25,
    isFeatured: true
  },
  {
    name: 'Ambre Céleste',
    description: 'Un sillage chaud et enveloppant, une invitation au voyage au cœur de l\'Orient.',
    price: 950,
    category: 'unisex',
    brand: 'Dose Amall',
    images: ['https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80'],
    notes: {
      top: ['Bergamote', 'Cardamome'],
      middle: ['Jasmin Étoilé', 'Iris'],
      base: ['Vanille de Madagascar', 'Santal', 'Ambre']
    },
    volume: 100,
    stock: 40,
    isFeatured: true
  },
  {
    name: 'Nuit de Casablanca',
    description: 'Élégance nocturne inspirée par les brises océaniques et l\'énergie de la ville blanche.',
    price: 850,
    category: 'men',
    brand: 'Dose Amall',
    images: ['https://images.unsplash.com/photo-1563170351-be82bc888bb4?w=800&q=80'],
    notes: {
      top: ['Poivre Noir', 'Pamplemousse'],
      middle: ['Lavande Mauve', 'Feuille de Violette'],
      base: ['Cèdre de l\'Atlas', 'Vétiver', 'Musc Noir']
    },
    volume: 100,
    stock: 15,
    isFeatured: true
  },
  {
    name: 'Rose Éternelle',
    description: 'Une rose moderne, fraîche et sophistiquée, cueillie à l\'aube dans les vallées du Sud.',
    price: 750,
    category: 'women',
    brand: 'Dose Amall',
    images: ['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80'],
    notes: {
      top: ['Framboise Rose', 'Litchi'],
      middle: ['Rose Centifolia', 'Pivoine Rose'],
      base: ['Musc Blanc', 'Cèdre Blanc', 'Vanille']
    },
    volume: 100,
    stock: 30,
    isFeatured: false
  },
  {
    name: 'Majestic Musk',
    description: 'La pureté incarnée. Un parfum seconde peau, doux comme une caresse de soie.',
    price: 1100,
    category: 'unisex',
    brand: 'Dose Amall',
    images: ['https://images.unsplash.com/photo-1615485242223-163868df417c?w=800&q=80'],
    notes: {
      top: ['Fleur de Coton', 'Aldéhydes'],
      middle: ['Iris Blanc', 'Lys des Vallées'],
      base: ['Musc de Cachemire', 'Benjoin', 'Bois de Gaïac']
    },
    volume: 100,
    stock: 10,
    isFeatured: true
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected for seeding...');

    // Clear existing
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    // Create Admin
    const admin = await User.create({
      name: 'Dose Amall Admin',
      email: 'admin@doseamall.com',
      password: 'adminpassword123', // Will be hashed by pre-save middleware
      role: 'admin'
    });
    console.log('👤 Admin user created: admin@doseamall.com / adminpassword123');

    // Create Products
    const createdProducts = await Product.create(perfumes);
    console.log(`📦 ${createdProducts.length} products seeded.`);

    // Create a mock order
    await Order.create({
      user: admin._id,
      items: [
        {
          product: createdProducts[0]._id,
          name: createdProducts[0].name,
          image: createdProducts[0].images[0],
          price: createdProducts[0].price,
          quantity: 2
        },
        {
          product: createdProducts[1]._id,
          name: createdProducts[1].name,
          image: createdProducts[1].images[0],
          price: createdProducts[1].price,
          quantity: 1
        }
      ],
      shippingAddress: {
        fullName: 'Admin User',
        address: 'Boulevard de la Corniche, Anfa',
        city: 'Casablanca',
        phone: '0612345678'
      },
      totalPrice: (createdProducts[0].price * 2) + createdProducts[1].price,
      status: 'shipped',
      isPaid: true,
      paidAt: new Date()
    });
    console.log('🧾 Sample order seeded.');

    console.log('✅ Seeding complete!');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
};

seed();
