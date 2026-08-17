import { NextRequest, NextResponse } from "next/server";
import { exploreCareerPath } from "@/app/lib/queries";

export async function GET(request: NextRequest) {
  try {
    const roleId = request.nextUrl.searchParams.get("roleId");

    if (!roleId) {
      return NextResponse.json(
        {
          success: false,
          message: "roleId is required",
        },
        { status: 400 }
      );
    }

    const paths = await exploreCareerPath(roleId);

    return NextResponse.json({
      success: true,
      data: paths,
    });
  } catch (error) {
    console.error("Failed to explore career path:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to explore career path",
      },
      { status: 503 }
    );
  }
}