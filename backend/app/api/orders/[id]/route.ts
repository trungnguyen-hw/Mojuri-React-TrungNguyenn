import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Order } from '@/models/Order';
import { getAuthUser, isAdmin } from '@/utils/auth';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();
    const { id } = params;
    
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json(
        { message: 'Không thể xác thực người dùng.' },
        { status: 401, headers: corsHeaders }
      );
    }
    
    const order = await Order.findById(id);
    if (!order) {
      return NextResponse.json(
        { message: 'Không tìm thấy đơn hàng' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    // Check permission: Admin or Order owner
    if (user.role !== 'admin' && order.email !== user.email) {
      return NextResponse.json(
        { message: 'Bạn không có quyền truy cập thông tin đơn hàng này.' },
        { status: 403, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(order, { status: 200, headers: corsHeaders });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: 'Lỗi máy chủ nội bộ', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const authorized = await isAdmin(req);
    if (!authorized) {
      return NextResponse.json(
        { message: 'Không có quyền truy cập. Yêu cầu quyền quản trị viên.' },
        { status: 403, headers: corsHeaders }
      );
    }
    
    await dbConnect();
    const { id } = params;
    const body = await req.json();
    
    // Validate status value
    const { status } = body;
    if (!status || !['Pending', 'Processing', 'Shipping', 'Shipped', 'Delivered', 'Completed', 'Cancelled'].includes(status)) {
      return NextResponse.json(
        { message: 'Trạng thái đơn hàng không hợp lệ.' },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const order = await Order.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );
    
    if (!order) {
      return NextResponse.json(
        { message: 'Không tìm thấy đơn hàng' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(
      { message: 'Cập nhật trạng thái đơn hàng thành công', order },
      { status: 200, headers: corsHeaders }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: 'Lỗi máy chủ nội bộ', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}
