const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');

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

async function seed() {
  let useLocalMock = false;
  try {
    console.log('Connecting to database...');
    // Set a timeout of 2 seconds for server selection
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 2000 });
    console.log('Connected! Clearing collections...');
  } catch (error) {
    console.log('MongoDB connection failed. Seeding to db.json mock instead...', error.message);
    useLocalMock = true;
  }

  if (useLocalMock) {
    await seedLocalMock();
    return;
  }

  try {
    // Check if other collections are populated to preserve them if not needed
    const productCount = (await Product.find({})).length;
    const categoryCount = (await Category.find({})).length;
    const blogCount = (await Blog.find({})).length;
    const contactCount = (await Contact.find({})).length;
    const orderCount = (await Order.find({})).length;

    // We preserve user: trungngo1903@gmail.com and other needed users if they exist
    await User.deleteMany({ email: { $nin: ['trungngo1903@gmail.com', 'admin@mojuri.com', 'customerA@gmail.com', 'customerB@gmail.com'] } });

    console.log('Creating/Updating Admin User (admin@mojuri.com)...');
    const hashedAdminPassword = await bcrypt.hash('123456', 10);
    const existingAdmin = await User.findOne({ email: 'admin@mojuri.com' });
    if (existingAdmin) {
      existingAdmin.password = hashedAdminPassword;
      existingAdmin.role = 'admin';
      existingAdmin.status = 'Active';
      await existingAdmin.save();
    } else {
      await User.create({
        name: 'Mojuri Administrator',
        email: 'admin@mojuri.com',
        password: hashedAdminPassword,
        role: 'admin',
        status: 'Active'
      });
    }

    console.log('Upserting admin user trungngo1903@gmail.com...');
    const hashedTrungPassword = await bcrypt.hash('trunglove123', 10);
    const existingTrung = await User.findOne({ email: 'trungngo1903@gmail.com' });
    if (existingTrung) {
      existingTrung.password = hashedTrungPassword;
      existingTrung.role = 'admin';
      existingTrung.status = 'Active';
      await existingTrung.save();
      console.log('Updated existing user trungngo1903@gmail.com to Admin');
    } else {
      await User.create({
        name: 'trungngo1903',
        email: 'trungngo1903@gmail.com',
        password: hashedTrungPassword,
        role: 'admin',
        status: 'Active'
      });
      console.log('Created new admin user trungngo1903@gmail.com');
    }

    console.log('Upserting customer users...');
    const hashedCustAPassword = await bcrypt.hash('customerpasswordA', 10);
    const existingCustA = await User.findOne({ email: 'customerA@gmail.com' });
    if (!existingCustA) {
      await User.create({
        name: 'Nguyen Van A',
        email: 'customerA@gmail.com',
        password: hashedCustAPassword,
        role: 'user',
        status: 'Active'
      });
      console.log('Created customer user: customerA@gmail.com');
    }

    const hashedCustBPassword = await bcrypt.hash('customerpasswordB', 10);
    const existingCustB = await User.findOne({ email: 'customerB@gmail.com' });
    if (!existingCustB) {
      await User.create({
        name: 'Tran Thi B',
        email: 'customerB@gmail.com',
        password: hashedCustBPassword,
        role: 'user',
        status: 'Active'
      });
      console.log('Created customer user: customerB@gmail.com');
    }

    let rings, necklaces, earrings, bracelets;
    if (categoryCount === 0) {
      console.log('Creating Categories...');
      rings = await Category.create({ name: 'Rings', slug: 'rings', description: 'Luxury Diamond and Gold Rings', status: 'Active' });
      necklaces = await Category.create({ name: 'Necklaces', slug: 'necklaces', description: 'Fine chains and gemstone pendants', status: 'Active' });
      earrings = await Category.create({ name: 'Earrings', slug: 'earrings', description: 'Gold hoops and diamond studs', status: 'Active' });
      bracelets = await Category.create({ name: 'Bracelets', slug: 'bracelets', description: 'Elegantly stacked tennis bracelets', status: 'Active' });
    } else {
      console.log('Categories already exist, skipping category seed.');
    }

    let p1, p2;
    if (productCount === 0) {
      console.log('Creating Products...');
      p1 = await Product.create({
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
      });

      p2 = await Product.create({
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
      });

      await Product.create({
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
      });

      await Product.create({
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
      });

      await Product.create({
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
      });

      await Product.create({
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
      });
    } else {
      console.log('Products already exist, skipping product seed.');
    }

    if (blogCount === 0) {
      console.log('Creating Blogs...');
      await Blog.create({
        title: 'How to Choose the Perfect Diamond Ring',
        slug: 'how-to-choose-the-perfect-diamond-ring',
        excerpt: 'Discover the 4Cs of diamond quality and find a ring that will last a lifetime.',
        content: 'When shopping for a diamond ring, understanding the 4Cs—Cut, Color, Clarity, and Carat weight—is essential. The cut determines how brilliantly the diamond reflects light. Color grades range from D to Z. Clarity measures flaws, and Carat is the diamond weight.',
        coverImage: '/media/blog/1.jpg',
        category: 'Rings',
        status: 'Published'
      });

      await Blog.create({
        title: 'Top Jewelry Trends for Summer 2026',
        slug: 'top-jewelry-trends-for-summer-2026',
        excerpt: 'From bold hoops to colorful gemstone necklaces, check out the must-have accessories.',
        content: 'This summer is all about making a statement. Large gold hoop earrings are returning, along with layered pendant necklaces featuring colorful turquoise and emerald stones.',
        coverImage: '/media/blog/2.jpg',
        category: 'Earrings',
        status: 'Published'
      });
    } else {
      console.log('Blogs already exist, skipping blog seed.');
    }

    if (contactCount === 0) {
      console.log('Creating Contacts...');
      await Contact.create([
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
      ]);
    } else if (contactCount === 1) {
      console.log('Only 1 contact exists, seeding 2nd contact...');
      await Contact.create({
        name: 'Tran Thi B',
        email: 'customerB@gmail.com',
        subject: 'Delivery Time Query',
        message: 'Hi Mojuri team, does delivery to HCMC take 2 days? Thanks.',
        status: 'read'
      });
    } else {
      console.log('Contacts already exist, skipping contact seed.');
    }

    if (orderCount === 0) {
      console.log('Creating Orders...');
      const pList = await Product.find({}).exec();
      const refP1 = pList[0];
      const refP2 = pList[1];
      if (refP1 && refP2) {
        await Order.create([
          {
            customerName: 'Nguyen Van A',
            email: 'customerA@gmail.com',
            phone: '0912345678',
            address: '456 Nguyen Trai Street, Ward 7, District 5, Ho Chi Minh City',
            items: [
              { productId: refP1._id.toString(), name: refP1.name, price: refP1.price, quantity: 2, thumbnail: refP1.thumbnail },
              { productId: refP2._id.toString(), name: refP2.name, price: refP2.price, quantity: 1, thumbnail: refP2.thumbnail }
            ],
            subtotal: 390.00,
            shippingFee: 15.00,
            total: 405.00,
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
        ]);
      }
    } else if (orderCount === 1) {
      console.log('Only 1 order exists, seeding 2nd order...');
      const pList = await Product.find({}).exec();
      const refP2 = pList[1];
      if (refP2) {
        await Order.create({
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
        });
      }
    } else {
      console.log('Orders already exist, skipping order seed.');
    }

    console.log('MongoDB Seeding/Updating completed successfully!');
    
    // Also sync local db.json
    console.log('Syncing mock db.json...');
    await seedLocalMock();
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Seeding process failed:', error);
    mongoose.connection.close();
  }
}

