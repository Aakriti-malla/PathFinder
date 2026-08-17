import { NextRequest, NextResponse } from "next/server";
import { searchGraph } from "@/app/lib/queries";

export async function GET(request: NextRequest) {
  try {
    const search = request.nextUrl.searchParams.get("q");

    if (!search?.trim()) {
      return NextResponse.json({
        success: true,
        data: [],
      });
    }

    const results = await searchGraph(search.trim());

    return NextResponse.json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.error("Graph search failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to search the career graph",
      },
      { status: 503 }
    );
  }
}