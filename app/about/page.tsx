import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">关于</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>关于我</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            欢迎来到我的博客！这里是我分享技术心得、学习笔记和生活感悟的地方。
          </p>
          <p>
            如果你有任何问题或建议，欢迎通过以下方式联系我：
          </p>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>GitHub: github.com/yourusername</li>
            <li>Email: your.email@example.com</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
