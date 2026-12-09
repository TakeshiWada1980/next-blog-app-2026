"use client";

import Link from "next/link";
import type { Category } from "@/app/_types/Category";
import { useApiData } from "@/app/_hooks/useApiData";

export default function Page() {
  const result = useApiData<Category[]>("/api/categories");

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">カテゴリの一覧</h1>
      <Link href="/admin/categories/new" className="text-indigo-700 underline">
        カテゴリを新規作成
      </Link>
      {!result && <p>Loading...</p>}
      {result?.error && (
        <p role="alert" className="text-red-600">
          {result.error}
        </p>
      )}
      {result?.data?.length === 0 && <p>カテゴリはまだありません。</p>}
      {result?.data && (
        <ul className="divide-y divide-slate-200 rounded-md border border-slate-300">
          {result.data.map((category) => (
            <li
              key={category.id}
              className="flex items-center justify-between gap-3 p-3"
            >
              <span>{category.name}</span>
              <Link
                href={`/admin/categories/${category.id}`}
                className="text-indigo-700 underline"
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
