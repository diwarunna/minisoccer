import { Team } from "@/app/dashboard/teams/columns";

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
  pagination?: PaginationInfo;
}

interface TeamsResponse {
  data: Team[];
  pagination: PaginationInfo;
}

export async function getTeams(page = 1, limit = 10): Promise<TeamsResponse> {
  try {
    const response = await fetch(`/api/teams?page=${page}&limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const result = await response.json();

    if (!response.ok || result.status >= 400) {
      throw new Error(result.message || 'Failed to fetch teams');
    }

    if (!result.data || !Array.isArray(result.data)) {
      throw new Error('Invalid response format');
    }

    return {
      data: result.data.map((team: any) => ({
        ...team,
        createdAt: new Date(team.createdAt),
        updatedAt: new Date(team.updatedAt)
      })),
      pagination: result.pagination || {
        page: 1,
        limit: 10,
        total: result.data.length,
        totalPages: 1
      }
    };
  } catch (error) {
    console.error('Error fetching teams:', error);
    throw error;
  }
}

interface CreateTeamData {
  name: string;
  description?: string;
  logo?: string;
}

export async function createTeam(data: CreateTeamData): Promise<Team> {
  try {
    const response = await fetch('/api/teams', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create team');
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error creating team:', error);
    throw error;
  }
}