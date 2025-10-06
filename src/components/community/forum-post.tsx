import type { ForumPost as ForumPostType } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MessageSquare, Bookmark } from 'lucide-react';
import Image from 'next/image';
import { format, parseISO } from 'date-fns';

export function ForumPost({ post }: { post: ForumPostType }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-4">
          <Avatar>
            <AvatarImage asChild src={post.author.avatarUrl}>
                <Image src={post.author.avatarUrl} alt={post.author.name} width={40} height={40} data-ai-hint={post.author.imageHint}/>
            </AvatarImage>
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <CardTitle className="font-headline text-xl">{post.title}</CardTitle>
            <p className="text-sm text-muted-foreground">
              By {post.author.name} · {format(parseISO(post.timestamp), 'MMM d, yyyy')}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-foreground/80">{post.content}</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex gap-4">
          <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
            <ThumbsUp className="h-4 w-4" />
            <span>{post.likes}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
            <MessageSquare className="h-4 w-4" />
            <span>{post.comments.length} Comments</span>
          </Button>
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Bookmark className="h-5 w-5" />
        </Button>
      </CardFooter>
    </Card>
  );
}
