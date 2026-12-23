import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    roll_no: "2500320101129",
    problem: 2,
    commit: "CloudWise"
  });
}