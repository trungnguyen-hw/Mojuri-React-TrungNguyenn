import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Blog } from '@/models/Blog';
import { getAuthUser, isAdmin } from '@/utils/auth';
import { BlogSchema } from '@/utils/validators';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: Request) {
  try {
    await dbConnect();
    
    // Check auth to see if request is from admin (to see drafts)
    const user = await getAuthUser(req);
    const filter: any = {};
    
    if (!user || user.role !== 'admin') {
      filter.status = 'Published';
    }
    
    const blogs = await Blog.find(filter).sort({ createdAt: -1 });
    return NextResponse.json(blogs, { status: 200, headers: corsHeaders });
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
    const parsed = BlogSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Dữ liệu không hợp lệ', errors: parsed.error.format() },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const blogData = parsed.data;
    if (!blogData.slug) {
      blogData.slug = blogData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
    
    const blogExists = await Blog.findOne({ slug: blogData.slug });
    if (blogExists) {
      return NextResponse.json(
        { message: 'Bài viết có tiêu đề này đã tồn tại' },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const blog = await Blog.create(blogData);
    
    return NextResponse.json(
      { message: 'Tạo bài viết thành công', blog },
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
