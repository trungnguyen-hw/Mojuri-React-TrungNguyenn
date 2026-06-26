import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Order } from '@/models/Order';
import { getAuthUser, isAdmin } from '@/utils/auth';
import { OrderSchema } from '@/utils/validators';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: Request) {
  try {
    await dbConnect();
    
    const user = await getAuthUser(req);
    let orders;
    if (!user || user.role === 'admin') {
      // Public or admin gets all orders
      orders = await Order.find({}).sort({ createdAt: -1 });
    } else {
      // Customer gets only their orders
      orders = await Order.find({ email: user.email }).sort({ createdAt: -1 });
    }
    
    return NextResponse.json(orders, { status: 200, headers: corsHeaders });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: 'Lỗi máy chủ nội bộ', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    
    // Validation
    const parsed = OrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Dữ liệu đơn hàng không hợp lệ', errors: parsed.error.format() },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const order = await Order.create(parsed.data);
    
    return NextResponse.json(
      { message: 'Đặt hàng thành công', orderId: order._id, order },
      { status: 201, headers: corsHeaders }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: 'Lỗi máy chủ nội bộ', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}
