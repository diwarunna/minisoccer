'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Eye, Edit } from 'lucide-react';

export type Inventory = {
  id: string;
  name: string;
  type: 'FOOD' | 'BEVERAGE';
  price: number;
  stock: number;
  unit: string;
  description?: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
};

export const columns: ColumnDef<Inventory>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'type',
    header: 'Type',
    cell: ({ row }) => {
      return (
        <Badge variant="outline">
          {row.getValue('type')}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'stock',
    header: 'Stock',
    cell: ({ row }) => {
      const stock = row.getValue('stock') as number;
      return (
        <div>
          <div className="font-medium">{stock} {row.original.unit}</div>
          <Badge variant={stock > 0 ? "default" : "destructive"}>
            {stock > 0 ? "In Stock" : "Out of Stock"}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: 'price',
    header: 'Price',
    cell: ({ row }) => {
      const price = row.getValue('price') as number;
      const formatted = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
      }).format(price);

      return <div className="font-medium">{formatted}</div>;
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    enableSorting: false,
    cell: ({ row, table }) => {
      const onView = (
        table.options.meta as { onView?: (inventory: Inventory) => void }
      )?.onView;
      const onEdit = (
        table.options.meta as { onEdit?: (inventory: Inventory) => void }
      )?.onEdit;

      return (
        <TooltipProvider>
          <div className="flex space-x-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => onView?.(row.original)}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>View inventory details</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => onEdit?.(row.original)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Edit inventory</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      );
    },
  },
];