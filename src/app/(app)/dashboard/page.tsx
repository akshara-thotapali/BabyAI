"use client";

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Baby } from 'lucide-react';
import { StatCard } from '@/components/stat-card';
import { AiAssistant } from '@/components/dashboard/ai-assistant';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
import type { Baby as BabyType } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const babiesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, 'users', user.uid, 'babyProfiles'), limit(1));
  }, [user, firestore]);

  const { data: babies, isLoading: isLoadingBabies } = useCollection<BabyType>(babiesQuery);
  const totalBabies = babies?.length ?? 0;
  
  const displayName = user?.isAnonymous ? 'Guest' : (user?.displayName || user?.email);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title={`Welcome, ${displayName}!`}
        description="Here's a quick overview of your day."
      >
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add New Log
        </Button>
      </PageHeader>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {isLoadingBabies ? (
            <>
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </>
        ) : (
            <>
                <StatCard
                  title="Baby Profiles"
                  value={totalBabies.toString()}
                  icon={<Baby className="h-5 w-5" />}
                  description="Manage your baby profiles"
                />
            </>
        )}
      </div>

      <div className="grid gap-8">
        <AiAssistant />
      </div>
    </div>
  );
}
