'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import {
  Folder,
  Info,
  Hash,
  Package,
  Calendar,
} from 'lucide-react';
import { Category } from './columns';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ViewCategoryProps {
  open: boolean;
  onClose: () => void;
  category: Category | null;
}

export default function ViewCategory({
  open,
  onClose,
  category,
}: ViewCategoryProps) {
  if (!category) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Category Details</DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Basic Information */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4">Basic Information</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                <Hash className="h-4 w-4" />
                <p className="text-sm font-medium">#{category.id}</p>
              </div>
              <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                <Folder className="h-4 w-4" />
                <p className="text-sm font-medium">{category.name}</p>
              </div>
              <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                <Info className="h-4 w-4" />
                <p className="text-sm text-muted-foreground">
                  {category.description || 'No description provided'}
                </p>
              </div>
            </div>
          </Card>

          {/* Inventory Items */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4">Inventory Items</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-[20px_1fr] items-start gap-2">
                <Package className="h-4 w-4" />
                <ScrollArea className="h-[200px] w-full rounded-md border p-4">
                  {category.inventories && category.inventories.length > 0 ? (
                    <div className="space-y-2">
                      {category.inventories.map((item) => (
                        <div key={item.id} className="text-sm">
                          {item.name}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No items in this category</p>
                  )}
                </ScrollArea>
              </div>
            </div>
          </Card>

          {/* Timestamps */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4">Timestamps</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                <Calendar className="h-4 w-4" />
                <div className="text-sm text-muted-foreground">
                  <p>Created: {formatDate(category.createdAt)}</p>
                  <p>Updated: {formatDate(category.updatedAt)}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}