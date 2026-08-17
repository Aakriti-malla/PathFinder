import { NextResponse } from "next/server";
import { getRoleDetails } from "@/app/lib/queries";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const role = await getRoleDetails(id);

    if (!role) {
      return NextResponse.json(
        {
          success: false,
          message: "Career role not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: role,
    });
  } catch (error) {
    console.error("Failed to fetch role:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load career role",
      },
      { status: 503 }
    );
  }
}