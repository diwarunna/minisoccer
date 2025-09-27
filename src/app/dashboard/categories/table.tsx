'use client';

import { DataTable } from '@/components/datatable';
import { Category, columns } from './columns';
import { useEffect, useState } from 'react';
import { useToast } from '@/components/ui/use-toast';
import ViewCategory from './view';
import UpdateCategory from './update';

export default function Table() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      
      if (data.data) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast({
        title: "Error",
        description: "Failed to fetch categories",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleView = (category: Category) => {
    setSelectedCategory(category);
    setIsViewOpen(true);
  };

  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setIsUpdateOpen(true);
  };

  const handleRefresh = () => {
    fetchCategories();
  };

  return (
    <>
      <DataTable
        data={categories}
        columns={columns}
        onRefresh={handleRefresh}
        refreshable={true}
        creatable={true}
        onCreate={() => {
          setIsCreateOpen(!isCreateOpen);
        }}
        onView={handleView}
        onEdit={handleEdit}
        loading={isLoading}
      />
      {selectedCategory && (
        <ViewCategory
          open={isViewOpen}
          onClose={() => {
            setIsViewOpen(false);
            setSelectedCategory(null);
          }}
          category={selectedCategory}
        />
      )}
      {selectedCategory && (
        <UpdateCategory
          open={isUpdateOpen}
          onClose={() => {
            setIsUpdateOpen(false);
            setSelectedCategory(null);
          }}
          category={selectedCategory}
          onSuccess={handleRefresh}
        />
      )}
    </>
  );
}