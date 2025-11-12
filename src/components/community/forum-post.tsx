
'use client';

import { useState } from 'react';
import type { ForumPost as ForumPostType } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MessageSquare, Bookmark } from 'lucide-react';
import Image from 'next/image';
import { format, parseISO } from 'date-fns';
import { useFirestore, useUser } from '@/firebase';
import { doc, updateDoc, increment } from 'firebase/firestore';
import { CommentSection } from './comment-section';

function AuthorDisplay({ authorName, authorAvatarUrl, timestamp }: { authorName: string, authorAvatarUrl?: string, timestamp: string }) {
    return (
        <div className="flex items-start gap-4">
          <Avatar>
            {authorAvatarUrl ? (
                <AvatarImage asChild src={authorAvatarUrl}>
                    <Image src={authorAvatarUrl} alt={authorName} width={40} height={40} />
                </AvatarImage>
            ) : null}
            <AvatarFallback>{authorName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <p className="font-semibold">{authorName}</p>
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
            <AuthorDisplay authorName={post.authorName} authorAvatarUrl={post.authorAvatarUrl} timestamp={post.timestamp} />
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
