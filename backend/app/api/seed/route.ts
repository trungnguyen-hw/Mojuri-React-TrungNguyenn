import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Product } from '@/models/Product';
import { Category } from '@/models/Category';
import { Blog } from '@/models/Blog';
import { Contact } from '@/models/Contact';
import { User } from '@/models/User';
import { Order } from '@/models/Order';
import { corsHeaders, handleOptions } from '@/utils/cors';
import bcrypt from 'bcryptjs';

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

export async function OPTIONS() {
  return handleOptions();
}

export async function POST(req: Request) {
  try {
    const secret = req.headers.get('x-seed-secret');
    const expectedSecret = process.env.SEED_SECRET;

    if (!expectedSecret || secret !== expectedSecret) {
      return NextResponse.json(
        { message: 'Không có quyền truy cập. Secret không chính xác.' },
        { status: 403, headers: corsHeaders }
      );
    }

    await dbConnect();

    // 1. Seed Categories (idempotent)
    for (const cat of categoriesData) {
      await Category.findOneAndUpdate(
        { slug: cat.slug },
        { $set: cat },
        { upsert: true, new: true }
      );
    }

    // 2. Seed Products (idempotent)
    for (const prod of productsData) {
      await Product.findOneAndUpdate(
        { slug: prod.slug },
        { $set: prod },
        { upsert: true, new: true }
      );
    }

    // 3. Seed Blogs (idempotent)
    for (const blog of blogsData) {
      await Blog.findOneAndUpdate(
        { slug: blog.slug },
        { $set: blog },
        { upsert: true, new: true }
      );
    }

    // 4. Seed Contacts (idempotent)
    for (const contact of contactsData) {
      await Contact.findOneAndUpdate(
        { email: contact.email, subject: contact.subject },
        { $set: contact },
        { upsert: true, new: true }
      );
    }

    // 5. Seed Users (idempotent)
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

    return NextResponse.json(
      { message: 'Database seeded successfully on Vercel!' },
      { status: 200, headers: corsHeaders }
    );
  } catch (error: any) {
    console.error('Seeding process failed:', error);
    return NextResponse.json(
      { message: 'Lỗi máy chủ nội bộ trong quá trình seed', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}
