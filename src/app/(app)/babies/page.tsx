"use client";

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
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
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Baby } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function BabiesPage() {
    const [open, setOpen] = useState(false);
    const { user } = useUser();
    const firestore = useFirestore();

    const babiesQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(
          collection(firestore, 'users', user.uid, 'babyProfiles'),
        );
    }, [user, firestore]);

    const { data: babies, isLoading } = useCollection<Baby>(babiesQuery);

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
        {isLoading && (
            <>
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-40 w-full" />
            </>
        )}
        {babies && babies.map((baby) => (
          <BabyProfileCard key={baby.id} baby={baby} />
        ))}
      </div>
      {!isLoading && babies?.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">No baby profiles found</h3>
            <p className="mt-2 text-muted-foreground">Get started by adding a new baby profile.</p>
            <Button className="mt-4" onClick={() => setOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Add Baby
            </Button>
        </div>
      )}
    </div>
  );
}
