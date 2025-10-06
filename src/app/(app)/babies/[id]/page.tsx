import { babies } from '@/lib/data';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/page-header';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { format, formatDistanceToNowStrict } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogDisplay } from '@/components/babies/log-display';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse } from 'lucide-react';

export default function BabyProfilePage({ params }: { params: { id: string } }) {
  const baby = babies.find((b) => b.id === params.id);

  if (!baby) {
    notFound();
  }

  const age = formatDistanceToNowStrict(new Date(baby.dateOfBirth));
  const allLogs = [...baby.feedingLogs, ...baby.sleepLogs, ...baby.diaperLogs];

  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader title={baby.name} description={`View ${baby.name}'s profile and daily logs.`} />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="h-32 w-32 border-4 border-primary/20 mb-4">
                 <AvatarImage asChild src={baby.avatarUrl}>
                    <Image src={baby.avatarUrl} alt={baby.name} width={128} height={128} data-ai-hint={baby.imageHint}/>
                </AvatarImage>
                <AvatarFallback className="text-4xl">{baby.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle className="text-3xl font-headline">{baby.name}</CardTitle>
              <CardDescription>{age} old</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-2">
                <Badge variant="secondary">{baby.gender}</Badge>
                <p className="text-muted-foreground">Born on {format(new Date(baby.dateOfBirth), 'MMMM d, yyyy')}</p>
            </CardContent>
          </Card>
          <Card>
             <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary p-2 rounded-lg">
                        <HeartPulse className="h-6 w-6" />
                    </div>
                    <CardTitle className="font-headline text-2xl">Medical</CardTitle>
                </div>
                <CardDescription>Records and history.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-center p-4">Medical records feature coming soon.</p>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="feeding">Feeding</TabsTrigger>
              <TabsTrigger value="sleep">Sleep</TabsTrigger>
              <TabsTrigger value="diaper">Diaper</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <LogDisplay logs={allLogs} />
            </TabsContent>
            <TabsContent value="feeding">
              <LogDisplay logs={baby.feedingLogs} />
            </TabsContent>
            <TabsContent value="sleep">
              <LogDisplay logs={baby.sleepLogs} />
            </TabsContent>
            <TabsContent value="diaper">
              <LogDisplay logs={baby.diaperLogs} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
