'use client';
import DashboardPageLayout from '@/components/dashboard/dashboard-page-layout';
import Table from './table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import CreateCategory from './create';

export default function CategoriesPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <DashboardPageLayout
      title="Categories"
      description="Manage inventory categories"
      action={
        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      }
    >
      <div className="flex-1">
        <Table />
      </div>
      <CreateCategory
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </DashboardPageLayout>
  );
}