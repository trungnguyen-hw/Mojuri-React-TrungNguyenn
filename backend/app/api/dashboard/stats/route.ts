import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Product } from '@/models/Product';
import { Order } from '@/models/Order';
import { User } from '@/models/User';
import { Blog } from '@/models/Blog';
import { Contact } from '@/models/Contact';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: Request) {
  try {
    await dbConnect();

    // Query all datasets
    const products = await Product.find({}).exec();
    const orders = await Order.find({}).exec();
    const users = await User.find({}).exec();
    const blogs = await Blog.find({}).exec();
    const contacts = await Contact.find({}).exec();

    // Filter customers (role user)
    const totalCustomers = users.filter((u: any) => u.role !== 'admin').length;

    // Filter valid orders for revenue calculation
    const validOrders = orders.filter((o: any) => o.status !== 'Cancelled');
    
    // Revenue calculations
    const totalRevenue = validOrders.reduce((sum: number, o: any) => sum + (o.total || 0), 0);

    // Revenue today
    const todayStr = new Date().toISOString().split('T')[0];
    const revenueToday = validOrders
      .filter((o: any) => o.createdAt?.startsWith(todayStr))
      .reduce((sum: number, o: any) => sum + (o.total || 0), 0);

    // Monthly revenue
    const currentMonthStr = new Date().toISOString().substring(0, 7); // e.g. "2026-06"
    const revenueMonth = validOrders
      .filter((o: any) => o.createdAt?.startsWith(currentMonthStr))
      .reduce((sum: number, o: any) => sum + (o.total || 0), 0);

    const pendingOrders = orders.filter((o: any) => o.status === 'Pending').length;

    // Low stock products (stock <= 5)
    const lowStockProducts = products
      .filter((p: any) => (p.stock !== undefined ? p.stock : 0) <= 5)
      .map((p: any) => ({
        id: p._id || p.id,
        name: p.name,
        stock: p.stock || 0,
        price: p.price || 0,
        thumbnail: p.thumbnail
      }));

    // Recent orders: get first 5 sorted by createdAt desc
    const recentOrders = [...orders]
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
      .map((o: any) => ({
        id: o._id || o.id,
        customerName: o.customerName || 'Khách vãng lai',
        createdAt: o.createdAt,
        total: o.total || 0,
        status: o.status || 'Pending'
      }));

    // Best selling products count
    const salesCountMap: Record<string, { count: number; name: string; thumbnail: string; price: number }> = {};
    
    products.forEach((p: any) => {
      salesCountMap[p._id || p.id] = {
        count: 0,
        name: p.name,
        thumbnail: p.thumbnail,
        price: p.price || 0
      };
    });

    orders.forEach((o: any) => {
      if (o.status !== 'Cancelled') {
        (o.items || []).forEach((item: any) => {
          const pId = item.productId;
          if (salesCountMap[pId]) {
            salesCountMap[pId].count += (item.quantity || 0);
          }
        });
      }
    });

    const bestSellingProducts = Object.keys(salesCountMap)
      .map(key => ({
        id: key,
        ...salesCountMap[key]
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
      .filter(p => p.count > 0);

    const stats = {
      totalProducts: products.length,
      totalOrders: orders.length,
      totalCustomers,
      totalUsers: users.length,
      totalBlogs: blogs.length,
      totalContacts: contacts.length,
      totalRevenue,
      revenueToday,
      revenueMonth,
      pendingOrders,
      lowStockProducts,
      recentOrders,
      bestSellingProducts
    };

    return NextResponse.json(stats, { status: 200, headers: corsHeaders });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: 'Lỗi máy chủ nội bộ', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}
