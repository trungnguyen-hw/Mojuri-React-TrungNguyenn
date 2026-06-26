import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { Contact } from '@/models/Contact';
import { isAdmin } from '@/utils/auth';
import { ContactSchema } from '@/utils/validators';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: Request) {
  try {
    await dbConnect();
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    return NextResponse.json(contacts, { status: 200, headers: corsHeaders });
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
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Dữ liệu không hợp lệ', errors: parsed.error.format() },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const contact = await Contact.create(parsed.data);
    
    return NextResponse.json(
      { message: 'Gửi tin nhắn liên hệ thành công', contact },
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
