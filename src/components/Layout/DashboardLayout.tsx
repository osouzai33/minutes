/**
 * ダッシュボードレイアウト
 * ヘッダー + サイドナビ + メインコンテンツの共通レイアウト
 */

"use client";

import Header from "./Header";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentUserName: string;
  isAdmin?: boolean;
  onLogout?: () => void;
}

export default function DashboardLayout({
  children,
  currentUserName,
  isAdmin = false,
  onLogout,
}: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* サイドナビ */}
      <Sidebar isAdmin={isAdmin} />

      {/* メインコンテンツエリア */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ヘッダー */}
        <Header currentUserName={currentUserName} onLogout={onLogout} />

        {/* コンテンツ */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
