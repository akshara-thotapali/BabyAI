"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import type { Pediatrician } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

type BookingDialogProps = {
  pediatrician: Pediatrician | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const availableTimes = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'];

export function BookingDialog({ pediatrician, open, onOpenChange }: BookingDialogProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const { toast } = useToast();

  const handleBooking = () => {
    if (date && selectedTime) {
      toast({
        title: 'Appointment Booked!',
        description: `Your appointment with ${pediatrician?.name} is set for ${format(date, 'PPP')} at ${selectedTime}.`,
      });
      onOpenChange(false);
      setSelectedTime(null);
    } else {
      toast({
        variant: 'destructive',
        title: 'Incomplete Information',
        description: 'Please select a date and time for your appointment.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Book with {pediatrician?.name}</DialogTitle>
          <DialogDescription>
            Select a date and time for your consultation.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
            disabled={(day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
          />
          <div className="flex-grow space-y-2 w-full">
            <h4 className="font-medium text-sm">Available Times</h4>
            <div className="grid grid-cols-2 gap-2">
              {availableTimes.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? 'default' : 'outline'}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button onClick={handleBooking}>Confirm Booking</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
