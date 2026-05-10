/**
 * ヘッダーコンポーネント
 * ページ上部に表示。ロゴ、検索ボックス、ユーザーメニュー
 */

"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search as SearchIcon,
  AccountCircle as AccountCircleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Description as DocumentIcon,
} from "@mui/icons-material";
import { IconButton } from "@mui/material";

interface HeaderProps {
  currentUserName: string;
  onLogout?: () => void;
}

export default function Header({ currentUserName, onLogout }: HeaderProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);

  // 検索処理
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/dashboard/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  // ログアウト処理
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    setShowUserMenu(false);
    router.push("/login");
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="px-6 py-3 flex items-center justify-between">
        {/* ロゴ・アプリ名 */}
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <DocumentIcon sx={{ color: "white", fontSize: 20 }} />
          </div>
          <span className="text-xl font-bold text-gray-900">議事録アプリ</span>
        </Link>

        {/* 検索ボックス */}
        <form onSubmit={handleSearch} className="flex-1 mx-8 max-w-md">
          <div className="relative">
            <input
              type="text"
              placeholder="キーワードで検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button
              type="submit"
              className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
            >
              <SearchIcon sx={{ fontSize: 18 }} />
            </button>
          </div>
        </form>

        {/* ユーザーメニュー */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition"
          >
            <AccountCircleIcon sx={{ fontSize: 28, color: "#4B5563" }} />
            <span className="text-sm font-medium text-gray-900 hidden sm:inline">
              {currentUserName}
            </span>
          </button>

          {/* ドロップダウンメニュー */}
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
              <Link
                href="/dashboard/settings"
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-200"
                onClick={() => setShowUserMenu(false)}
              >
                <SettingsIcon sx={{ fontSize: 18 }} />
                アカウント設定
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <LogoutIcon sx={{ fontSize: 18 }} />
                ログアウト
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
