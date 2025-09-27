'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "sonner";
import { fieldService } from "@/lib/services/field.service";

interface FormData {
  name: string;
  price: number;
  description?: string;
  status: 'available' | 'maintenance' | 'booked';
}

interface CreateFieldFormProps {
  onSuccess?: () => void;
}

export default function CreateField({ onSuccess }: CreateFieldFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<FormData['status']>('available');

  const form = useForm<FormData>({
    defaultValues: {
      status: 'available',
      name: '',
      price: 0,
      description: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = async (data: FormData) => {
    try {
      setIsSubmitting(true);
      await fieldService.createField(data);
      form.reset();
      toast.success("Field created successfully");
      onSuccess?.();
    } catch (error) {
      console.error("Error creating field:", error);
      toast.error(error instanceof Error ? error.message : "Failed to create field");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Field Name</Label>
        <Input
          id="name"
          placeholder="Enter field name"
          {...form.register("name", { required: "Field name is required" })}
        />
        {form.formState.errors.name && (
          <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">Price per Hour</Label>
        <Input
          id="price"
          type="number"
          min={1}
          placeholder="Enter price"
          {...form.register("price", { 
            required: "Price is required",
            min: { value: 1, message: "Price must be greater than 0" },
            valueAsNumber: true 
          })}
        />
        {form.formState.errors.price && (
          <p className="text-sm text-red-500">{form.formState.errors.price.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="Enter field description (optional)"
          {...form.register("description")}
        />
        {form.formState.errors.description && (
          <p className="text-sm text-red-500">{form.formState.errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={selectedStatus}
          onValueChange={(value) => {
            setSelectedStatus(value as FormData['status']);
            form.setValue("status", value as FormData['status']);
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="maintenance">Under Maintenance</SelectItem>
            <SelectItem value="booked">Booked</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Creating..." : "Create Field"}
      </Button>
    </form>
  );
}