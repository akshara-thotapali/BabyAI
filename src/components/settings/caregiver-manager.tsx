"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { users } from "@/lib/data";
import Image from 'next/image';
import { useToast } from "@/hooks/use-toast";
import { AtSign, Plus } from "lucide-react";

export function CaregiverManager() {
    const { toast } = useToast();
    const caregivers = [users[1]]; // Tom Miller as an example caregiver

    const handleInvite = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const email = event.currentTarget.email.value;
        if (email) {
            toast({
                title: "Invitation Sent",
                description: `An invitation has been sent to ${email}.`,
            });
            event.currentTarget.reset();
        }
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Caregiver Access</CardTitle>
        <CardDescription>
          Invite and manage caregivers to share access to your baby's profiles.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-4">Invite New Caregiver</h3>
          <form onSubmit={handleInvite} className="flex gap-2">
            <div className="relative flex-grow">
              <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input name="email" type="email" placeholder="caregiver@example.com" className="pl-9" required />
            </div>
            <Button type="submit" className="gap-2">
              <Plus className="h-4 w-4" /> Invite
            </Button>
          </form>
        </div>
        <div>
          <h3 className="text-lg font-medium mb-4">Current Caregivers</h3>
          <div className="space-y-4">
            {caregivers.map((caregiver) => (
              <div key={caregiver.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage asChild src={caregiver.avatarUrl}>
                      <Image src={caregiver.avatarUrl} alt={caregiver.name} width={40} height={40} data-ai-hint={caregiver.imageHint}/>
                    </AvatarImage>
                    <AvatarFallback>{caregiver.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{caregiver.name}</p>
                    <p className="text-sm text-muted-foreground">{caregiver.email}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => toast({ title: 'Remove caregiver action triggered' })}>Remove</Button>
              </div>
            ))}
             <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage asChild src={users[0].avatarUrl}>
                      <Image src={users[0].avatarUrl} alt={users[0].name} width={40} height={40} data-ai-hint={users[0].imageHint}/>
                    </AvatarImage>
                    <AvatarFallback>{users[0].name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{users[0].name} (You)</p>
                    <p className="text-sm text-muted-foreground">Owner</p>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
