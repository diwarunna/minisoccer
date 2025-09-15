"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { DataTable } from "@/components/datatable";
import { columns, Club } from "./columns";
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

// Dummy data for clubs
const dummyClubs: Club[] = [
  {
    id: "1",
    name: "Persib Soccer Club",
    address: "Jl. Ahmad Yani No. 123, Bandung",
    phone: "022-1234567",
    email: "info@persib.com",
    createdAt: new Date("2025-01-15"),
    updatedAt: new Date("2025-08-20"),
  },
  {
    id: "2",
    name: "Bali United FC",
    address: "Jl. Sunset Road No. 456, Kuta, Bali",
    phone: "0361-987654",
    email: "contact@baliutd.com",
    createdAt: new Date("2025-02-20"),
    updatedAt: new Date("2025-09-01"),
  },
  {
    id: "3",
    name: "Jakarta Football Academy",
    address: "Jl. Sudirman No. 789, Jakarta",
    phone: "021-5556677",
    email: "admin@jfa.com",
    createdAt: new Date("2025-03-10"),
    updatedAt: new Date("2025-08-15"),
  },
  {
    id: "4",
    name: "Surabaya Soccer Center",
    address: "Jl. Pemuda No. 321, Surabaya",
    phone: "031-8889900",
    email: "info@ssc.com",
    createdAt: new Date("2025-04-05"),
    updatedAt: new Date("2025-09-10"),
  },
  {
    id: "5",
    name: "Medan City FC",
    address: "Jl. Gatot Subroto No. 234, Medan",
    phone: "061-4443322",
    email: "contact@medancityfc.com",
    createdAt: new Date("2025-05-01"),
    updatedAt: new Date("2025-09-05"),
  },
];

export default function ClubsPage() {
  const [data, setData] = useState<Club[]>(dummyClubs);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setData(dummyClubs);
    } catch (error) {
      console.error('Error fetching clubs:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <DashboardPageLayout
      title="Clubs"
      description="Manage all registered clubs in the system"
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
      <DataTable columns={columns} data={data} />
    </DashboardPageLayout>
  );
}