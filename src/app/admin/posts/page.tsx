"use client";

import Link from "next/link";
import dayjs from "dayjs";
import { useApiData } from "@/app/_hooks/useApiData";
import type { PostListItem } from "@/app/_types/PostApi";

export default function Page() {
  const result = useApiData<PostListItem[]>("/api/posts");

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">投稿記事の一覧</h1>
      <Link href="/admin/posts/new" className="text-indigo-700 underline">
        記事を新規作成
      </Link>
      {!result && <p>Loading...</p>}
      {result?.error && (
        <p role="alert" className="text-red-600">
          {result.error}
        </p>
      )}
      {result?.data?.length === 0 && <p>投稿記事はまだありません。</p>}
      {result?.data && (
        <ul className="divide-y divide-slate-200 rounded-md border border-slate-300">
          {result.data.map((post) => (
            <li
              key={post.id}
              className="flex items-center justify-between gap-3 p-3"
            >
              <div>
                <Link
                  href={`/posts/${post.id}`}
                  className="font-semibold text-indigo-700 underline"
                >
                  {post.title}
                </Link>
                <div className="text-sm text-slate-600">
                  {dayjs(post.createdAt).format("YYYY-MM-DD")}
                </div>
                <div className="text-sm text-slate-600">
                  {post.categories
                    .map(({ category }) => category.name)
                    .join("、")}
                </div>
              </div>
              <Link
                href={`/admin/posts/${post.id}`}
                className="shrink-0 text-indigo-700 underline"
              >
                編集・削除
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
