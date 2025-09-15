import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      db.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          emailVerified: true,
          image: true,
          createdAt: true,
          updatedAt: true
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take: limit
      }),
      db.user.count()
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      status: 200,
      data: users,
      pagination: {
        total,
        page,
        limit,
        totalPages
      },
      message: "Users retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      {
        status: 500,
        message: "Failed to fetch users",
      },
      { status: 500 }
    );
  }
}