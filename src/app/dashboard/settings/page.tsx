/**
 * S-10: アカウント設定画面
 * パスワード変更など個人設定
 */

"use client";

import Link from "next/link";
import { mockCurrentUser } from "@/lib/mockData";
import { useState } from "react";
import {
  CheckCircle as CheckCircleIcon,
  Comment as CommentIcon,
  Description as DescriptionIcon,
  Lock as LockIcon,
} from "@mui/icons-material";

export default function SettingsPage() {
  const currentUser = mockCurrentUser;

  // パスワード変更フォーム
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess(false);

    // バリデーション
    if (!passwordForm.currentPassword) {
      setPasswordError("現在のパスワードを入力してください");
      return;
    }

    if (!passwordForm.newPassword) {
      setPasswordError("新しいパスワードを入力してください");
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      setPasswordError("新しいパスワードは8文字以上である必要があります");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("新しいパスワードが一致していません");
      return;
    }

    // 送信処理
    console.log("パスワード変更:", {
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword,
    });

    alert("パスワードを変更しました");
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setPasswordSuccess(true);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* ページタイトル */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">アカウント設定</h1>
      </div>

      {/* ユーザー情報 */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          ユーザー情報
        </h2>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">氏名</p>
            <p className="text-lg font-medium text-gray-900">
              {currentUser.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">メールアドレス</p>
            <p className="text-lg font-medium text-gray-900">
              {currentUser.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">所属企業</p>
            <p className="text-lg font-medium text-gray-900">
              {currentUser.company_name}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">ロール</p>
            <p className="text-lg font-medium text-gray-900">
              {currentUser.role === "admin" ? "管理者" : "メンバー"}
            </p>
          </div>
        </div>
      </div>

      {/* パスワード変更 */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          パスワード変更
        </h2>

        {passwordSuccess && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
            <CheckCircleIcon sx={{ fontSize: 20, color: "#10B981" }} />
            <p className="text-green-800 text-sm">
              パスワードを変更しました
            </p>
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4">
          {/* 現在のパスワード */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1">
              現在のパスワード
            </label>
            <input
              type="password"
              value={passwordForm.currentPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({
                  ...prev,
                  currentPassword: e.target.value,
                }))
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* 新しいパスワード */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1">
              新しいパスワード
            </label>
            <input
              type="password"
              value={passwordForm.newPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({
                  ...prev,
                  newPassword: e.target.value,
                }))
              }
              placeholder="8文字以上で設定"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* パスワード再入力 */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1">
              新しいパスワード（確認）
            </label>
            <input
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({
                  ...prev,
                  confirmPassword: e.target.value,
                }))
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* エラーメッセージ */}
          {passwordError && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{passwordError}</p>
            </div>
          )}

          {/* ボタン */}
          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            パスワードを変更
          </button>
        </form>
      </div>

      {/* その他 */}
      <div className="bg-white rounded-lg shadow p-6 mt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">その他</h2>

        <div className="space-y-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <CommentIcon sx={{ fontSize: 20 }} /> ヘルプ・サポート
          </Link>

          <button
            onClick={() => alert("利用規約を表示")}
            className="w-full flex items-center gap-3 text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <DescriptionIcon sx={{ fontSize: 20 }} /> 利用規約
          </button>

          <button
            onClick={() => alert("プライバシーポリシーを表示")}
            className="w-full flex items-center gap-3 text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <LockIcon sx={{ fontSize: 20 }} /> プライバシーポリシー
          </button>
        </div>
      </div>
    </div>
  );
}
