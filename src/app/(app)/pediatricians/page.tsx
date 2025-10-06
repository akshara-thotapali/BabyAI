"use client";

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { pediatricians } from '@/lib/data';
import type { Pediatrician } from '@/lib/types';
import { PediatricianCard } from '@/components/pediatricians/pediatrician-card';
import { BookingDialog } from '@/components/pediatricians/booking-dialog';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function PediatriciansPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPediatrician, setSelectedPediatrician] = useState<Pediatrician | null>(null);

  const handleBookClick = (pediatrician: Pediatrician) => {
    setSelectedPediatrician(pediatrician);
    setBookingOpen(true);
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title="Find a Pediatrician"
        description="Connect with certified pediatric specialists."
      />

       <div className="mb-8 max-w-lg mx-auto">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search by name, specialty, or location..." className="pl-10" />
        </div>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {pediatricians.map((pediatrician) => (
          <PediatricianCard
            key={pediatrician.id}
            pediatrician={pediatrician}
            onBook={handleBookClick}
          />
        ))}
      </div>

      <BookingDialog
        pediatrician={selectedPediatrician}
        open={bookingOpen}
        onOpenChange={setBookingOpen}
      />
    </div>
  );
}
