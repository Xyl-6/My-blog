import { getAllPosts, getAllTags } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function TagsPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  const postsByTag = tags.map((tag) => ({
    tag,
    posts: posts.filter((post) => post.tags.includes(tag)),
  }));

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">标签</h1>
        <p className="text-muted-foreground">
          共 {tags.length} 个标签
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {tags.map((tag) => (
          <Badge key={tag} variant="outline" className="text-sm px-3 py-1">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="grid gap-6">
        {postsByTag.map(({ tag, posts }) => (
          <div key={tag} className="space-y-3">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Badge>{tag}</Badge>
              <span className="text-sm text-muted-foreground">
                {posts.length} 篇文章
              </span>
            </h2>
            <div className="grid gap-2">
              {posts.map((post) => (
                <Link key={post.slug} href={`/posts/${post.slug}`}>
                  <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                    <CardContent className="py-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{post.title}</span>
                        <time className="text-sm text-muted-foreground">
                          {new Date(post.date).toLocaleDateString('zh-CN')}
                        </time>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {tags.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          暂无标签，请在文章 frontmatter 中添加 tags
        </div>
      )}
    </div>
  );
}
