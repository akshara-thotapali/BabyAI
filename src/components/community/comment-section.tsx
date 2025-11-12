
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, doc, updateDoc, arrayUnion } from 'firebase/firestore';
import type { Comment as CommentType, User as UserType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow, parseISO } from 'date-fns';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

const commentSchema = z.object({
  content: z.string().min(1, 'Comment cannot be empty.'),
});

function CommentAuthor({ userId }: { userId: string }) {
    const firestore = useFirestore();
    const userRef = useMemoFirebase(() => {
        if (!firestore || !userId) return null;
        return doc(firestore, 'users', userId);
    }, [firestore, userId]);
    const { data: author } = useDoc<UserType>(userRef);

    if (!author) {
        return (
            <div className="flex items-center gap-2">
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-4 w-20" />
            </div>
        )
    }

    return (
        <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
                <AvatarImage asChild src={author.avatarUrl}>
                    <Image src={author.avatarUrl!} alt={author.name} width={32} height={32} data-ai-hint={author.imageHint || 'person'}/>
                </AvatarImage>
                <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-semibold">{author.name}</span>
        </div>
    )
}

export function CommentSection({ postId }: { postId: string }) {
  const { user } = useUser();
  const firestore = useFirestore();
  const form = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: { content: '' },
  });

  const commentsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'forumPosts', postId, 'comments'), orderBy('timestamp', 'asc'));
  }, [firestore, postId]);

  const { data: comments, isLoading } = useCollection<CommentType>(commentsQuery);

  const onSubmit = async (values: z.infer<typeof commentSchema>) => {
    if (!user || !firestore) return;
    const postRef = doc(firestore, 'forumPosts', postId);
    
    const newComment = {
      authorId: user.uid,
      content: values.content,
      timestamp: new Date().toISOString(),
    };

    // This adds a comment to a subcollection
    // await addDoc(collection(postRef, 'comments'), newComment);

    // This updates the comment array on the post document itself
     await updateDoc(postRef, {
        comments: arrayUnion(newComment)
     });

    form.reset();
  };

  return (
    <div className="px-6 pb-6 pt-4 border-t">
      <h3 className="text-lg font-semibold mb-4">Comments</h3>
      <div className="space-y-4 mb-6">
        {isLoading && <Skeleton className="h-16 w-full" />}
        {comments?.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <div className="flex-grow p-3 rounded-lg bg-muted/50">
              <div className="flex items-center justify-between mb-2">
                <CommentAuthor userId={comment.authorId} />
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(parseISO(comment.timestamp), { addSuffix: true })}
                </span>
              </div>
              <p className="text-sm text-foreground/90">{comment.content}</p>
            </div>
          </div>
        ))}
        {!isLoading && comments?.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">Be the first to comment.</p>
        )}
      </div>
      {user && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Textarea placeholder="Write a comment..." {...field} rows={1} className="min-h-[40px]"/>
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={form.formState.isSubmitting}>Post</Button>
          </form>
        </Form>
      )}
    </div>
  );
}

