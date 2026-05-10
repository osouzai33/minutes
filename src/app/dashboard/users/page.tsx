/**
 * S-09: ユーザー管理画面
 * ユーザー一覧・招待・権限変更（管理者のみ）
 */

"use client";

import { mockUsers } from "@/lib/mockData";
import { useState } from "react";
import { Mail as MailIcon } from "@mui/icons-material";

export default function UsersPage() {
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviteCompany, setInviteCompany] = useState("");
  const [showInviteForm, setShowInviteForm] = useState(false);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteEmail && inviteName && inviteCompany) {
      console.log("ユーザーを招待:", {
        email: inviteEmail,
        name: inviteName,
        company_name: inviteCompany,
      });
      alert(`${inviteEmail} に招待メールを送信しました`);
      setInviteEmail("");
      setInviteName("");
      setInviteCompany("");
      setShowInviteForm(false);
    }
  };

  return (
    <div>
      {/* ページタイトル */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">ユーザー管理</h1>
          <p className="text-gray-600 mt-1">登録済みユーザー ({mockUsers.length} 人)</p>
        </div>

        {/* 招待ボタン */}
        <button
          onClick={() => setShowInviteForm(!showInviteForm)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
        >
          <MailIcon sx={{ fontSize: 20 }} /> ユーザーを招待
        </button>
      </div>

      {/* 招待フォーム */}
      {showInviteForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            新規ユーザーを招待
          </h2>

          <form onSubmit={handleInvite} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1">
                メールアドレス
              </label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="user@example.com"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1">
                  氏名
                </label>
                <input
                  type="text"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="田中太郎"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1">
                  所属企業
                </label>
                <input
                  type="text"
                  value={inviteCompany}
                  onChange={(e) => setInviteCompany(e.target.value)}
                  placeholder="A社"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                招待メールを送信
              </button>
              <button
                type="button"
                onClick={() => setShowInviteForm(false)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition font-medium"
              >
                キャンセル
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ユーザー一覧テーブル */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  氏名
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  メールアドレス
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  所属企業
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  ロール
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  ステータス
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  アクション
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {user.company_name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <span
                      className={`inline-block px-3 py-1 rounded text-xs font-medium ${
                        user.role === "admin"
                          ? "bg-red-100 text-red-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {user.role === "admin" ? "管理者" : "メンバー"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`inline-block px-3 py-1 rounded text-xs font-medium ${
                        user.is_active
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {user.is_active ? "有効" : "無効"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      編集
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
