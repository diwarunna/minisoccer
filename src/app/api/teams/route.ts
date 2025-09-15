import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.max(1, parseInt(searchParams.get('limit') || '10'));
    const offset = (page - 1) * limit;

    const [teams, total] = await Promise.all([
      db.team.findMany({
        select: {
          id: true,
          name: true,
          description: true,
          logo: true,
          createdAt: true,
          updatedAt: true,
          // Include related data if needed
          // players: {
          //   select: {
          //     id: true,
          //     name: true
          //   }
          // }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip: offset,
        take: limit
      }),
      db.team.count()
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      success: true,
      status: 200,
      data: teams,
      pagination: {
        total,
        page,
        limit,
        totalPages
      },
      message: "Teams retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching teams:", error);
    return NextResponse.json(
      {
        status: 500,
        message: "Failed to fetch teams",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, logo } = body;

    // Validate required fields
    if (!name) {
      return NextResponse.json(
        {
          status: 400,
          message: "Team name is required",
        },
        { status: 400 }
      );
    }

    const team = await db.team.create({
      data: {
        name,
        description,
        logo,
      },
    });

    return NextResponse.json({
      status: 201,
      data: team,
      message: "Team created successfully"
    }, { status: 201 });
  } catch (error) {
    console.error("Error creating team:", error);
    return NextResponse.json(
      {
        status: 500,
        message: "Failed to create team",
      },
      { status: 500 }
    );
  }
}