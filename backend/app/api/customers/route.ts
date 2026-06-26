import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { User } from '@/models/User';
import { Order } from '@/models/Order';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: Request) {
  try {
    await dbConnect();

    const users = await User.find({}).exec();
    const orders = await Order.find({}).exec();

    // Filter out admins to get only customers
    const clientUsers = users.filter((u: any) => u.role !== 'admin');

    const customers = clientUsers.map((u: any) => {
      const userOrders = orders.filter((o: any) => o.email?.toLowerCase() === u.email?.toLowerCase());
      const totalSpent = userOrders
        .filter((o: any) => o.status !== 'Cancelled')
        .reduce((sum: number, o: any) => sum + (o.total || 0), 0);

      const phone = u.phone || (userOrders.length > 0 ? userOrders[0].phone || '' : '');

      return {
        _id: u._id || u.id,
        name: u.name,
        email: u.email,
        phone: phone,
        totalOrders: userOrders.length,
        totalSpent: totalSpent,
        status: u.status === 'Blocked' ? 'Blocked' : 'Active'
      };
    });

    return NextResponse.json({ success: true, customers }, { status: 200, headers: corsHeaders });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: 'Lỗi máy chủ nội bộ', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}
