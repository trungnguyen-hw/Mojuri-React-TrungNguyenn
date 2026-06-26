const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mojuri';

// Define schemas locally for the script to avoid ES Module import issues in plain Node.js
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
  status: { type: String, default: 'Active' },
}, { timestamps: true });

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  status: { type: String, default: 'Active' },
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  thumbnail: { type: String, required: true },
  gallery: { type: [String], default: [] },
  price: { type: Number, required: true },
  salePrice: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  category: { type: String, required: true },
  status: { type: String, default: 'in_stock' },
  isTrending: { type: Boolean, default: false },
  isNew: { type: Boolean, default: true }
}, { 
  timestamps: true,
  suppressReservedKeysWarning: true
});

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String, default: '' },
  content: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  category: { type: String, default: '' },
  status: { type: String, default: 'Draft' }
}, { timestamps: true });

const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, default: 'unread' }
}, { timestamps: true });

const OrderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  items: Array,
  subtotal: { type: Number, required: true },
  shippingFee: { type: Number, default: 0 },
  total: { type: Number, required: true },
  paymentMethod: { type: String, required: true },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
const Blog = mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
const Contact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);
const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);

const categoriesData = [
  { name: 'Rings', slug: 'rings', description: 'Luxury Diamond and Gold Rings', status: 'Active' },
  { name: 'Necklaces', slug: 'necklaces', description: 'Fine chains and gemstone pendants', status: 'Active' },
  { name: 'Earrings', slug: 'earrings', description: 'Gold hoops and diamond studs', status: 'Active' },
  { name: 'Bracelets', slug: 'bracelets', description: 'Elegantly stacked tennis bracelets', status: 'Active' },
  { name: 'Charms', slug: 'charms', description: 'Exquisite personalized charms', status: 'Active' }
];

