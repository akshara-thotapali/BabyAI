import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { forumPosts } from '@/lib/data';
import { ForumPost } from '@/components/community/forum-post';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function CommunityPage() {
  const categories = ['All', ...Array.from(new Set(forumPosts.map(p => p.category)))];

  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title="Parent Community"
        description="Connect, share, and learn from other parents."
      >
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Post
        </Button>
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
              {forumPosts
                .filter(post => category === 'All' || post.category === category)
                .map(post => (
                  <ForumPost key={post.id} post={post} />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
