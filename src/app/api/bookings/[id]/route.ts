import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const { status, paymentStatus } = body;

    if (!status && !paymentStatus) {
      return NextResponse.json(
        {
          status: 400,
          message: "Status or payment status is required"
        },
        { status: 400 }
      );
    }

    // Check if booking exists
    const booking = await db.booking.findUnique({
      where: { id },
      include: {
        Transaction: true
      }
    });

    if (!booking) {
      return NextResponse.json(
        {
          status: 404,
          message: "Booking not found"
        },
        { status: 404 }
      );
    }

    // Update booking status if provided
    if (status) {
      await db.booking.update({
        where: { id },
        data: { status }
      });
    }

    // Update transaction status if provided
    if (paymentStatus && booking.Transaction) {
      await db.transaction.updateMany({
        where: { bookingId: booking.id },
        data: { status: paymentStatus }
      });
    }

    // Get updated booking with all relations
    const updatedBooking = await db.booking.findUnique({
      where: { id },
      include: {
        field: true,
        team: true,
        Transaction: true
      }
    });

    return NextResponse.json({
      status: 200,
      data: updatedBooking,
      message: "Booking updated successfully"
    });
  } catch (error) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      {
        status: 500,
        message: "Failed to update booking"
      },
      { status: 500 }
    );
  }
}