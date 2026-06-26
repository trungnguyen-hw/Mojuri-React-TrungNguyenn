import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Product } from '@/models/Product';
import { isAdmin } from '@/utils/auth';
import { ProductSchema } from '@/utils/validators';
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
    
    // Check by id or slug
    let product;
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(id);
    } else {
      product = await Product.findOne({ slug: id });
    }
    
    if (!product) {
      return NextResponse.json(
        { message: 'Không tìm thấy sản phẩm' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(product, { status: 200, headers: corsHeaders });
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
    
    // Validation
    const parsed = ProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Dữ liệu không hợp lệ', errors: parsed.error.format() },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const product = await Product.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true }
    );
    
    if (!product) {
      return NextResponse.json(
        { message: 'Không tìm thấy sản phẩm để cập nhật' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(
      { message: 'Cập nhật sản phẩm thành công', product },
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
    
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return NextResponse.json(
        { message: 'Không tìm thấy sản phẩm để xóa' },
        { status: 404, headers: corsHeaders }
      );
    }
    
    return NextResponse.json(
      { message: 'Xóa sản phẩm thành công' },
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
