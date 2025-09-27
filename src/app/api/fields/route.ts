import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.max(1, parseInt(searchParams.get('limit') || '10'));
    const offset = (page - 1) * limit;
    const status = searchParams.get("status");

    const where = status ? { status } : {};

    const [fields, total] = await Promise.all([
      db.field.findMany({
        where,
        select: {
          id: true,
          name: true,
          description: true,
          price: true,
          status: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip: offset,
        take: limit
      }),
      db.field.count({ where })
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      status: 200,
      data: fields,
      pagination: {
        total,
        page,
        limit,
        totalPages
      },
      message: "Fields retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching fields:", error);
    return NextResponse.json(
      {
        status: 500,
        message: "Failed to fetch fields",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, price, description, status } = body;

    if (!name || !price) {
      return NextResponse.json(
        {
          status: 400,
          message: "Name and price are required",
        },
        { status: 400 }
      );
    }

    const field = await db.field.create({
      data: {
        name,
        price: Number(price),
        description,
        status: status || 'available'
      },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      }
    });

    return NextResponse.json({
      status: 201,
      data: field,
      message: "Field created successfully"
    }, { status: 201 });
  } catch (error) {
    console.error("Error creating field:", error);
    return NextResponse.json(
      {
        status: 500,
        message: "Failed to create field",
      },
      { status: 500 }
    );
  }
}