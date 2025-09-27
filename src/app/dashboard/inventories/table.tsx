'use client';

import { DataTable } from '@/components/datatable';
import { Inventory, columns } from './columns';
import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { getInventories } from '@/lib/services/inventory.service';

export default function Table() {
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchInventories = async () => {
    setIsLoading(true);
    try {
      const result = await getInventories();
      setInventories(result.data);
    } catch (error) {
      console.error('Error fetching inventories:', error);
      toast({
        title: "Error",
        description: "Failed to fetch inventories",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInventories();
  }, []);

  const handleRefresh = () => {
    fetchInventories();
  };

  return (
    <DataTable
      data={inventories}
      columns={columns}
      onRefresh={handleRefresh}
      refreshable={true}
      loading={isLoading}
    />
  );
}