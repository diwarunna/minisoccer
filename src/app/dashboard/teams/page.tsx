"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { DataTable } from "@/components/datatable";
import { columns, Team } from "./columns";
import { Button } from "@/components/ui/button";
import { Plus, RefreshCcw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getTeams } from "@/lib/services/team.service";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import CreateTeamForm from "./create";

export default function TeamsPage() {
  const [data, setData] = useState<Team[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const router = useRouter();

  const refreshData = useCallback(async (page = currentPage, limit = pageSize) => {
    setLoading(true);
    try {
      const response = await getTeams(page, limit);
      setData(response.data);
      setTotalPages(response.pagination.totalPages);
      setTotalItems(response.pagination.total);
      setCurrentPage(response.pagination.page);
      setPageSize(response.pagination.limit);
    } catch (error) {
      console.error('Error fetching teams:', error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <DashboardPageLayout
      title="Teams"
      description="Manage your teams and their details"
      action={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => refreshData()}
            disabled={loading}
          >
            <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Team
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Team</DialogTitle>
              </DialogHeader>
              <CreateTeamForm onSuccess={refreshData} />
            </DialogContent>
          </Dialog>
        </div>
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