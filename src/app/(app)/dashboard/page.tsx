"use client";

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Baby, Milk, Moon } from 'lucide-react';
import { StatCard } from '@/components/stat-card';
import { AiAssistant } from '@/components/dashboard/ai-assistant';
import { formatDistanceToNow } from 'date-fns';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, limit, orderBy } from 'firebase/firestore';
import type { Baby as BabyType, FeedingLog, SleepLog } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const babiesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, 'users', user.uid, 'babyProfiles'), limit(1));
  }, [user, firestore]);

  const { data: babies, isLoading: isLoadingBabies } = useCollection<BabyType>(babiesQuery);
  const baby = babies?.[0];

  const feedingLogsQuery = useMemoFirebase(() => {
    if (!user || !firestore || !baby) return null;
    return query(collection(firestore, 'users', user.uid, 'babyProfiles', baby.id, 'feedingLogs'), orderBy('timestamp', 'desc'), limit(1));
  }, [user, firestore, baby]);
  
  const sleepLogsQuery = useMemoFirebase(() => {
    if (!user || !firestore || !baby) return null;
    return query(collection(firestore, 'users', user.uid, 'babyProfiles', baby.id, 'sleepLogs'), orderBy('timestamp', 'desc'), limit(1));
  }, [user, firestore, baby]);

  const { data: feedingLogs } = useCollection<FeedingLog>(feedingLogsQuery);
  const { data: sleepLogs } = useCollection<SleepLog>(sleepLogsQuery);

  const lastFeeding = feedingLogs?.[0] ? formatDistanceToNow(new Date(feedingLogs[0].timestamp), { addSuffix: true }) : 'N/A';
  const lastSleep = sleepLogs?.[0] ? formatDistanceToNow(new Date(sleepLogs[0].timestamp), { addSuffix: true }) : 'N/A';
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
                  title="Last Feeding"
                  value={lastFeeding}
                  icon={<Milk className="h-5 w-5" />}
                  description={feedingLogs?.[0] ? `${feedingLogs[0].type} - ${feedingLogs[0].amount ?? feedingLogs[0].duration}${feedingLogs[0].amount ? 'ml' : 'min'}`: 'No feeding logs yet'}
                />
                <StatCard
                  title="Last Sleep"
                  value={lastSleep}
                  icon={<Moon className="h-5 w-5" />}
                  description={sleepLogs?.[0] ? `for ${sleepLogs[0].duration} minutes` : 'No sleep logs yet'}
                />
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
