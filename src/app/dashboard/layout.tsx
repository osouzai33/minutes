/**
 * ダッシュボードレイアウト
 * /dashboard 配下のすべてのページで使用される共通レイアウト
 */

"use client";

import DashboardLayout from "@/components/Layout/DashboardLayout";
import { mockCurrentUser } from "@/lib/mockData";

export default function Layout({ children }: { children: React.ReactNode }) {
  // ダミーデータから現在のユーザー情報を取得
  const currentUser = mockCurrentUser;

  return (
    <DashboardLayout
      currentUserName={currentUser.name}
      isAdmin={currentUser.role === "admin"}
    >
      {children}
    </DashboardLayout>
  );
}
