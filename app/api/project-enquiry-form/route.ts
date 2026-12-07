import { NextRequest, NextResponse } from "next/server";
import { submitProjectEnquiryForm } from "@/lib/portfolio";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const blocked = await checkRateLimit(req, "project_enquiry");

  if (blocked) return blocked;

  try {
    const body = await req.json();

    const result = await submitProjectEnquiryForm(body);

    return NextResponse.json(
      { success: true, result },
      { status: 200 }
    );
  } catch (error: any) {
    const { status, message } = JSON.parse(error.message);
    
    return NextResponse.json({ error: message }, { status });
  }
}