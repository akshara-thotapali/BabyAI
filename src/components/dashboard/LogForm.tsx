'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, query } from 'firebase/firestore';
import type { Baby } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const logFormSchema = z.object({
  babyId: z.string().nonempty('Please select a baby.'),
  logType: z.enum(['feeding', 'sleep', 'diaper']),
  feedingType: z.enum(['Bottle', 'Breastfeeding']).optional(),
  amount: z.coerce.number().optional(),
  duration: z.coerce.number().optional(),
  diaperType: z.enum(['Wet', 'Dirty', 'Mixed']).optional(),
  notes: z.string().optional(),
});

type LogFormValues = z.infer<typeof logFormSchema>;

export function LogForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();
  const [logType, setLogType] = useState<'feeding' | 'sleep' | 'diaper'>('feeding');

  const babiesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, 'users', user.uid, 'babyProfiles'));
  }, [user, firestore]);

  const { data: babies, isLoading: isLoadingBabies } = useCollection<Baby>(babiesQuery);

  const form = useForm<LogFormValues>({
    resolver: zodResolver(logFormSchema),
    defaultValues: {
      logType: 'feeding',
      feedingType: 'Bottle',
      diaperType: 'Wet',
      notes: '',
    },
  });

  const onSubmit = async (data: LogFormValues) => {
    if (!user || !firestore) return;

    let logData: any = {
      timestamp: new Date().toISOString(),
      notes: data.notes || '',
    };

    let collectionName = '';

    if (data.logType === 'feeding') {
      if (!data.feedingType) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please select a feeding type.' });
        return;
      }
      collectionName = 'feedingLogs';
      logData.type = data.feedingType;
      
      if (data.feedingType === 'Bottle') {
        if (data.amount) logData.amount = data.amount;
        else {
          toast({ variant: 'destructive', title: 'Error', description: 'Please enter an amount.' });
          return;
        }
      }
      if (data.feedingType === 'Breastfeeding') {
        if (data.duration) logData.duration = data.duration;
         else {
          toast({ variant: 'destructive', title: 'Error', description: 'Please enter a duration.' });
          return;
        }
      }
    } else if (data.logType === 'sleep') {
        if (!data.duration) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please enter a sleep duration.' });
            return;
        }
      collectionName = 'sleepLogs';
      logData.duration = data.duration;
    } else if (data.logType === 'diaper') {
        if (!data.diaperType) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please select a diaper type.' });
            return;
        }
      collectionName = 'diaperLogs';
      logData.type = data.diaperType;
    }

    const logCollection = collection(firestore, 'users', user.uid, 'babyProfiles', data.babyId, collectionName);
    await addDocumentNonBlocking(logCollection, logData);

    toast({
      title: 'Log Saved!',
      description: `Your ${data.logType} log has been saved successfully.`,
    });
    setOpen(false);
  };

  const selectedLogType = form.watch('logType');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="babyId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>For which baby?</FormLabel>
              {isLoadingBabies ? <Skeleton className="h-10 w-full" /> :
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a baby profile" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {babies?.map((baby) => (
                      <SelectItem key={baby.id} value={baby.id}>{baby.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              }
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="logType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Log Type</FormLabel>
              <Select onValueChange={(value) => {
                  field.onChange(value);
                  setLogType(value as any);
              }} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select log type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="feeding">Feeding</SelectItem>
                  <SelectItem value="sleep">Sleep</SelectItem>
                  <SelectItem value="diaper">Diaper</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {selectedLogType === 'feeding' && (
          <>
            <FormField
              control={form.control}
              name="feedingType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Feeding Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select feeding type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Bottle">Bottle</SelectItem>
                      <SelectItem value="Breastfeeding">Breastfeeding</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            {form.watch('feedingType') === 'Bottle' && (
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount (ml)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 120" {...field} value={field.value ?? ''}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            {form.watch('feedingType') === 'Breastfeeding' && (
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duration (minutes)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 20" {...field} value={field.value ?? ''}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </>
        )}

        {selectedLogType === 'sleep' && (
            <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Duration (minutes)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 90" {...field} value={field.value ?? ''}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        
        {selectedLogType === 'diaper' && (
            <FormField
              control={form.control}
              name="diaperType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Diaper Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select diaper type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Wet">Wet</SelectItem>
                      <SelectItem value="Dirty">Dirty</SelectItem>
                      <SelectItem value="Mixed">Mixed</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes (optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="Add any extra details..." {...field} value={field.value ?? ''}/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full">Save Log</Button>
      </form>
    </Form>
  );
}
