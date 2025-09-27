import { Booking } from "@/app/dashboard/bookings/columns";

interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface BookingsResponse {
  data: Booking[];
  pagination: PaginationInfo;
}

interface UpdateBookingData {
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus?: 'unpaid' | 'paid' | 'refunded';
}

export async function getBookings(page = 1, limit = 10): Promise<BookingsResponse> {
  try {
    const response = await fetch(`/api/bookings?page=${page}&limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const result = await response.json();

    if (!response.ok || result.status >= 400) {
      throw new Error(result.message || 'Failed to fetch bookings');
    }

    return {
      data: result.data,
      pagination: result.pagination
    };
  } catch (error) {
    console.error('Error fetching bookings:', error);
    throw error;
  }
}

export async function updateBooking(id: string, data: UpdateBookingData): Promise<Booking> {
  try {
    const response = await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok || result.status >= 400) {
      throw new Error(result.message || 'Failed to update booking');
    }

    return result.data;
  } catch (error) {
    console.error('Error updating booking:', error);
    throw error;
  }
}
