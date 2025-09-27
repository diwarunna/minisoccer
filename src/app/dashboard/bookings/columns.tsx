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

// This type is used to define the shape of our booking data.
export type Booking = {
  id: string;
  cutomerName: string;
  customerEmail: string;
  customerPhone: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  field: {
    id: string;
    name: string;
    price: number;
  };
  team: {
    id: string;
    name: string;
  };
  Transaction?: {
    id: string;
    amount: number;
    status: string;
  };
  createdAt: string;
};

export const columns: ColumnDef<Booking>[] = [
  {
    accessorKey: 'id',
    header: 'Booking ID',
    enableSorting: true,
    cell: ({ row }) => (
      <div className="font-mono text-sm font-medium">#{row.getValue('id')}</div>
    ),
  },
  {
    accessorKey: 'cutomerName',
    header: 'Customer',
    enableSorting: true,
    cell: ({ row }) => (
      <div>
        <div className="font-medium">{row.getValue('cutomerName')}</div>
        <div className="text-sm text-muted-foreground">
          {row.original.customerEmail}
        </div>
        <div className="text-xs text-muted-foreground">
          {row.original.customerPhone}
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'field',
    header: 'Field',
    enableSorting: true,
    cell: ({ row }) => {
      const field = row.original.field;
      if (!field) return <div className="text-muted">No field data</div>;
      
      return (
        <div>
          <div className="font-medium">{field.name}</div>
        </div>
      );
    },
  },
  {
    accessorKey: 'team',
    header: 'Team',
    enableSorting: true,
    cell: ({ row }) => {
      const team = row.original.team;
      if (!team) return <div className="text-muted">No team data</div>;
      
      return <div className="font-medium">{team.name}</div>;
    },
  },
  {
    accessorKey: 'startTime',
    header: 'Schedule',
    enableSorting: true,
    cell: ({ row }) => {
      const startTime = new Date(row.original.startTime);
      const endTime = new Date(row.original.endTime);
      const formattedDate = startTime.toLocaleDateString();
      const formattedStartTime = startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const formattedEndTime = endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      return (
        <div>
          <div className="font-medium">{formattedDate}</div>
          <div className="text-sm text-muted-foreground">
            {formattedStartTime} - {formattedEndTime}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'Transaction',
    header: 'Payment',
    enableSorting: true,
    cell: ({ row }) => {
      const transaction = row.original.Transaction;
      return transaction ? (
        <div>
          <div className="font-medium">Rp.{transaction.amount}</div>
          <Badge
            variant={
              transaction.status === 'paid'
                ? 'default'
                : transaction.status === 'pending'
                ? 'secondary'
                : 'destructive'
            }
          >
            {transaction.status}
          </Badge>
        </div>
      ) : (
        <Badge variant="secondary">No payment</Badge>
      );
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: true,
    cell: ({ row }) => {
      const status = row.original.status;
      return (
        <Badge
          variant={
            status === 'confirmed'
              ? 'default'
              : status === 'pending'
              ? 'secondary'
              : status === 'completed'
              ? 'outline'
              : 'destructive'
          }
        >
          {status}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    enableSorting: false,
    cell: ({ row, table }) => {
      const onView = (
        table.options.meta as { onView?: (booking: Booking) => void }
      )?.onView;
      const onEdit = (
        table.options.meta as { onEdit?: (booking: Booking) => void }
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
                <p>View booking details</p>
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
                <p>Update booking</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      );
    },
  },
];
