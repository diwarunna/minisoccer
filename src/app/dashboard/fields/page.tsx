"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { DataTable } from "@/components/datatable";
import { columns, Field } from "./columns";
import { Button } from "@/components/ui/button";
import { Plus, RefreshCcw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { fieldService } from "@/lib/services/field.service";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import CreateField from "./create-field";

export default function FieldsPage() {
  const [data, setData] = useState<Field[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const router = useRouter();

  const refreshData = useCallback(async (page = currentPage, limit = pageSize) => {
    setLoading(true);
    try {
      const response = await fieldService.getFields({ page, limit });
      setData(response.data);
      setTotalPages(response.pagination.totalPages);
      setTotalItems(response.pagination.total);
      setCurrentPage(response.pagination.page);
      setPageSize(response.pagination.limit);
    } catch (error) {
      console.error('Error fetching fields:', error);
      toast.error('Failed to fetch fields');
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize]);

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <DashboardPageLayout
      title="Fields"
      description="Manage your fields and their details"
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
                Create Field
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Field</DialogTitle>
              </DialogHeader>
              <CreateField onSuccess={refreshData} />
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