const productsData = [
  {
    name: 'Medium Flat Hoops',
    slug: 'medium-flat-hoops',
    description: 'These elegant Medium Flat Hoops are crafted with precision, featuring a sleek and modern flat surface design that catches the light beautifully.',
    thumbnail: '/media/product/1.jpg',
    gallery: ['/media/product/1.jpg', '/media/product/1-2.jpg'],
    price: 150.00,
    salePrice: 100.00,
    stock: 25,
    category: 'Earrings',
    status: 'in_stock',
    isTrending: true,
    isNew: true
  },
  {
    name: 'Twin Hoops',
    slug: 'twin-hoops',
    description: 'Double the style with these gorgeous Twin Hoops. Crafted from high-quality sterling silver with a thick layer of 18k gold plating.',
    thumbnail: '/media/product/3.jpg',
    gallery: ['/media/product/3.jpg', '/media/product/3-2.jpg'],
    price: 100.00,
    salePrice: 90.00,
    stock: 12,
    category: 'Earrings',
    status: 'in_stock',
    isTrending: true,
    isNew: false
  },
  {
    name: 'Diamond Bracelet',
    slug: 'diamond-bracelet',
    description: 'A stunning tennis-style Diamond Bracelet featuring delicate, hand-set crystals that sparkle from every angle. Features a secure clasp.',
    thumbnail: '/media/product/7.jpg',
    gallery: ['/media/product/7.jpg', '/media/product/7-2.jpg'],
    price: 790.00,
    salePrice: 500.00,
    stock: 5,
    category: 'Bracelets',
    status: 'in_stock',
    isTrending: true,
    isNew: true
  },
  {
    name: 'Silver And Turquoise Earrings',
    slug: 'silver-and-turquoise-earrings',
    description: 'Beautiful sterling silver earrings highlighted by vibrant natural turquoise stones.',
    thumbnail: '/media/product/5.jpg',
    gallery: ['/media/product/5.jpg'],
    price: 120.00,
    salePrice: 120.00,
    stock: 0,
    category: 'Earrings',
    status: 'out_of_stock',
    isTrending: false,
    isNew: false
  },
  {
    name: 'Gold Pendant Necklace',
    slug: 'gold-pendant-necklace',
    description: '18k gold necklace with a minimalistic geometric pendant. Timeless design that complements any neckline.',
    thumbnail: '/media/product/9.jpg',
    gallery: ['/media/product/9.jpg'],
    price: 350.00,
    salePrice: 320.00,
    stock: 18,
    category: 'Necklaces',
    status: 'in_stock',
    isTrending: false,
    isNew: true
  },
  {
    name: 'Classic Diamond Ring',
    slug: 'classic-diamond-ring',
    description: 'Exquisite engagement ring featuring a brilliant-cut center diamond, supported by a polished white gold band.',
    thumbnail: '/media/product/11.jpg',
    gallery: ['/media/product/11.jpg'],
    price: 1200.00,
    salePrice: 950.00,
    stock: 3,
    category: 'Rings',
    status: 'in_stock',
    isTrending: true,
    isNew: true
  },
  {
    name: 'Gold Chain Anklet',
    slug: 'gold-chain-anklet',
    description: 'Delicate gold chain anklet, perfect for subtle summer accessorizing.',
    thumbnail: '/media/product/2.jpg',
    gallery: ['/media/product/2.jpg'],
    price: 95.00,
    salePrice: 75.00,
    stock: 8,
    category: 'Bracelets',
    status: 'in_stock',
    isTrending: false,
    isNew: true
  },
  {
    name: 'Ruby Pendant Necklace',
    slug: 'ruby-pendant-necklace',
    description: 'Stunning 18k yellow gold necklace with a vibrant red ruby heart-shaped pendant.',
    thumbnail: '/media/product/4.jpg',
    gallery: ['/media/product/4.jpg'],
    price: 480.00,
    salePrice: 480.00,
    stock: 4,
    category: 'Necklaces',
    status: 'in_stock',
    isTrending: true,
    isNew: true
  },
  {
    name: 'Sapphire Stud Earrings',
    slug: 'sapphire-stud-earrings',
    description: 'Deep blue sapphire studs surrounded by a halo of tiny pavé diamonds, set in 14k white gold.',
    thumbnail: '/media/product/6.jpg',
    gallery: ['/media/product/6.jpg'],
    price: 600.00,
    salePrice: 520.00,
    stock: 2,
    category: 'Earrings',
    status: 'in_stock',
    isTrending: false,
    isNew: false
  },
  {
    name: 'Silver Rope Bracelet',
    slug: 'silver-rope-bracelet',
    description: 'Classic sterling silver rope-weave bracelet with a sturdy lobster clasp.',
    thumbnail: '/media/product/8.jpg',
    gallery: ['/media/product/8.jpg'],
    price: 85.00,
    salePrice: 85.00,
    stock: 30,
    category: 'Bracelets',
    status: 'in_stock',
    isTrending: false,
    isNew: false
  },
  {
    name: 'Emerald Cut Ring',
    slug: 'emerald-cut-ring',
    description: 'Vintage-inspired ring featuring a large emerald cut green stone on a textured gold band.',
    thumbnail: '/media/product/10.jpg',
    gallery: ['/media/product/10.jpg'],
    price: 750.00,
    salePrice: 650.00,
    stock: 6,
    category: 'Rings',
    status: 'in_stock',
    isTrending: true,
    isNew: false
  },
  {
    name: 'Pearl Drop Earrings',
    slug: 'pearl-drop-earrings',
    description: 'Timeless freshwater cultured pearls dangling gracefully from 18k yellow gold hooks.',
    thumbnail: '/media/product/12.jpg',
    gallery: ['/media/product/12.jpg'],
    price: 180.00,
    salePrice: 150.00,
    stock: 15,
    category: 'Earrings',
    status: 'in_stock',
    isTrending: false,
    isNew: true
  }
];

const blogsData = [
  {
    title: 'How to Choose the Perfect Diamond Ring',
    slug: 'how-to-choose-the-perfect-diamond-ring',
    excerpt: 'Discover the 4Cs of diamond quality and find a ring that will last a lifetime.',
    content: 'When shopping for a diamond ring, understanding the 4Cs—Cut, Color, Clarity, and Carat weight—is essential. The cut determines how brilliantly the diamond reflects light. Color grades range from D to Z. Clarity measures flaws, and Carat is the diamond weight.',
    coverImage: '/media/blog/1.jpg',
    category: 'Rings',
    status: 'Published'
  },
  {
    title: 'Top Jewelry Trends for Summer 2026',
    slug: 'top-jewelry-trends-for-summer-2026',
    excerpt: 'From bold hoops to colorful gemstone necklaces, check out the must-have accessories.',
    content: 'This summer is all about making a statement. Large gold hoop earrings are returning, along with layered gemstone necklaces featuring colorful turquoise and emerald stones.',
    coverImage: '/media/blog/2.jpg',
    category: 'Earrings',
    status: 'Published'
  }
];

