'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Booking } from './columns';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { updateBooking } from '@/lib/services/booking.service';
import { useToast } from '@/components/ui/use-toast';

interface UpdateBookingProps {
  open: boolean;
  onClose: () => void;
  booking: Booking;
  onSuccess?: () => void;
}

export default function UpdateBooking({
  open,
  onClose,
  booking,
  onSuccess,
}: UpdateBookingProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'pending' | 'confirmed' | 'cancelled' | 'completed'>(
    booking?.status || 'pending'
  );
  const [paymentStatus, setPaymentStatus] = useState<'unpaid' | 'paid' | 'refunded'>(
    booking?.Transaction?.status === 'paid' ? 'paid' : 
    booking?.Transaction?.status === 'refunded' ? 'refunded' : 'unpaid'
  );
  const { toast } = useToast();

  // Update states when booking changes
  useEffect(() => {
    if (booking) {
      setStatus(booking.status);
      setPaymentStatus(
        booking.Transaction?.status === 'paid' ? 'paid' :
        booking.Transaction?.status === 'refunded' ? 'refunded' : 'unpaid'
      );
    }
  }, [booking]);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      await updateBooking(booking.id, {
        status,
        paymentStatus,
      });

      toast({
        title: 'Success',
        description: 'Booking has been updated successfully',
      });

      onSuccess?.();
      onClose();
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to update booking. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Update Booking</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              Status
            </Label>
            <Select
              value={status}
              onValueChange={(value: 'pending' | 'confirmed' | 'cancelled' | 'completed') => setStatus(value)}
              disabled={isLoading}
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="payment" className="text-right">
              Payment
            </Label>
            <Select
              value={paymentStatus}
              onValueChange={(value: 'unpaid' | 'paid' | 'refunded') => setPaymentStatus(value)}
              disabled={isLoading}
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select payment status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unpaid">Unpaid</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? 'Updating...' : 'Update'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}