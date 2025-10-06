import type { Pediatrician } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import Image from 'next/image';

type PediatricianCardProps = {
  pediatrician: Pediatrician;
  onBook: (pediatrician: Pediatrician) => void;
};

export function PediatricianCard({ pediatrician, onBook }: PediatricianCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center text-center">
        <Avatar className="h-24 w-24 border-2 border-primary/20">
            <AvatarImage asChild src={pediatrician.avatarUrl}>
                <Image src={pediatrician.avatarUrl} alt={pediatrician.name} width={96} height={96} data-ai-hint={pediatrician.imageHint}/>
            </AvatarImage>
          <AvatarFallback className="text-3xl">{pediatrician.name.charAt(0)}</AvatarFallback>
        </Avatar>
      </CardHeader>
      <CardContent className="flex-grow text-center">
        <h3 className="text-xl font-headline font-semibold">{pediatrician.name}</h3>
        <p className="text-primary">{pediatrician.specialty}</p>
        <p className="text-sm text-muted-foreground mt-2">{pediatrician.bio}</p>
      </CardContent>
      <CardFooter className="justify-center">
        <Button onClick={() => onBook(pediatrician)}>Book Appointment</Button>
      </CardFooter>
    </Card>
  );
}
