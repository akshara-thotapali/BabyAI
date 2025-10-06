import { Baby, Milk, Moon, Replace } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { format, parseISO } from 'date-fns';
import type { DailyLog, FeedingLog, SleepLog, DiaperLog } from '@/lib/types';
import { cn } from '@/lib/utils';

const getIcon = (type: string) => {
  if (type.includes('Bottle') || type.includes('Breastfeeding')) return <Milk className="h-4 w-4" />;
  if (type.includes('Sleep')) return <Moon className="h-4 w-4" />;
  if (type.includes('Diaper')) return <Replace className="h-4 w-4" />;
  return <Baby className="h-4 w-4" />;
};

const formatLogDetails = (log: DailyLog) => {
  if ('amount' in log || 'duration' in log) { // FeedingLog
    const feedingLog = log as FeedingLog;
    if (feedingLog.type === 'Bottle') return `${feedingLog.amount}ml of formula/milk`;
    return `Breastfed for ${feedingLog.duration} minutes`;
  }
  if ('duration' in log && !('type' in log)) { // SleepLog
    const sleepLog = log as SleepLog;
    const hours = Math.floor(sleepLog.duration / 60);
    const minutes = sleepLog.duration % 60;
    return `Slept for ${hours > 0 ? `${hours}h ` : ''}${minutes}m`;
  }
  if ('type' in log && ['Wet', 'Dirty', 'Mixed'].includes(log.type)) { // DiaperLog
    const diaperLog = log as DiaperLog;
    return `Diaper change: ${diaperLog.type}`;
  }
  return log.notes || 'Log entry';
};

export function LogDisplay({ logs }: { logs: DailyLog[] }) {
  if (logs.length === 0) {
    return (
      <Card className="flex items-center justify-center h-24 bg-muted/50">
        <p className="text-muted-foreground">No logs recorded yet.</p>
      </Card>
    );
  }

  const sortedLogs = logs.sort((a, b) => parseISO(b.timestamp).getTime() - parseISO(a.timestamp).getTime());

  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        {sortedLogs.map((log) => (
          <div key={log.id} className="flex items-start gap-4">
            <div className="flex-shrink-0 mt-1 p-2 bg-secondary rounded-full text-secondary-foreground">
              {getIcon((log as any).type || 'Sleep' in log ? 'Sleep' : 'Diaper')}
            </div>
            <div className="flex-grow">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{formatLogDetails(log)}</p>
                <p className="text-xs text-muted-foreground">{format(parseISO(log.timestamp), 'h:mm a')}</p>
              </div>
              {log.notes && <p className="text-sm text-muted-foreground mt-1">{log.notes}</p>}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
