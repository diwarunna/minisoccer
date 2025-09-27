'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Mail,
  Phone,
  CreditCard,
  Hash,
  Users,
} from 'lucide-react';
import { Booking } from './columns';
import { Separator } from '@/components/ui/separator';

interface ViewBookingProps {
  open: boolean;
  onClose: () => void;
  booking: Booking | null;
}

export default function ViewBooking({
  open,
  onClose,
  booking,
}: ViewBookingProps) {
  if (!booking) return null;

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
    };
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Booking Details</DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Customer Information */}
            <Card className="p-4">
              <h3 className="font-semibold mb-4">Customer Information</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <User className="h-4 w-4" />
                  <p className="text-sm font-medium">{booking.cutomerName}</p>
                </div>
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <p className="text-sm text-muted-foreground">
                    {booking.customerEmail}
                  </p>
                </div>
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <p className="text-sm text-muted-foreground">
                    {booking.customerPhone}
                  </p>
                </div>
              </div>
            </Card>

            {/* Field & Team Information */}
            <Card className="p-4">
              <h3 className="font-semibold mb-4">Field & Team Information</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <div>
                    <p className="text-sm font-medium">{booking.field.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ${booking.field.price}/hour
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <Users className="h-4 w-4" />
                  <p className="text-sm font-medium">{booking.team.name}</p>
                </div>
              </div>
            </Card>
          </div>

          <Separator />

          <div className="grid gap-6 md:grid-cols-2">
            {/* Booking Time */}
            <Card className="p-4">
              <h3 className="font-semibold mb-4">Schedule Information</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <p className="text-sm font-medium">
                    {formatDateTime(booking.startTime).date}
                  </p>
                </div>
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <p className="text-sm text-muted-foreground">
                    {formatDateTime(booking.startTime).time} - {formatDateTime(booking.endTime).time}
                  </p>
                </div>
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <Badge variant={
                    booking.status === 'confirmed'
                      ? 'default'
                      : booking.status === 'pending'
                      ? 'secondary'
                      : 'destructive'
                  }>
                    {booking.status}
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Payment Information */}
            <Card className="p-4">
              <h3 className="font-semibold mb-4">Payment Information</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                  <Hash className="h-4 w-4" />
                  <p className="text-sm font-medium">#{booking.id}</p>
                </div>
                {booking.Transaction && (
                  <>
                    <div className="grid grid-cols-[20px_1fr] items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      <p className="text-sm text-muted-foreground">
                        ${booking.Transaction.amount}
                      </p>
                    </div>
                    <div>
                      <Badge
                        variant={
                          booking.Transaction.status === 'paid'
                            ? 'default'
                            : booking.Transaction.status === 'pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {booking.Transaction.status}
                      </Badge>
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>

          {booking.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Notes</h3>
                <p className="text-sm text-muted-foreground">{booking.notes}</p>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
