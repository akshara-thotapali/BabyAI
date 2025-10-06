import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { users, babies } from '@/lib/data';
import { Baby, Milk, Moon } from 'lucide-react';
import { StatCard } from '@/components/stat-card';
import { AiAssistant } from '@/components/dashboard/ai-assistant';
import { formatDistanceToNow } from 'date-fns';

export default function DashboardPage() {
  const user = users[0];
  const baby = babies[0];

  const lastFeeding = baby.feedingLogs.length > 0 ? formatDistanceToNow(new Date(baby.feedingLogs[0].timestamp), { addSuffix: true }) : 'N/A';
  const lastSleep = baby.sleepLogs.length > 0 ? formatDistanceToNow(new Date(baby.sleepLogs[0].timestamp), { addSuffix: true }) : 'N/A';
  const totalBabies = babies.length;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title={`Welcome, ${user.name}!`}
        description="Here's a quick overview of your day."
      >
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add New Log
        </Button>
      </PageHeader>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <StatCard
          title="Last Feeding"
          value={lastFeeding}
          icon={<Milk className="h-5 w-5" />}
          description={`${baby.feedingLogs[0]?.type} - ${baby.feedingLogs[0]?.amount ?? baby.feedingLogs[0]?.duration}${baby.feedingLogs[0]?.amount ? 'ml' : 'min'}`}
        />
        <StatCard
          title="Last Sleep"
          value={lastSleep}
          icon={<Moon className="h-5 w-5" />}
          description={`for ${baby.sleepLogs[0]?.duration} minutes`}
        />
        <StatCard
          title="Baby Profiles"
          value={totalBabies.toString()}
          icon={<Baby className="h-5 w-5" />}
          description="Manage your baby profiles"
        />
      </div>

      <div className="grid gap-8">
        <AiAssistant />
      </div>
    </div>
  );
}
