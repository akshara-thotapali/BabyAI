import type { Baby } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';

export function BabyProfileCard({ baby }: { baby: Baby }) {
  const age = formatDistanceToNow(new Date(baby.dateOfBirth));

  return (
    <Card className="hover:shadow-md transition-shadow">
      <Link href={`/babies/${baby.id}`} className="block">
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-16 w-16 border-2 border-primary/20">
            <AvatarImage asChild src={baby.avatarUrl}>
                <Image src={baby.avatarUrl} alt={baby.name} width={64} height={64} data-ai-hint={baby.imageHint}/>
            </AvatarImage>
            <AvatarFallback>{baby.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-xl font-headline font-semibold">{baby.name}</h3>
            <p className="text-muted-foreground">{age} old</p>
          </div>
        </CardHeader>
        <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
          <span>View Profile</span>
          <ArrowRight className="h-4 w-4" />
        </CardContent>
      </Link>
    </Card>
  );
}
