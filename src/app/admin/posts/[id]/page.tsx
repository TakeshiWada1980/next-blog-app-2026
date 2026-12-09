"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useApiData } from "@/app/_hooks/useApiData";
import type { Category } from "@/app/_types/Category";
import type { PostDetail } from "@/app/_types/PostApi";

const fieldClass = "w-full rounded-md border border-slate-400 px-3 py-2";
const buttonClass =
  "rounded-md px-4 py-2 font-bold text-white disabled:opacity-50";

function PostEditForm({
  post,
  categories,
}: {
  post: PostDetail;
  categories: Category[];
}) {
  const router = useRouter();
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [coverImageURL, setCoverImageURL] = useState(post.coverImageURL);
  const [categoryIds, setCategoryIds] = useState(() =>
    post.categories.map(({ category }) => category.id),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const postApiUrl = `/api/admin/posts/${post.id}`;

  const handleUpdate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(postApiUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, coverImageURL, categoryIds }),
      });
      if (!response.ok) throw new Error("投稿記事の更新に失敗しました");
      router.replace(`/posts/${post.id}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "投稿記事の更新に失敗しました",
      );
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`「${post.title}」を削除しますか？`)) return;

    setError("");
    setIsSubmitting(true);
    try {
      const response = await fetch(postApiUrl, { method: "DELETE" });
      if (!response.ok) throw new Error("投稿記事の削除に失敗しました");
      router.replace("/admin/posts");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "投稿記事の削除に失敗しました",
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleUpdate}>
      <fieldset disabled={isSubmitting} className="space-y-4">
        <div>
          <label htmlFor="title" className="block font-bold">
            タイトル
          </label>
          <input
            id="title"
            className={fieldClass}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="content" className="block font-bold">
            本文
          </label>
          <textarea
            id="content"
            className={fieldClass}
            rows={8}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="coverImageURL" className="block font-bold">
            カバーイメージ (URL)
          </label>
          <input
            id="coverImageURL"
            className={fieldClass}
            value={coverImageURL}
            onChange={(event) => setCoverImageURL(event.target.value)}
            required
          />
        </div>
        <fieldset>
          <legend className="font-bold">カテゴリ</legend>
          {categories.length === 0 && <p>カテゴリはまだありません。</p>}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  value={category.id}
                  checked={categoryIds.includes(category.id)}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setCategoryIds((selected) =>
                      checked
                        ? [...selected, category.id]
                        : selected.filter((id) => id !== category.id),
                    );
                  }}
                />
                {category.name}
              </label>
            ))}
          </div>
        </fieldset>
        {error && (
          <p role="alert" className="text-red-600">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button type="submit" className={`${buttonClass} bg-indigo-600`}>
            投稿を更新
          </button>
          <button
            type="button"
            className={`${buttonClass} bg-red-600`}
            onClick={handleDelete}
          >
            削除
          </button>
        </div>
      </fieldset>
    </form>
  );
}

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const post = useApiData<PostDetail>(`/api/posts/${encodeURIComponent(id)}`);
  const categories = useApiData<Category[]>("/api/categories");
  const error = post?.error || categories?.error;

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">投稿記事の編集・削除</h1>
      <Link href="/admin/posts" className="text-indigo-700 underline">
        投稿記事の一覧に戻る
      </Link>
      {error ? (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      ) : post?.data && categories?.data ? (
        <PostEditForm key={id} post={post.data} categories={categories.data} />
      ) : (
        <p>Loading...</p>
      )}
    </main>
  );
}