const contactsData = [
  {
    name: 'Nguyen Van A',
    email: 'customerA@gmail.com',
    subject: 'Inquiry on Ring Sizes',
    message: 'Hello, I want to ask if the Classic Diamond Ring is available in size S? Thank you!',
    status: 'unread'
  },
  {
    name: 'Tran Thi B',
    email: 'customerB@gmail.com',
    subject: 'Delivery Time Query',
    message: 'Hi Mojuri team, does delivery to HCMC take 2 days? Thanks.',
    status: 'read'
  }
];

async function seed() {
  let useLocalMock = false;
  try {
    console.log('Connecting to database...');
    // Set a timeout of 2 seconds for server selection
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 2000 });
    console.log('Connected! Starting idempotent seeding...');
  } catch (error) {
    console.log('MongoDB connection failed. Seeding to db.json mock instead...', error.message);
    useLocalMock = true;
  }

  if (useLocalMock) {
    await seedLocalMock();
    return;
  }

  try {
    // 1. Seed Categories (idempotent)
    console.log('Seeding Categories...');
    for (const cat of categoriesData) {
      await Category.findOneAndUpdate(
        { slug: cat.slug },
        { $set: cat },
        { upsert: true, new: true }
      );
    }

    // 2. Seed Products (idempotent)
    console.log('Seeding Products...');
    for (const prod of productsData) {
      await Product.findOneAndUpdate(
        { slug: prod.slug },
        { $set: prod },
        { upsert: true, new: true }
      );
    }

    // 3. Seed Blogs (idempotent)
    console.log('Seeding Blogs...');
    for (const blog of blogsData) {
      await Blog.findOneAndUpdate(
        { slug: blog.slug },
        { $set: blog },
        { upsert: true, new: true }
      );
    }

    // 4. Seed Contacts (idempotent)
    console.log('Seeding Contacts...');
    for (const contact of contactsData) {
      await Contact.findOneAndUpdate(
        { email: contact.email, subject: contact.subject },
        { $set: contact },
        { upsert: true, new: true }
      );
    }

    // 5. Seed Users (idempotent)
    console.log('Seeding Users...');
    const hashedAdminPassword = await bcrypt.hash('123456', 10);
    const hashedTrungPassword = await bcrypt.hash('trunglove123', 10);

    // Seed/Update admin@mojuri.com
    await User.findOneAndUpdate(
      { email: 'admin@mojuri.com' },
      { 
        $set: {
          name: 'Mojuri Administrator',
          password: hashedAdminPassword,
          role: 'admin',
          status: 'Active'
        }
      },
      { upsert: true, new: true }
    );

    // Seed/Update trungngo1903@gmail.com
    await User.findOneAndUpdate(
      { email: 'trungngo1903@gmail.com' },
      { 
        $set: {
          name: 'trungngo1903',
          password: hashedTrungPassword,
          role: 'admin',
          status: 'Active'
        }
      },
      { upsert: true, new: true }
    );

    // Seed/Update customerA@gmail.com
    await User.findOneAndUpdate(
      { email: 'customerA@gmail.com' },
      {
        $setOnInsert: {
          name: 'Nguyen Van A',
          password: await bcrypt.hash('customerpasswordA', 10),
          role: 'user',
          status: 'Active'
        }
      },
      { upsert: true, new: true }
    );

    // Seed/Update customerB@gmail.com
    await User.findOneAndUpdate(
      { email: 'customerB@gmail.com' },
      {
        $setOnInsert: {
          name: 'Tran Thi B',
          password: await bcrypt.hash('customerpasswordB', 10),
          role: 'user',
          status: 'Active'
        }
      },
      { upsert: true, new: true }
    );

    // 6. Seed Orders (idempotent)
    console.log('Seeding Orders...');
    const refP1 = await Product.findOne({ slug: 'medium-flat-hoops' });
    const refP2 = await Product.findOne({ slug: 'twin-hoops' });

    if (refP1 && refP2) {
      const ordersData = [
        {
          customerName: 'Nguyen Van A',
          email: 'customerA@gmail.com',
          phone: '0912345678',
          address: '456 Nguyen Trai Street, Ward 7, District 5, Ho Chi Minh City',
          items: [
            { productId: refP1._id.toString(), name: refP1.name, price: refP1.price, quantity: 2, thumbnail: refP1.thumbnail },
            { productId: refP2._id.toString(), name: refP2.name, price: refP2.price, quantity: 1, thumbnail: refP2.thumbnail }
          ],
          subtotal: 400.00,
          shippingFee: 15.00,
          total: 415.00,
          paymentMethod: 'Credit Card',
          status: 'Pending'
        },
        {
          customerName: 'Tran Thi B',
          email: 'customerB@gmail.com',
          phone: '0987654321',
          address: '789 Le Lai Street, District 1, Ho Chi Minh City',
          items: [
            { productId: refP2._id.toString(), name: refP2.name, price: refP2.price, quantity: 1, thumbnail: refP2.thumbnail }
          ],
          subtotal: refP2.price,
          shippingFee: 15.00,
          total: refP2.price + 15,
          paymentMethod: 'COD',
          status: 'Completed'
        }
      ];

      for (const order of ordersData) {
        await Order.findOneAndUpdate(
          { email: order.email, total: order.total, subtotal: order.subtotal },
          { $set: order },
          { upsert: true, new: true }
        );
      }
    }

    console.log('MongoDB Seeding/Updating completed successfully!');
    
    // Also sync local db.json
    console.log('Syncing mock db.json...');
    await seedLocalMock();
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Seeding process failed:', error);
    try {
      mongoose.connection.close();
    } catch (e) {}
  }
}

