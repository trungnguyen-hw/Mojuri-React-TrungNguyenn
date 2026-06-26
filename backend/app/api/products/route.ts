import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Product } from '@/models/Product';
import { isAdmin } from '@/utils/auth';
import { ProductSchema } from '@/utils/validators';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: Request) {
  try {
    await dbConnect();
    
    // Parse query params
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort');
    
    const filter: any = {};
    
    if (category && category !== 'All') {
      filter.category = new RegExp('^' + category + '$', 'i');
    }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    let query = Product.find(filter);
    
    // Sorting
    if (sort) {
      if (sort === 'price-asc') {
        query = query.sort({ price: 1 });
      } else if (sort === 'price-desc') {
        query = query.sort({ price: -1 });
      } else if (sort === 'name-asc') {
        query = query.sort({ name: 1 });
      } else if (sort === 'name-desc') {
        query = query.sort({ name: -1 });
      }
    } else {
      query = query.sort({ createdAt: -1 });
    }
    
    const products = await query.exec();
    
    return NextResponse.json(products, { status: 200, headers: corsHeaders });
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
    // Check permission
    const authorized = await isAdmin(req);
    if (!authorized) {
      return NextResponse.json(
        { message: 'Không có quyền truy cập. Yêu cầu quyền quản trị viên.' },
        { status: 403, headers: corsHeaders }
      );
    }
    
    await dbConnect();
    const body = await req.json();
    
    // Validation
    const parsed = ProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Dữ liệu không hợp lệ', errors: parsed.error.format() },
        { status: 400, headers: corsHeaders }
      );
    }
    
    // Generate slug from name if not provided
    const productData = parsed.data;
    if (!productData.slug) {
      productData.slug = productData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
    
    const product = await Product.create(productData);
    
    return NextResponse.json(
      { message: 'Tạo sản phẩm thành công', product },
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
