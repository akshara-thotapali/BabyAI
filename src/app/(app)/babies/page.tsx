"use client";

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { babies } from '@/lib/data';
import { BabyProfileCard } from '@/components/babies/baby-profile-card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { BabyForm } from '@/components/babies/baby-form';

export default function BabiesPage() {
    const [open, setOpen] = useState(false);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title="Baby Profiles"
        description="Manage profiles for your little ones."
      >
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Baby
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add a New Baby</DialogTitle>
              <DialogDescription>
                Create a new profile for your baby.
              </DialogDescription>
            </DialogHeader>
            <BabyForm setOpen={setOpen} />
          </DialogContent>
        </Dialog>
      </PageHeader>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {babies.map((baby) => (
          <BabyProfileCard key={baby.id} baby={baby} />
        ))}
      </div>
    </div>
  );
}
