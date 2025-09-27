import { Field } from "@/app/dashboard/fields/columns";

interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface FieldsResponse {
  data: Field[];
  pagination: PaginationInfo;
}

interface GetFieldsParams {
  page?: number;
  limit?: number;
  status?: string;
}

interface CreateFieldData {
  name: string;
  price: number;
  description?: string;
  status?: 'available' | 'maintenance' | 'booked';
}

interface UpdateFieldData {
  name?: string;
  price?: number;
  description?: string;
  status?: 'available' | 'maintenance' | 'booked';
}

class FieldService {
  async getFields({ page = 1, limit = 10, status }: GetFieldsParams = {}): Promise<FieldsResponse> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });

      if (status) {
        params.append('status', status);
      }

      const response = await fetch(`/api/fields?${params}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (!response.ok || result.status >= 400) {
        throw new Error(result.message || 'Failed to fetch fields');
      }

      return {
        data: result.data,
        pagination: result.pagination
      };
    } catch (error) {
      console.error('Error fetching fields:', error);
      throw error;
    }
  }

  async createField(data: CreateFieldData): Promise<Field> {
    try {
      const response = await fetch('/api/fields', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || result.status >= 400) {
        throw new Error(result.message || 'Failed to create field');
      }

      return result.data;
    } catch (error) {
      console.error('Error creating field:', error);
      throw error;
    }
  }
}

export const fieldService = new FieldService();