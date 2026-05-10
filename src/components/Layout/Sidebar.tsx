/**
 * サイドナビゲーションコンポーネント
 * 左側に固定で表示。会議一覧、ToDo一覧などへのリンク
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Dashboard as DashboardIcon,
  ChecklistRtl as TodoIcon,
  People as PeopleIcon,
} from "@mui/icons-material";

interface SidebarProps {
  isAdmin?: boolean;
}

export default function Sidebar({ isAdmin = false }: SidebarProps) {
  const pathname = usePathname();

  // 現在のパスに基づいてアクティブなリンクを判定
  // 動的なパス(/meetings/[id]など)でも会議一覧をアクティブとしない
  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard" || pathname === "/dashboard/";
    }
    return pathname.startsWith(href);
  };

  // ナビゲーションリンクのスタイル
  const linkClass = (href: string) => {
    const active = isActive(href);
    const baseClass =
      "flex items-center gap-3 px-4 py-3 rounded-lg transition font-medium text-sm";
    return active
      ? `${baseClass} bg-blue-50 text-blue-700`
      : `${baseClass} text-gray-700 hover:bg-gray-100`;
  };

  const iconColor = (href: string) => {
    return isActive(href) ? "#1D4ED8" : "#6B7280";
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full flex flex-col">
      {/* ナビゲーションメニュー */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 mb-3">
            メニュー
          </h3>

          {/* 会議一覧 */}
          <Link href="/dashboard" className={linkClass("/dashboard")}>
            <DashboardIcon sx={{ fontSize: 20, color: iconColor("/dashboard") }} />
            会議一覧
          </Link>

          {/* ToDo一覧 */}
          <Link href="/dashboard/todos" className={linkClass("/dashboard/todos")}>
            <TodoIcon sx={{ fontSize: 20, color: iconColor("/dashboard/todos") }} />
            ToDo一覧
          </Link>

          {/* 管理者メニュー */}
          {isAdmin && (
            <>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 mt-6 mb-3">
                管理者
              </h3>
              <Link
                href="/dashboard/users"
                className={linkClass("/dashboard/users")}
              >
                <PeopleIcon sx={{ fontSize: 20, color: iconColor("/dashboard/users") }} />
                ユーザー管理
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* フッター情報 */}
      <div className="px-4 py-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">v1.0.0</p>
        <p className="text-xs text-gray-400 mt-1">
          © 2026 議事録管理アプリ
        </p>
      </div>
    </aside>
  );
}
