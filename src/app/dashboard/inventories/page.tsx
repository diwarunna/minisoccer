'use client';
import DashboardPageLayout from '@/components/dashboard/dashboard-page-layout';
import Table from './table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import CreateInventory from './create';

export default function InventoriesPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <DashboardPageLayout
      title="Inventory Management"
      description="Manage your inventory and stock here"
      action={
        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Inventory
        </Button>
      }
    >
      <div className="flex-1">
        <Table />
      </div>
      <CreateInventory
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </DashboardPageLayout>
  );
}
