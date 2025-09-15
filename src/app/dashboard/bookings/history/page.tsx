"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { DataTable } from "@/components/datatable";
import { columns, BookingHistory } from "./columns";

const data: BookingHistory[] = []; // This will be replaced with actual data from your API

export default function HistoryPage() {
  return (
    <DashboardPageLayout
      title="Booking History"
      description="View all booking history and their status"
    >
      <DataTable columns={columns} data={data} />
    </DashboardPageLayout>
  );
}