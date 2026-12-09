import type { Category } from "./Category";

export type PostListItem = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  categories: { category: Category }[];
};

export type PostDetail = PostListItem & {
  coverImageURL: string;
  updatedAt: string;
};
