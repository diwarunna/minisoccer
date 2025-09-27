import { DataTable } from '@/components/datatable';
import { Booking, columns } from './columns';
import CreateBooking from './create';
import ViewBooking from './view';
import UpdateBooking from './update';
import { useEffect, useState } from 'react';
import { useToast } from '@/components/ui/use-toast';

export default function Table() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/bookings');
      const data = await response.json();
      
      if (data.data) {
        setBookings(data.data);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast({
        title: "Error",
        description: "Failed to fetch bookings",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleView = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsViewOpen(true);
  };

  const handleEdit = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsUpdateOpen(true);
  };

  const handleRefresh = () => {
    fetchBookings();
  };

  return (
    <>
      <DataTable
        data={bookings}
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
      <CreateBooking
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
      {selectedBooking && (
        <ViewBooking
          open={isViewOpen}
          onClose={() => {
            setIsViewOpen(false);
            setSelectedBooking(null);
          }}
          booking={selectedBooking}
        />
      )}
      {selectedBooking && (
        <UpdateBooking
          open={isUpdateOpen}
          onClose={() => {
            setIsUpdateOpen(false);
            setSelectedBooking(null);
          }}
          booking={selectedBooking}
          onSuccess={handleRefresh}
        />
      )}
    </>
  );
}
