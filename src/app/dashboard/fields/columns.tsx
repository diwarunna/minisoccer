import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Eye, Pencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { formatRupiah } from "@/lib/utils";

export type Field = {
  id: string;
  name: string;
  price: number;
  description: string | null;
  status: 'available' | 'maintenance' | 'booked';
  createdAt: Date;
  updatedAt: Date;
};

export const columns: ColumnDef<Field>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Field Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      return formatRupiah(row.getValue("price"));
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const colors = {
        available: "bg-green-500",
        maintenance: "bg-yellow-500",
        booked: "bg-blue-500",
      };

      return (
        <Badge className={colors[status as keyof typeof colors]}>
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt"));
      return <div>{date.toLocaleDateString()}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return <RowActions field={row.original} />;
    },
  },
];

function RowActions({ field }: { field: Field }) {
  const router = useRouter();
  
  return (
    <div className="flex items-center gap-4">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => router.push(`/dashboard/fields/${field.id}`)}
      >
        <Eye className="w-4 h-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => router.push(`/dashboard/fields/${field.id}/edit`)}
      >
        <Pencil className="w-4 h-4" />
      </Button>
    </div>
  );
}