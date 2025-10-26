'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ForumPost } from '@/components/community/forum-post';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { ForumPost as ForumPostType } from '@/lib/types';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { NewPostForm } from '@/components/community/new-post-form';


export default function CommunityPage() {
  const [open, setOpen] = useState(false);
  const firestore = useFirestore();

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'forumPosts'), orderBy('timestamp', 'desc'));
  }, [firestore]);

  const { data: forumPosts, isLoading } = useCollection<ForumPostType>(postsQuery);

  const categories = ['All', ...Array.from(new Set(forumPosts?.map(p => p.category) ?? []))];

  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title="Parent Community"
        description="Connect, share, and learn from other parents."
      >
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    New Post
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create a New Post</DialogTitle>
                    <DialogDescription>
                        Share your thoughts and questions with the community.
                    </DialogDescription>
                </DialogHeader>
                <NewPostForm setOpen={setOpen} />
            </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="mb-6">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search topics and posts..." className="pl-10" />
        </div>
      </div>

      <Tabs defaultValue="All" className="w-full">
        <TabsList>
          {categories.map(category => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        {categories.map(category => (
          <TabsContent key={category} value={category} className="mt-6">
            <div className="space-y-6">
            {isLoading && (
                <>
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                </>
            )}
            {forumPosts && forumPosts
                .filter(post => category === 'All' || post.category === category)
                .map(post => (
                  <ForumPost key={post.id} post={post} />
                ))}
            {!isLoading && forumPosts?.length === 0 && (
                <div className="text-center text-muted-foreground py-12">
                    <h3 className="text-lg font-semibold">No posts yet</h3>
                    <p>Be the first to start a conversation!</p>
                </div>
            )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