async function seedLocalMock() {
  const dbPath = path.join(__dirname, '../db.json');
  console.log('Syncing mock seed data to:', dbPath);
  
  let dbData = { User: [], Category: [], Product: [], Blog: [], Contact: [], Order: [] };
  
  if (fs.existsSync(dbPath)) {
    try {
      dbData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    } catch (e) {
      console.log('Error reading existing db.json, creating a new one...');
    }
  }

  if (!dbData.User) dbData.User = [];
  if (!dbData.Category) dbData.Category = [];
  if (!dbData.Product) dbData.Product = [];
  if (!dbData.Blog) dbData.Blog = [];
  if (!dbData.Contact) dbData.Contact = [];
  if (!dbData.Order) dbData.Order = [];

  const hashedAdminPassword = await bcrypt.hash('123456', 10);
  const hashedTrungPassword = await bcrypt.hash('trunglove123', 10);

  // 1. Seed Users (idempotent)
  const existingAdminIdx = dbData.User.findIndex(u => u.email === 'admin@mojuri.com');
  if (existingAdminIdx > -1) {
    dbData.User[existingAdminIdx].password = hashedAdminPassword;
    dbData.User[existingAdminIdx].role = 'admin';
    dbData.User[existingAdminIdx].status = 'Active';
    dbData.User[existingAdminIdx].updatedAt = new Date().toISOString();
  } else {
    dbData.User.push({
      _id: 'usr_admin',
      name: 'Mojuri Administrator',
      email: 'admin@mojuri.com',
      password: hashedAdminPassword,
      role: 'admin',
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  const existingTrungIdx = dbData.User.findIndex(u => u.email === 'trungngo1903@gmail.com');
  if (existingTrungIdx > -1) {
    dbData.User[existingTrungIdx].password = hashedTrungPassword;
    dbData.User[existingTrungIdx].role = 'admin';
    dbData.User[existingTrungIdx].status = 'Active';
    dbData.User[existingTrungIdx].updatedAt = new Date().toISOString();
  } else {
    dbData.User.push({
      _id: 'usr_trung',
      name: 'trungngo1903',
      email: 'trungngo1903@gmail.com',
      password: hashedTrungPassword,
      role: 'admin',
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  const existingCustAIdx = dbData.User.findIndex(u => u.email === 'customerA@gmail.com');
  if (existingCustAIdx > -1) {
    dbData.User[existingCustAIdx].role = 'user';
    dbData.User[existingCustAIdx].status = 'Active';
  } else {
    dbData.User.push({
      _id: 'usr_cust_a',
      name: 'Nguyen Van A',
      email: 'customerA@gmail.com',
      password: await bcrypt.hash('customerpasswordA', 10),
      role: 'user',
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  const existingCustBIdx = dbData.User.findIndex(u => u.email === 'customerB@gmail.com');
  if (existingCustBIdx > -1) {
    dbData.User[existingCustBIdx].role = 'user';
    dbData.User[existingCustBIdx].status = 'Active';
  } else {
    dbData.User.push({
      _id: 'usr_cust_b',
      name: 'Tran Thi B',
      email: 'customerB@gmail.com',
      password: await bcrypt.hash('customerpasswordB', 10),
      role: 'user',
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  // 2. Seed Categories (idempotent)
  for (const cat of categoriesData) {
    const idx = dbData.Category.findIndex(c => c.slug === cat.slug);
    if (idx > -1) {
      dbData.Category[idx] = { ...dbData.Category[idx], ...cat, updatedAt: new Date().toISOString() };
    } else {
      dbData.Category.push({
        _id: 'cat_' + cat.slug,
        ...cat,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }

  // 3. Seed Products (idempotent)
  for (const prod of productsData) {
    const idx = dbData.Product.findIndex(p => p.slug === prod.slug);
    if (idx > -1) {
      dbData.Product[idx] = { ...dbData.Product[idx], ...prod, updatedAt: new Date().toISOString() };
    } else {
      dbData.Product.push({
        _id: 'prod_' + Math.random().toString(36).substring(2, 7),
        ...prod,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }

  // 4. Seed Blogs (idempotent)
  for (const blog of blogsData) {
    const idx = dbData.Blog.findIndex(b => b.slug === blog.slug);
    if (idx > -1) {
      dbData.Blog[idx] = { ...dbData.Blog[idx], ...blog, updatedAt: new Date().toISOString() };
    } else {
      dbData.Blog.push({
        _id: 'blog_' + Math.random().toString(36).substring(2, 7),
        ...blog,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }

  // 5. Seed Contacts (idempotent)
  for (const contact of contactsData) {
    const idx = dbData.Contact.findIndex(c => c.email === contact.email && c.subject === contact.subject);
    if (idx > -1) {
      dbData.Contact[idx] = { ...dbData.Contact[idx], ...contact, updatedAt: new Date().toISOString() };
    } else {
      dbData.Contact.push({
        _id: 'contact_' + Math.random().toString(36).substring(2, 7),
        ...contact,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }

  // 6. Seed Orders (idempotent)
  const refP1 = dbData.Product.find(p => p.slug === 'medium-flat-hoops') || dbData.Product[0];
  const refP2 = dbData.Product.find(p => p.slug === 'twin-hoops') || dbData.Product[1];

  if (refP1 && refP2) {
    const ordersData = [
      {
        customerName: 'Nguyen Van A',
        email: 'customerA@gmail.com',
        phone: '0912345678',
        address: '456 Nguyen Trai Street, Ward 7, District 5, Ho Chi Minh City',
        items: [
          { productId: refP1._id || refP1.id, name: refP1.name, price: refP1.price, quantity: 2, thumbnail: refP1.thumbnail },
          { productId: refP2._id || refP2.id, name: refP2.name, price: refP2.price, quantity: 1, thumbnail: refP2.thumbnail }
        ],
        subtotal: 400.00,
        shippingFee: 15.00,
        total: 415.00,
        paymentMethod: 'Credit Card',
        status: 'Pending'
      },
      {
        customerName: 'Tran Thi B',
        email: 'customerB@gmail.com',
        phone: '0987654321',
        address: '789 Le Lai Street, District 1, Ho Chi Minh City',
        items: [
          { productId: refP2._id || refP2.id, name: refP2.name, price: refP2.price, quantity: 1, thumbnail: refP2.thumbnail }
        ],
        subtotal: refP2.price,
        shippingFee: 15.00,
        total: refP2.price + 15,
        paymentMethod: 'COD',
        status: 'Completed'
      }
    ];

    for (const order of ordersData) {
      const idx = dbData.Order.findIndex(o => o.email === order.email && o.total === order.total);
      if (idx > -1) {
        dbData.Order[idx] = { ...dbData.Order[idx], ...order, updatedAt: new Date().toISOString() };
      } else {
        dbData.Order.push({
          _id: 'order_' + Math.random().toString(36).substring(2, 7),
          ...order,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
      }
    }
  }

  try {
    fs.writeFileSync(dbPath, JSON.stringify(dbData, null, 2), 'utf8');
    console.log('Seeded directly into db.json mock successfully!');
  } catch (e) {
    console.error('Failed to write db.json:', e.message);
  }
}

seed();
