/**
 * ルートページ
 * アクセス時に /dashboard にリダイレクト（実装中はここをログイン画面にする予定）
 */

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // ダッシュボードにリダイレクト（ログイン画面は後で実装）
    // 実装中はダミーデータで動作するので、まずダッシュボードへ
    router.push("/dashboard");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <div className="text-4xl mb-4">📋</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">議事録管理アプリ</h1>
        <p className="text-gray-600">ローディング中...</p>
      </div>
    </div>
  );
}
