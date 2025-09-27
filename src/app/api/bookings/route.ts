import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.max(1, parseInt(searchParams.get('limit') || '10'));
    const offset = (page - 1) * limit;

    const [bookings, total] = await Promise.all([
      db.booking.findMany({
        select: {
          id: true,
          cutomerName: true,
          customerEmail: true,
          customerPhone: true,
          startTime: true,
          endTime: true,
          status: true,
          notes: true,
          field: {
            select: {
              id: true,
              name: true,
              price: true
            }
          },
          team: {
            select: {
              id: true,
              name: true
            }
          },
          Transaction: {
            select: {
              id: true,
              amount: true,
              status: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip: offset,
        take: limit
      }),
      db.booking.count()
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      success: true,
      status: 200,
      data: bookings,
      pagination: {
        total,
        page,
        limit,
        totalPages
      },
      message: "Bookings retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json(
      {
        status: 500,
        message: "Failed to fetch bookings",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      fieldId,
      cutomerName,
      customerEmail,
      customerPhone,
      teamId,
      startTime,
      endTime,
      notes 
    } = body;

    // Validate required fields
    if (!fieldId || !cutomerName || !customerEmail || !customerPhone || !teamId || !startTime || !endTime) {
      return NextResponse.json(
        {
          status: 400,
          message: "Missing required fields",
        },
        { status: 400 }
      );
    }

    // Check if field exists
    const field = await db.field.findUnique({
      where: { id: fieldId }
    });

    if (!field) {
      return NextResponse.json(
        {
          status: 404,
          message: "Field not found",
        },
        { status: 404 }
      );
    }

    // Check if team exists
    const team = await db.team.findUnique({
      where: { id: teamId }
    });

    if (!team) {
      return NextResponse.json(
        {
          status: 404,
          message: "Team not found",
        },
        { status: 404 }
      );
    }

    // Check for booking conflicts
    const conflictingBooking = await db.booking.findFirst({
      where: {
        fieldId,
        OR: [
          {
            AND: [
              { startTime: { lte: new Date(startTime) } },
              { endTime: { gt: new Date(startTime) } }
            ]
          },
          {
            AND: [
              { startTime: { lt: new Date(endTime) } },
              { endTime: { gte: new Date(endTime) } }
            ]
          }
        ]
      }
    });

    if (conflictingBooking) {
      return NextResponse.json(
        {
          status: 409,
          message: "This time slot is already booked",
        },
        { status: 409 }
      );
    }

    // Create booking with transaction
    const booking = await db.booking.create({
      data: {
        fieldId,
        cutomerName,
        customerEmail,
        customerPhone,
        teamId,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        notes,
        status: "pending",
        Transaction: {
          create: {
            amount: field.price,
            status: "pending",
            userId: "system", // You might want to get this from the session if available
          }
        }
      },
      include: {
        field: true,
        team: true,
        Transaction: true
      }
    });

    return NextResponse.json({
      status: 201,
      data: booking,
      message: "Booking created successfully"
    }, { status: 201 });
  } catch (error) {
    console.error("Error creating booking:", error);
    let status = 500;
    let message = "Failed to create booking";

    if (error instanceof Error) {
      if (error.message === "Field not found" || error.message === "Team not found") {
        status = 404;
        message = error.message;
      } else if (error.message === "This time slot is already booked") {
        status = 409;
        message = error.message;
      }
    }

    return NextResponse.json(
      {
        status,
        message,
      },
      { status }
    );
  }
}
