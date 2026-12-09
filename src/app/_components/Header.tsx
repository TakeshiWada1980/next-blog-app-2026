"use client";
import { cn } from "cn";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFish } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const Header: React.FC = () => {
  return (
    <header>
      <div className="bg-slate-800 py-2">
        <div
          className={cn(
            "mx-4 max-w-2xl md:mx-auto",
            "flex flex-wrap items-center justify-between gap-2",
            "text-lg font-bold text-white",
          )}
        >
          <div>
            <Link href="/">
              <FontAwesomeIcon icon={faFish} className="mr-1" />
              Header
            </Link>
          </div>
          <nav aria-label="メインメニュー" className="flex flex-wrap gap-3">
            <Link href="/about">About</Link>
            <Link href="/admin/posts">投稿管理</Link>
            <Link href="/admin/categories">カテゴリ管理</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
