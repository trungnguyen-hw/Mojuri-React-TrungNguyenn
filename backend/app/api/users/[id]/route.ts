import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { User } from '@/models/User';
import { isAdmin } from '@/utils/auth';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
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
    const { role, status } = body;
    
    const updateData: any = {};
    if (role && ['admin', 'user'].includes(role)) {
      updateData.role = role;
    }
    if (status && ['Active', 'Inactive', 'Blocked'].includes(status)) {
      updateData.status = status;
    }
    
    const user = await User.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return NextResponse.json(
        { message: 'Không tìm thấy người dùng.' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(
      { message: 'Cập nhật thông tin người dùng thành công', user },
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

export async function DELETE(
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
    
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return NextResponse.json(
        { message: 'Không tìm thấy người dùng để xóa.' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(
      { message: 'Xóa người dùng thành công' },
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
