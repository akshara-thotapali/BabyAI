
'use client';

import { useState } from 'react';
import type { ForumPost as ForumPostType, User as UserType } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MessageSquare, Bookmark } from 'lucide-react';
import Image from 'next/image';
import { format, parseISO } from 'date-fns';
import { useDoc, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { doc, updateDoc, arrayUnion, increment } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { CommentSection } from './comment-section';

function AuthorDisplay({ userId, timestamp }: { userId: string, timestamp: string }) {
    const firestore = useFirestore();
    const userRef = useMemoFirebase(() => {
        if (!firestore || !userId) return null;
        return doc(firestore, 'users', userId);
    }, [firestore, userId]);

    const { data: author } = useDoc<UserType>(userRef);

    if (!author) {
        return (
            <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-32" />
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-start gap-4">
          <Avatar>
            {author.avatarUrl ? (
                <AvatarImage asChild src={author.avatarUrl}>
                    <Image src={author.avatarUrl} alt={author.name} width={40} height={40} data-ai-hint={author.imageHint || 'person'}/>
                </AvatarImage>
            ) : null}
            <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <p className="font-semibold">{author.name}</p>
            <p className="text-sm text-muted-foreground">
              {format(parseISO(timestamp), 'MMM d, yyyy')}
            </p>
          </div>
        </div>
    )
}

export function ForumPost({ post }: { post: ForumPostType }) {
  const { user } = useUser();
  const firestore = useFirestore();
  const [showComments, setShowComments] = useState(false);

  const handleLike = async () => {
    if (!user || !firestore) return;
    const postRef = doc(firestore, 'forumPosts', post.id);
    await updateDoc(postRef, {
      likes: increment(1)
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
            {post.authorId ? <AuthorDisplay userId={post.authorId} timestamp={post.timestamp} /> : <div>Loading author...</div>}
            <div>
              <p className="text-sm text-muted-foreground">{post.category}</p>
            </div>
        </div>
        <CardTitle className="font-headline text-xl pt-4">{post.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-foreground/80">{post.content}</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex gap-4">
          <Button variant="ghost" size="sm" onClick={handleLike} className="flex items-center gap-2 text-muted-foreground">
            <ThumbsUp className="h-4 w-4" />
            <span>{post.likes ?? 0}</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setShowComments(!showComments)} className="flex items-center gap-2 text-muted-foreground">
            <MessageSquare className="h-4 w-4" />
            <span>{post.comments?.length ?? 0} Comments</span>
          </Button>
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Bookmark className="h-5 w-5" />
        </Button>
      </CardFooter>
      {showComments && <CommentSection postId={post.id} />}
    </Card>
  );
}