async function seedLocalMock() {
  const fs = require('fs');
  const path = require('path');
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

  // 1. Check admin@mojuri.com
  const existingAdminIdx = dbData.User.findIndex(u => u.email === 'admin@mojuri.com');
  if (existingAdminIdx > -1) {
    dbData.User[existingAdminIdx].password = hashedAdminPassword;
    dbData.User[existingAdminIdx].role = 'admin';
    dbData.User[existingAdminIdx].status = 'Active';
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

  // 2. Check trungngo1903@gmail.com
  const existingTrungIdx = dbData.User.findIndex(u => u.email === 'trungngo1903@gmail.com');
  if (existingTrungIdx > -1) {
    dbData.User[existingTrungIdx].password = hashedTrungPassword;
    dbData.User[existingTrungIdx].role = 'admin';
    dbData.User[existingTrungIdx].status = 'Active';
    dbData.User[existingTrungIdx].updatedAt = new Date().toISOString();
    console.log('Updated existing mock user trungngo1903@gmail.com to Admin');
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
    console.log('Created new mock admin user trungngo1903@gmail.com');
  }

  // Check customerA@gmail.com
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
    console.log('Created new mock customer customerA@gmail.com');
  }

  // Check customerB@gmail.com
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
    console.log('Created new mock customer customerB@gmail.com');
  }

  // 3. Seed other collections if empty
  if (dbData.Category.length === 0) {
    console.log('Mock Category is empty, seeding categories...');
    dbData.Category = [
      { _id: 'cat_rings', name: 'Rings', slug: 'rings', description: 'Luxury Diamond and Gold Rings', status: 'Active', createdAt: new Date().toISOString() },
      { _id: 'cat_necklaces', name: 'Necklaces', slug: 'necklaces', description: 'Fine chains and gemstone pendants', status: 'Active', createdAt: new Date().toISOString() },
      { _id: 'cat_earrings', name: 'Earrings', slug: 'earrings', description: 'Gold hoops and diamond studs', status: 'Active', createdAt: new Date().toISOString() },
      { _id: 'cat_bracelets', name: 'Bracelets', slug: 'bracelets', description: 'Elegantly stacked tennis bracelets', status: 'Active', createdAt: new Date().toISOString() },
      { _id: 'cat_charms', name: 'Charms', slug: 'charms', description: 'Exquisite personalized charms', status: 'Active', createdAt: new Date().toISOString() }
    ];
  }

  if (dbData.Product.length === 0) {
    console.log('Mock Product is empty, seeding products...');
    dbData.Product = [
      {
        _id: 'prod_1',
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
        isNew: true,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_2',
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
        isNew: false,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_3',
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
        isNew: true,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_4',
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
        isNew: false,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_5',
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
        isNew: true,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_6',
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
        isNew: true,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_7',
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
        isNew: true,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_8',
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
        isNew: true,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_9',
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
        isNew: false,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_10',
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
        isNew: false,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_11',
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
        isNew: false,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'prod_12',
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
        isNew: true,
        createdAt: new Date().toISOString()
      }
    ];
  }

  if (dbData.Blog.length === 0) {
    console.log('Mock Blog is empty, seeding blogs...');
    dbData.Blog = [
      {
        _id: 'blog-1',
        title: 'How to Choose the Perfect Diamond Ring',
        slug: 'how-to-choose-the-perfect-diamond-ring',
        excerpt: 'Discover the 4Cs of diamond quality and find a ring that will last a lifetime.',
        content: 'When shopping for a diamond ring, understanding the 4Cs—Cut, Color, Clarity, and Carat weight—is essential. The cut determines how brilliantly the diamond reflects light. Color grades range from D to Z. Clarity measures flaws, and Carat is the diamond weight.',
        coverImage: '/media/blog/1.jpg',
        category: 'Rings',
        status: 'Published',
        createdAt: new Date().toISOString()
      },
      {
        _id: 'blog-2',
        title: 'Top Jewelry Trends for Summer 2026',
        slug: 'top-jewelry-trends-for-summer-2026',
        excerpt: 'From bold hoops to colorful gemstone necklaces, check out the must-have accessories.',
        content: 'This summer is all about making a statement. Large gold hoop earrings are returning, along with layered pendant necklaces featuring colorful turquoise and emerald stones.',
        coverImage: '/media/blog/2.jpg',
        category: 'Earrings',
        status: 'Published',
        createdAt: new Date().toISOString()
      }
    ];
  }

  if (dbData.Contact.length === 0) {
    console.log('Mock Contact is empty, seeding contacts...');
    dbData.Contact = [
      {
        _id: 'contact-1',
        name: 'Nguyen Van A',
        email: 'customerA@gmail.com',
        subject: 'Inquiry on Ring Sizes',
        message: 'Hello, I want to ask if the Classic Diamond Ring is available in size S? Thank you!',
        status: 'unread',
        createdAt: new Date().toISOString()
      },
      {
        _id: 'contact-2',
        name: 'Tran Thi B',
        email: 'customerB@gmail.com',
        subject: 'Delivery Time Query',
        message: 'Hi Mojuri team, does delivery to HCMC take 2 days? Thanks.',
        status: 'read',
        createdAt: new Date().toISOString()
      }
    ];
  } else if (dbData.Contact.length === 1) {
    console.log('Only 1 mock contact exists, seeding 2nd contact...');
    dbData.Contact.push({
      _id: 'contact-2',
      name: 'Tran Thi B',
      email: 'customerB@gmail.com',
      subject: 'Delivery Time Query',
      message: 'Hi Mojuri team, does delivery to HCMC take 2 days? Thanks.',
      status: 'read',
      createdAt: new Date().toISOString()
    });
  }

  if (dbData.Order.length === 0) {
    console.log('Mock Order is empty, seeding orders...');
    dbData.Order = [
      {
        _id: 'order-1',
        customerName: 'Nguyen Van A',
        email: 'customerA@gmail.com',
        phone: '0912345678',
        address: '456 Nguyen Trai Street, Ward 7, District 5, Ho Chi Minh City',
        items: [
          { productId: 'prod_1', name: 'Medium Flat Hoops', price: 100.00, quantity: 2, thumbnail: '/media/product/1.jpg' },
          { productId: 'prod_2', name: 'Twin Hoops', price: 90.00, quantity: 1, thumbnail: '/media/product/3.jpg' }
        ],
        subtotal: 290.00,
        shippingFee: 15.00,
        total: 305.00,
        paymentMethod: 'Credit Card',
        status: 'Pending',
        createdAt: new Date().toISOString()
      },
      {
        _id: 'order-2',
        customerName: 'Tran Thi B',
        email: 'customerB@gmail.com',
        phone: '0987654321',
        address: '789 Le Lai Street, District 1, Ho Chi Minh City',
        items: [
          { productId: 'prod_2', name: 'Twin Hoops', price: 90.00, quantity: 1, thumbnail: '/media/product/3.jpg' }
        ],
        subtotal: 90.00,
        shippingFee: 15.00,
        total: 105.00,
        paymentMethod: 'COD',
        status: 'Completed',
        createdAt: new Date().toISOString()
      }
    ];
  } else if (dbData.Order.length === 1) {
    console.log('Only 1 mock order exists, seeding 2nd order...');
    dbData.Order.push({
      _id: 'order-2',
      customerName: 'Tran Thi B',
      email: 'customerB@gmail.com',
      phone: '0987654321',
      address: '789 Le Lai Street, District 1, Ho Chi Minh City',
      items: [
        { productId: 'prod_2', name: 'Twin Hoops', price: 90.00, quantity: 1, thumbnail: '/media/product/3.jpg' }
      ],
      subtotal: 90.00,
      shippingFee: 15.00,
      total: 105.00,
      paymentMethod: 'COD',
      status: 'Completed',
      createdAt: new Date().toISOString()
    });
  }

  fs.writeFileSync(dbPath, JSON.stringify(dbData, null, 2), 'utf8');
  console.log('Seeded directly into db.json mock successfully!');
}

seed();
