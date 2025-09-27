import { NextResponse } from 'next/server';
import db from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.max(1, parseInt(searchParams.get('limit') || '10'));
    const offset = (page - 1) * limit;

    const [inventories, total] = await Promise.all([
      db.inventory.findMany({
        select: {
          id: true,
          name: true,
          type: true,
          price: true,
          stock: true,
          unit: true,
          description: true,
          image: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip: offset,
        take: limit
      }),
      db.inventory.count()
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      success: true,
      data: inventories,
      pagination: {
        total,
        page,
        limit,
        totalPages
      },
      message: "Inventories retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching inventories:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch inventories",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, type, price, stock, unit, description, image } = body;

    // Validate required fields
    if (!name || !type || !price || !stock || !unit) {
      return NextResponse.json(
        {
          success: false,
          message: "Required fields are missing",
        },
        { status: 400 }
      );
    }

    const inventory = await db.inventory.create({
      data: {
        name,
        type,
        price: parseFloat(price),
        stock: parseInt(stock),
        unit,
        description,
        image,
      },
    });

    return NextResponse.json({
      success: true,
      data: inventory,
      message: "Inventory created successfully"
    }, { status: 201 });
  } catch (error) {
    console.error("Error creating inventory:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create inventory",
      },
      { status: 500 }
    );
  }
}