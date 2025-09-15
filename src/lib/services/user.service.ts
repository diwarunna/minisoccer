import { User } from "@/app/dashboard/users/columns";

interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface ApiResponse<T> {
  status: number;
  data: T;
  message: string;
  pagination: PaginationInfo;
}

interface UsersResponse {
  data: User[];
  pagination: PaginationInfo;
}

export async function getUsers(page = 1, limit = 10): Promise<UsersResponse> {
  try {
    const response = await fetch(`/api/users?page=${page}&limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }

    const result = await response.json() as ApiResponse<User[]>;
    return {
      data: result.data,
      pagination: result.pagination
    };
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
}