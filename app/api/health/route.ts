import { verifyDatabaseConnection } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await verifyDatabaseConnection();

    return NextResponse.json({
      success: true,
      database: "connected",
    });
  } catch (error) {
    console.error("CognoDB connection error:", error);

    return NextResponse.json(
      {
        success: false,
        database: "disconnected",
        message: "Unable to connect to CognoDB",
      },
      { status: 503 }
    );
  }
}