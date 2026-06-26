import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Contact } from '@/models/Contact';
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
    
    const { status } = body;
    if (!status || !['unread', 'read'].includes(status)) {
      return NextResponse.json(
        { message: 'Trạng thái liên hệ không hợp lệ.' },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const contact = await Contact.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );
    
    if (!contact) {
      return NextResponse.json(
        { message: 'Không tìm thấy tin nhắn liên hệ' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(
      { message: 'Cập nhật trạng thái tin nhắn thành công', contact },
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
    
    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) {
      return NextResponse.json(
        { message: 'Không tìm thấy liên hệ để xóa' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(
      { message: 'Xóa liên hệ thành công' },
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
