import { Inventory } from "@/app/dashboard/inventories/columns";

interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface InventoriesResponse {
  data: Inventory[];
  pagination: PaginationInfo;
}

export async function getInventories(page = 1, limit = 10): Promise<InventoriesResponse> {
  try {
    const response = await fetch(`/api/inventories?page=${page}&limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Failed to fetch inventories');
    }

    return {
      data: result.data,
      pagination: result.pagination
    };
  } catch (error) {
    console.error('Error fetching inventories:', error);
    throw error;
  }
}

interface CreateInventoryData {
  name: string;
  type: 'FOOD' | 'BEVERAGE';
  price: number;
  stock: number;
  unit: string;
  description?: string;
  image?: string;
}

export async function createInventory(data: CreateInventoryData): Promise<Inventory> {
  try {
    const response = await fetch('/api/inventories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Failed to create inventory');
    }

    return result.data;
  } catch (error) {
    console.error('Error creating inventory:', error);
    throw error;
  }
}