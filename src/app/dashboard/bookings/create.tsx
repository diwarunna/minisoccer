'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect, useState } from 'react';
import { useToast } from "@/components/ui/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
interface CreateBookingProps {
  open: boolean;
  onClose: () => void;
}

interface Team {
  id: string;
  name: string;
}

interface Field {
  id: string;
  name: string;
  price: number;
  status: string;
  description?: string;
}

interface BookingFormData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  fieldId: string;
  teamId: string;
  date: string;
  startTime: string;
  endTime: string;
}

export default function CreateBooking({ open, onClose }: CreateBookingProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [teams, setTeams] = useState<Team[]>([]);
  const [fields, setFields] = useState<Field[]>([]);
  const { toast } = useToast();
  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    fieldId: '',
    teamId: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teamsResponse, fieldsResponse] = await Promise.all([
          fetch('/api/teams'),
          fetch('/api/fields')
        ]);
        
        const teamsData = await teamsResponse.json();
        const fieldsData = await fieldsResponse.json();

        if (teamsData.data) {
          setTeams(teamsData.data);
        }
        if (fieldsData.data) {
          setFields(fieldsData.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        toast({
          title: "Error",
          description: "Failed to load required data",
          variant: "destructive",
        });
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (
    field: keyof BookingFormData,
    value: string | number
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCreate = async () => {
    setIsLoading(true);

    try {
      const startTime = new Date(`${formData.date}T${formData.startTime}`);
      const endTime = new Date(`${formData.date}T${formData.endTime}`);

      const bookingData = {
        cutomerName: formData.customerName,
        customerEmail: formData.customerEmail,
        fieldId: formData.fieldId,
        teamId: formData.teamId,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        customerPhone: formData.customerPhone,
      };

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create booking');
      }

      // Reset form on success
      setFormData({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        fieldId: '',
        teamId: '',
        date: '',
        startTime: '',
        endTime: '',
      });

      // Show success message
      toast({
        title: "Success",
        description: "Booking created successfully",
      });
      onClose();
    } catch (error) {
      console.error('Error creating booking:', error);
      // Show error message
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create booking",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid =
    formData.customerName &&
    formData.customerEmail &&
    formData.customerPhone &&
    formData.date &&
    formData.startTime &&
    formData.endTime;

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Booking</DialogTitle>
          <DialogDescription>
            Fill out the form below to create a new field booking.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="customerName">Customer Name</Label>
            <Input
              id="customerName"
              value={formData.customerName}
              onChange={(e) =>
                handleInputChange('customerName', e.target.value)
              }
              placeholder="Enter customer name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="customerEmail">Email</Label>
            <Input
              id="customerEmail"
              type="email"
              value={formData.customerEmail}
              onChange={(e) =>
                handleInputChange('customerEmail', e.target.value)
              }
              placeholder="customer@email.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="customerEmail">No hp</Label>
            <Input
              id="customerPhone"
              type="text"
              value={formData.customerPhone}
              onChange={(e) =>
                handleInputChange('customerPhone', e.target.value)
              }
              placeholder="no handphone"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="field">Select Field</Label>
            <Select 
              value={formData.fieldId} 
              onValueChange={(value: string) => handleInputChange('fieldId', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a field" />
              </SelectTrigger>
              <SelectContent>
                {fields.map((field) => (
                  <SelectItem 
                    key={field.id} 
                    value={field.id}
                    disabled={field.status !== 'available'}
                  >
                    {field.name} - Rp.{field.price}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="team">Team</Label>
            <Select 
              value={formData.teamId} 
              onValueChange={(value: string) => handleInputChange('teamId', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a team" />
              </SelectTrigger>
              <SelectContent>
                {teams.map((team) => (
                  <SelectItem key={team.id} value={team.id}>
                    {team.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                type="time"
                value={formData.startTime}
                onChange={(e) => handleInputChange('startTime', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endTime">End Time</Label>
              <Input
                id="endTime"
                type="time"
                value={formData.endTime}
                onChange={(e) => handleInputChange('endTime', e.target.value)}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={!isFormValid || isLoading}>
            {isLoading ? 'Creating...' : 'Create Booking'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
