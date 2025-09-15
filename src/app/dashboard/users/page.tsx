"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { DataTable } from "@/components/datatable";
import { columns, User } from "./columns";
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { getUsers } from "@/lib/services/user.service";
import { useEffect } from "react";

export default function UsersPage() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const router = useRouter();

  const refreshData = useCallback(async (page = currentPage, limit = pageSize) => {
    setLoading(true);
    try {
      const response = await getUsers(page, limit);
      setData(response.data);
      setTotalPages(response.pagination.totalPages);
      setTotalItems(response.pagination.total);
      setCurrentPage(response.pagination.page);
      setPageSize(response.pagination.limit);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize]);

  // Load users on component mount
  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <DashboardPageLayout
      title="Users"
      description="Manage user accounts and their permissions"
      action={
        <Button
          variant="outline"
          size="icon"
          onClick={refreshData}
          disabled={loading}
        >
          <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      }
    >
      <DataTable 
        columns={columns} 
        data={data}
        pagination={{
          pageSize,
          pageCount: totalPages,
          page: currentPage,
          total: totalItems,
          onChange: (page) => refreshData(page, pageSize)
        }}
      />
    </DashboardPageLayout>
  );
}