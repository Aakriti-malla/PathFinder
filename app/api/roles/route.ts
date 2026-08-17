import { NextResponse } from "next/server";
import { getRoles } from "@/app/lib/queries";

export async function GET() {
  try {
    const roles = await getRoles();

    return NextResponse.json({
      success: true,
      data: roles,
    });
  } catch (error) {
    console.error("Failed to fetch roles:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load career roles",
      },
      { status: 503 }
    );
  }
}