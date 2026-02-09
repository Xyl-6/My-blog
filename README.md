# 个人博客

使用 Next.js + MDX + Tailwind CSS + shadcn/ui 搭建的静态博客。

## 功能特性

- 文章列表展示
- 文章详情页（支持 MDX）
- 标签分类
- 响应式设计
- 静态导出（适合部署到 Vercel/GitHub Pages）

## 目录结构

```
my-app/
├── app/              # Next.js 应用代码
│   ├── posts/[slug]/ # 文章详情页
│   ├── about/        # 关于页面
│   ├── tags/         # 标签页面
│   ├── layout.tsx    # 根布局
│   └── page.tsx      # 首页
├── posts/            # 博客文章（.mdx 文件）
├── lib/
│   └── posts.ts      # 文章数据处理
├── components/ui/    # shadcn/ui 组件
└── dist/             # 构建输出
```

## 写作指南

在 `posts/` 目录下创建 `.mdx` 文件，格式如下：

```md
---
title: "文章标题"
date: "2024-01-01"
description: "文章描述"
tags: ["标签1", "标签2"]
---

# 正文内容

支持 Markdown 和 JSX 语法。
```

## 常用命令

```bash
# 开发模式
npm run dev

# 构建
npm run build

# 预览构建结果
npx serve dist
```

## 部署到 Vercel

1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 构建命令保持默认（`next build`）
4. 输出目录设置为 `dist`
